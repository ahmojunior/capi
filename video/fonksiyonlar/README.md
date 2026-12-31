# Mikey ile Fonksiyonlar (video)

Uygulamanın maskotu Mikey'in fonksiyonları anlattığı, Türkçe seslendirmeli 2D animasyon (1920×1080).

- `senaryo.py`: Mikey'in sözleri (altyazı ve seslendirme metni)
- `ses.py`: seslendirme ve zamanlama
- `video.html`: çizimler ve animasyon
- `ciz.js`: kareleri çizip `out/mikey-fonksiyonlar.mp4` dosyasını üretir

Gerekenler: Python (`piper-tts`, `numpy`), Node (`playwright`), `ffmpeg`.

```bash
npm install
```

```bash
npm run video
```

Ses: Piper `tr_TR-dfki-medium` (CC BY-NC-SA 4.0, ticari olmayan kullanım).
