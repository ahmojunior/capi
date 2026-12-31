# Videonun senaryosu. Her sahne: (kimlik, bölüm adı, satırlar).
# Satır: (altyazı, seslendirilecek metin ya da None, seçenekler).
# Seslendirme metninde matematik okunduğu gibi yazılır.

def L(s, t=None, **kw):
    return dict(s=s, t=t or s, **kw)

SAHNELER = [
 ("giris", "Başlangıç", [
  L("Selam, ben Mikey! Fonksiyonlar kafanı mı karıştırdı? Hiç sorun değil.", mood="happy"),
  L("Bu videoda her şeyi sıfırdan, çizerek ve oynatarak anlatacağım."),
  L("Dört durağımız var: fonksiyon nedir, sıfırlar ve işaret, artan ve azalan, son olarak fonksiyon çeşitleri."),
 ]),
 ("makine", "1 · Fonksiyon nedir?", [
  L("Bir fonksiyonu, bir makine gibi düşün."),
  L("İçine bir sayı atıyorsun, makine bir kural uyguluyor, dışarı bir sayı çıkıyor."),
  L("Bizim makinenin kuralı şu: gelen sayıyı 3 ile çarp, 1 çıkar.", "Bizim makinenin kuralı şu. Gelen sayıyı üç ile çarp, bir çıkar."),
  L("1 atalım. 3 kere 1, 3. Bir çıkar: 2.", "Bir atalım. Üç kere bir, üç. Bir çıkar, iki.", gap=.9),
  L("2 atalım. 6 eksi 1: 5.", "İki atalım. Altı eksi bir, beş.", gap=.9),
  L("3 atalım. 9 eksi 1: 8.", "Üç atalım. Dokuz eksi bir, sekiz.", gap=.9),
  L("Bunu f(x) = 3x − 1 diye yazarız. x giren sayı, f(x) ise çıkan sayıdır.",
    "Bunu, ef iks eşittir, üç iks eksi bir, diye yazarız. İks giren sayı, ef iks ise çıkan sayıdır."),
 ]),
 ("sart", "1 · Fonksiyon olma şartı", [
  L("Makinenin çok önemli bir şartı var: giren her elemanın tam olarak bir tane çıktısı olmalı."),
  L("Soldaki A kümesinde herkesin bir tek oku var. Bu bir fonksiyon.", "Soldaki a kümesinde herkesin bir tek oku var. Bu bir fonksiyon.", mood="happy"),
  L("Burada 2 açıkta kaldı, oku yok. Bu fonksiyon değil.", "Burada iki açıkta kaldı, oku yok. Bu fonksiyon değil.", mood="sad"),
  L("Burada 1'den iki ok çıkıyor. Makine kararsız kalmış! Bu da fonksiyon değil.", "Burada birden iki ok çıkıyor. Makine kararsız kalmış! Bu da fonksiyon değil.", mood="sad"),
  L("Ama iki farklı girdinin aynı çıktıya gitmesi serbest."),
 ]),
 ("kumeler", "1 · Tanım, değer, görüntü", [
  L("Şimdi üç isim öğreneceğiz."),
  L("Makineye giren elemanların hepsi: tanım kümesi. Burada A.", "Makineye giren elemanların hepsi, tanım kümesi. Burada, a."),
  L("Çıktıların gidebileceği küme: değer kümesi. Burada B.", "Çıktıların gidebileceği küme, değer kümesi. Burada, be."),
  L("Okların gerçekten vurduğu elemanlar ise görüntü kümesi: 2, 5 ve 8.", "Okların gerçekten vurduğu elemanlar ise, görüntü kümesi. İki, beş ve sekiz."),
  L("9'a kimse gelmedi. Değer kümesinde var ama görüntü kümesinde yok.", "Dokuza kimse gelmedi. Değer kümesinde var, ama görüntü kümesinde yok."),
 ]),
 ("soru1", "Sıra sende!", [
  L("f(x) = 2x + 3 ise f(5) kaçtır? İstersen videoyu durdurup düşün.", "Ef iks eşittir iki iks artı üç ise, ef beş kaçtır? İstersen videoyu durdurup düşün.", gap=5.5, quiz=True, mood="think"),
  L("x gördüğün yere 5 yaz: 2 çarpı 5, 10. Artı 3, cevap 13!", "İks gördüğün yere beş yaz. İki çarpı beş, on. Artı üç, cevap on üç!", mood="happy", ding=True),
 ]),
 ("grafik", "1 · Grafik ve dikey doğru", [
  L("Her girdi ve çıktı ikilisi, koordinat düzleminde bir noktadır."),
  L("1 girince 2 çıktı: nokta (1, 2). Sonra (2, 5) ve (3, 8).", "Bir girince iki çıktı. Nokta, bire iki. Sonra ikiye beş, ve üçe sekiz."),
  L("Noktaları birleştirince fonksiyonun grafiği ortaya çıkar."),
  L("Bir çizimin fonksiyon olup olmadığını dikey doğruyla test ederiz."),
  L("Dikey doğru, tanım kümesindeki her x için grafiği tam bir kez kesiyorsa fonksiyondur.", "Dikey doğru, tanım kümesindeki her iks için grafiği tam bir kez kesiyorsa, fonksiyondur.", mood="happy", gap=1.2),
  L("Çemberde ise iki kez kesiyor. Bir x için iki y: fonksiyon değil!", "Çemberde ise iki kez kesiyor. Bir iks için iki ye. Fonksiyon değil!", mood="sad", gap=1.2),
 ]),
 ("sifir", "2 · Sıfırlar ve işaret", [
  L("İkinci durak: sıfırlar ve işaret.", "İkinci durak. Sıfırlar ve işaret."),
  L("Fonksiyonun sıfırı, çıktıyı 0 yapan x değeridir. Yani f(x) = 0.", "Fonksiyonun sıfırı, çıktıyı sıfır yapan iks değeridir. Yani ef iks eşittir sıfır."),
  L("f(x) = 2x − 4 için: 2x − 4 = 0, demek ki x = 2.", "Ef iks eşittir iki iks eksi dört için. İki iks eksi dört eşittir sıfır. Demek ki iks, iki."),
  L("Grafikte bu, çizginin x eksenini kestiği yerdir.", "Grafikte bu, çizginin iks eksenini kestiği yerdir."),
  L("x, 2'den büyükken grafik eksenin üstünde: fonksiyon pozitif.", "İks, ikiden büyükken grafik eksenin üstünde. Fonksiyon pozitif."),
  L("x, 2'den küçükken grafik eksenin altında: fonksiyon negatif.", "İks, ikiden küçükken grafik eksenin altında. Fonksiyon negatif.", gap=1.0),
 ]),
 ("isaret", "2 · İşaret tablosu", [
  L("Bir de kavisli grafiğe bakalım: f(x) = x² − 4x + 3.", "Bir de kavisli grafiğe bakalım. Ef iks eşittir, iks kare eksi dört iks artı üç."),
  L("x eksenini iki yerde kesiyor. Sıfırları 1 ve 3.", "İks eksenini iki yerde kesiyor. Sıfırları bir ve üç."),
  L("1 ile 3 arasında grafik aşağıda: işaret eksi.", "Bir ile üç arasında grafik aşağıda. İşaret eksi."),
  L("Bu aralığın dışında grafik yukarıda: işaret artı.", "Bu aralığın dışında grafik yukarıda. İşaret artı."),
  L("Bunu işaret tablosunda işte böyle gösteririz.", gap=2.0),
 ]),
 ("soru2", "Sıra sende!", [
  L("f(x) = 3x − 12 fonksiyonunun sıfırı kaçtır?", "Ef iks eşittir üç iks eksi on iki fonksiyonunun sıfırı kaçtır?", gap=5.5, quiz=True, mood="think"),
  L("3x − 12 = 0, yani x = 4. 4'ten büyük sayılarda pozitif, küçüklerde negatif.", "Üç iks eksi on iki eşittir sıfır. Yani iks, dört. Dörtten büyük sayılarda pozitif, küçüklerde negatif.", mood="happy", ding=True, gap=1.0),
 ]),
 ("artan", "3 · Artan ve azalan", [
  L("Üçüncü durak! Grafiği, soldan sağa yürüdüğün bir yol gibi düşün.", "Üçüncü durak! Grafiği, soldan sağa yürüdüğün bir yol gibi düşün."),
  L("−4'ten −1'e yokuş çıkıyorum. x büyüdükçe f(x) de büyüyor: artan.", "Eksi dörtten eksi bire yokuş çıkıyorum. İks büyüdükçe ef iks de büyüyor. Demek ki fonksiyon burada artıyor.", gap=.8),
  L("−1'den 2'ye iniyorum. x büyürken f(x) küçülüyor: azalan.", "Eksi birden ikiye iniyorum. İks büyürken ef iks küçülüyor. Demek ki fonksiyon burada azalıyor.", gap=.8),
  L("2'den 6'ya yine yokuş yukarı: artan.", "İkiden altıya yine yokuş yukarı. Fonksiyon yine artıyor.", mood="happy", gap=1.0),
 ]),
 ("uc", "3 · En büyük ve en küçük değer", [
  L("Peki en yüksek ve en alçak nokta neresi?"),
  L("En yüksek noktamız x = 6'da. Fonksiyonun en büyük değeri 4.", "En yüksek noktamız, iks altıda. Fonksiyonun en büyük değeri dört."),
  L("En alçak nokta x = 2'de. En küçük değer −2.", "En alçak nokta, iks ikide. En küçük değer eksi iki."),
  L("Dikkat! En büyük ve en küçük değer y'dir. x ise o değerin nerede alındığını söyler.", "Dikkat! En büyük ve en küçük değer, ye değeridir. İks ise o değerin nerede alındığını söyler.", gap=1.2),
 ]),
 ("soru3", "Sıra sende!", [
  L("Bu grafik hangi aralıkta azalandır?", gap=5.5, quiz=True, mood="think"),
  L("2 ile 5 arasında yokuş aşağı gidiyoruz. Cevap: [2, 5].", "İki ile beş arasında yokuş aşağı gidiyoruz. Cevap, iki beş kapalı aralığı.", mood="happy", ding=True, gap=1.0),
 ]),
 ("birebir", "4 · Bire bir fonksiyon", [
  L("Son durak: fonksiyon çeşitleri. İlki bire bir fonksiyon.", "Son durak, fonksiyon çeşitleri. İlki, bire bir fonksiyon."),
  L("Bire bir demek, farklı girdiler hep farklı çıktılara gider. Kimse yerini paylaşmaz."),
  L("Grafikte bunu yatay doğruyla test ederiz."),
  L("f(x) = 2x + 1'i her yatay doğru en fazla bir kez keser: bire bir.", "Ef iks eşittir iki iks artı bir grafiğini, her yatay doğru en fazla bir kez keser. Bire bir.", mood="happy", gap=1.0),
  L("f(x) = x² ise iki kez kesilebiliyor. −2 de 2 de 4 veriyor: bire bir değil.", "Ef iks eşittir iks kare ise iki kez kesilebiliyor. Eksi iki de, iki de, dört veriyor. Bire bir değil.", mood="sad", gap=1.0),
 ]),
 ("orten", "4 · Örten ve içine fonksiyon", [
  L("Örten fonksiyonda, değer kümesinde açıkta eleman kalmaz."),
  L("Burada B'deki herkes en az bir ok almış: örten.", "Burada be kümesindeki herkes en az bir ok almış. Örten.", mood="happy"),
  L("Burada c boşta kaldı: örten değil. Böyle fonksiyona içine fonksiyon denir.", "Burada ce boşta kaldı. Örten değil. Böyle fonksiyona, içine fonksiyon denir."),
  L("Kısacası örten fonksiyonda görüntü kümesi, değer kümesine eşittir.", gap=.8),
 ]),
 ("cift", "4 · Çift fonksiyon", [
  L("Çift fonksiyonda x yerine −x yazınca sonuç değişmez: f(−x) = f(x).", "Çift fonksiyonda, iks yerine eksi iks yazınca sonuç değişmez. Yani ef, eksi iks, eşittir, ef iks."),
  L("Grafiği y eksenine göre simetriktir. Kâğıdı y ekseninden katlarsan iki yarı üst üste gelir.", "Grafiği ye eksenine göre simetriktir. Kâğıdı ye ekseninden katlarsan, iki yarı üst üste gelir.", gap=1.5),
 ]),
 ("tek", "4 · Tek fonksiyon", [
  L("Tek fonksiyonda x yerine −x yazınca sonucun işareti değişir: f(−x) = −f(x).", "Tek fonksiyonda, iks yerine eksi iks yazınca sonucun işareti değişir. Yani ef, eksi iks, eşittir, eksi, ef iks."),
  L("Grafiği orijine göre simetriktir. 180 derece döndürünce kendisiyle çakışır.", "Grafiği orijine göre simetriktir. Yüz seksen derece döndürünce kendisiyle çakışır.", gap=1.8),
  L("Unutma: çoğu fonksiyon ne tektir ne de çift."),
 ]),
 ("soru4", "Son soru!", [
  L("f(x) = x² + 5 tek mi, çift mi?", "Ef iks eşittir iks kare artı beş. Tek mi, çift mi?", gap=5.5, quiz=True, mood="think"),
  L("f(−x) = (−x)² + 5 = x² + 5. Sonuç aynı: çift fonksiyon!", "Ef eksi iks, eşittir, eksi iksin karesi artı beş. Bu da iks kare artı beş. Sonuç aynı. Çift fonksiyon!", mood="happy", ding=True, gap=1.0),
 ]),
 ("ozet", "Özet", [
  L("Harika, bitirdin! Hadi hızlıca toparlayalım.", mood="happy"),
  L("Fonksiyon: her girdiye tam bir çıktı.", "Fonksiyon, her girdiye tam bir çıktı."),
  L("Sıfır: f(x) = 0. İşaret: eksenin üstü artı, altı eksi.", "Sıfır, ef iks eşittir sıfır. İşaret, eksenin üstü artı, altı eksi."),
  L("Artan: yokuş yukarı. Azalan: yokuş aşağı.", "Artan, yokuş yukarı. Azalan, yokuş aşağı."),
  L("Bire bir: yatay doğru testi. Örten: açıkta eleman yok.", "Bire bir, yatay doğru testi. Örten, açıkta eleman yok."),
  L("Çift: y eksenine, tek: orijine göre simetrik.", "Çift, ye eksenine göre simetrik. Tek, orijine göre simetrik."),
  L("Şimdi capi'de birkaç soru çöz. Sen yaparsın! Görüşürüz!", "Şimdi kapide birkaç soru çöz. Sen yaparsın! Görüşürüz!", mood="happy", gap=2.5),
 ]),
]
