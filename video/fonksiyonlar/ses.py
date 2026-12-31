"""Senaryoyu seslendirir: out/ses.wav ve out/zaman.json üretir."""
import json
import re
import urllib.request
from pathlib import Path

import numpy as np
from piper import PiperVoice, SynthesisConfig

from senaryo import SAHNELER

HERE = Path(__file__).parent
OUT = HERE / "out"
VOICE = "tr_TR-dfki-medium"
URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/tr/tr_TR/dfki/medium/"
RATE, FPS = 22050, 30

OUT.mkdir(exist_ok=True)
for ext in (".onnx", ".onnx.json"):
    f = OUT / (VOICE + ext)
    if not f.exists():
        urllib.request.urlretrieve(URL + VOICE + ext, f)
voice = PiperVoice.load(str(OUT / (VOICE + ".onnx")))
cfg = SynthesisConfig(length_scale=1.08)


def say(text):
    a = np.concatenate([c.audio_float_array for c in voice.synthesize(text, cfg)])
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
