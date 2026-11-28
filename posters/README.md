# capi afişleri

A3 oranında (1190×1684 tasarım, 2× çıktı: 2380×3368) üç afiş.

| Dosya | Yaklaşım |
| --- | --- |
| `afis-1-klasik.png` | Sitenin tasarım dilinde (kareli kâğıt, fosforlu kalem vurgusu, sert gölgeli kartlar) klasik, bilgi dolu afiş. |
| `afis-2-sade.png` | Afiş 1'deki tekrar eden ve gereksiz öğeler çıkarılarak sadeleştirilmiş sürüm. |
| `afis-3-yazili-kagidi.jpg` | Farklı bir bakış: afiş, öğretmenin kırmızı kalemle okuduğu fotokopi bir yazılı kâğıdı. |

Kaynaklar `src/` klasöründe. Yeniden üretmek için `src/` klasörünü sunup (QR kodu `fetch` ile yüklenir) her HTML dosyasının 1190×1684 boyutunda, 2× ölçekle ekran görüntüsünü alın:

```bash
python -m http.server 8766 --directory posters/src
```

QR kod `https://ahmojunior.github.io/capi/` adresine gider.
