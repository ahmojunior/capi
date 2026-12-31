# Mikey ile Fonksiyonlar (video)

Uygulamanın maskotu Mikey'in fonksiyonları anlattığı, Türkçe seslendirmeli 2D animasyon (1920×1080).

- `senaryo.py`: Mikey'in sözleri (altyazı ve seslendirme metni)
- `ses.py`: seslendirme ve zamanlama
- `video.html`: çizimler ve animasyon
- `ciz.js`: kareleri çizip `out/mikey-fonksiyonlar.mp4` dosyasını üretir

Gerekenler: Node (`playwright`), `ffmpeg` ve Python paketleri (`torch`, `numpy`, `soundfile`, `faster-whisper`, `normalizer-tr==0.7.0`, `yazgi-tts`).

```bash
pip install torch numpy soundfile faster-whisper normalizer-tr==0.7.0 https://huggingface.co/erkamk/yazgi-tts-1/resolve/main/dist/yazgi_tts-0.1.0-py3-none-any.whl
```

```bash
npm install
```

```bash
npm run video
```

Ses: [yazgı-tts-1](https://huggingface.co/erkamk/yazgi-tts-1), `female-02` (Apache 2.0).
