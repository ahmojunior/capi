"""Senaryoyu seslendirir: out/ses.wav ve out/zaman.json üretir."""
import difflib
import json
import re
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel
from yazgi_tts import YazgiTTS
from yazgi_tts.turkish_text import number_words

from senaryo import SAHNELER

HERE = Path(__file__).parent
OUT = HERE / "out"
VOICE = "female-02"
RATE, FPS = 24000, 30
SEEDS = (7, 11, 23, 31, 47, 59, 71, 83)
# modelin yanlış okuduğu adlar
READINGS = {"Mikey": "Mayki"}

OUT.mkdir(exist_ok=True)
tts = YazgiTTS(OUT / "yazgi" if (OUT / "yazgi").exists() else None, pronunciations=READINGS)
asr = WhisperModel("small", device="cpu", compute_type="int8")


def plain(text):
    """Karşılaştırma için: küçük harf, rakamlar yazıyla, noktalama ve boşluk yok."""
    text = text.replace("İ", "i").replace("I", "ı").lower()
    text = re.sub(r"\bfx\b", "efiks", text).replace("x", "iks")
    text = re.sub(r"\d+", lambda m: " ".join(number_words(int(m.group()))), text)
    return re.sub(r"[^a-zçğıöşü]", "", text.replace("â", "a").replace("mikey", "mayki"))


def trim(a, pad=.05):
    """Baştaki ve sondaki sessizliği atar."""
    loud = np.flatnonzero(np.abs(a) > .02 * np.abs(a).max())
    p = int(pad * RATE)
    return a[max(loud[0] - p, 0):loud[-1] + p]


def say(text):
    """Cümleyi birkaç kez üretebilir; yazıya döküldüğünde metne en çok benzeyeni seçer."""
    best = (-1.0, None, 0, "")
    for n, seed in enumerate(SEEDS, 1):
        a = trim(tts.say(text, voice=VOICE, seed=seed))
        low = np.interp(np.arange(0, len(a), RATE / 16000), np.arange(len(a)), a).astype(np.float32)
        heard = " ".join(s.text.strip() for s in asr.transcribe(low, language="tr", beam_size=5)[0])
        score = difflib.SequenceMatcher(None, plain(text), plain(heard), autojunk=False).ratio()
        if score > best[0]:
            best = (score, a, n, heard)
        if score >= .93:
            break
    score, a, n, heard = best
    print(f"{score:.2f} ({n}) {len(a) / RATE:4.1f}s | {text}\n{'':17}-> {heard}", flush=True)
    return a * (0.85 / max(np.abs(a).max(), 1e-6))


def tone(freq, dur, vol, decay=18):
    t = np.arange(int(dur * RATE)) / RATE
    return vol * np.sin(2 * np.pi * freq * t) * np.exp(-decay * t)


def silence(sec):
    return np.zeros(int(round(sec * RATE)), dtype=np.float32)


chunks, pos, scenes, sfx = [], 0, [], []


def push(a):
    global pos
    chunks.append(a.astype(np.float32))
    pos += len(a)


for sid, title, lines in SAHNELER:
    start = pos / RATE
    sfx.append((start + .05, tone(520, .18, .10)))
    push(silence(.7))
    out_lines = []
    for ln in lines:
        a = say(ln["t"])
        t0 = pos / RATE
        push(a)
        t1 = pos / RATE
        gap = ln.get("gap", .45)
        push(silence(gap))
        if ln.get("ding"):
            sfx += [(t0, tone(880, .5, .12, 8)), (t0 + .12, tone(1320, .6, .12, 8))]
        if ln.get("quiz"):
            sfx += [(t1 + gap - k, tone(1000, .08, .14, 50)) for k in range(1, 6)]
        out_lines.append(dict(s=ln["s"], start=t0, end=t1, gap=gap,
                              mood=ln.get("mood", "idle"), quiz=bool(ln.get("quiz"))))
    push(silence(.55))
    scenes.append(dict(id=sid, title=title, start=start, end=pos / RATE, lines=out_lines))

speech = np.concatenate(chunks)
# ağız hareketi için kare başına ses şiddeti (efektler karışmadan önce)
hop = RATE / FPS
env = [float(np.sqrt(np.mean(speech[int(i * hop):int((i + 1) * hop)] ** 2) + 1e-12))
       for i in range(int(len(speech) / hop))]
ref = np.percentile(env, 95)
env = [round(min(1.0, e / ref), 3) for e in env]

mix = speech.copy()
for at, s in sfx:
    i = int(at * RATE)
    n = min(len(s), len(mix) - i)
    mix[i:i + n] += s[:n]
pcm = (np.clip(mix, -1, 1) * 32767).astype("<i2")

import wave
with wave.open(str(OUT / "ses.wav"), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes(pcm.tobytes())

(OUT / "zaman.json").write_text(json.dumps(
    dict(fps=FPS, duration=len(speech) / RATE, scenes=scenes, env=env), ensure_ascii=False))
print(f"{len(speech) / RATE:.1f} sn, {len(scenes)} sahne")
