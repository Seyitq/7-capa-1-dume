# 7 Çapa 1 Dümen — İnteraktif Araştırma Portalı ve Çift Ekranlı Canlı Yarışma Platformu

**Konya Selçuk Üniversitesi Ziraat Fakültesi — "Tarımsal Yayım ve İletişim" Dersi**  
*"Kadın Üreticilerin Tarımsal Bilgiye Erişimi ve Karar Alma Süreçlerindeki Rolü (Konya-Çumra Saha Araştırması)"*

Bu proje; **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Recharts + TanStack Table v8 + Supabase Realtime** kullanılarak **Vercel** üzerinde sıfır sorunla çalışacak şekilde geliştirilmiştir.

---

## İçerdiği Modüller

| Rota | İçerik |
| --- | --- |
| `/` | Editorial Agri-Data Hero, animasyonlu KPI kartları, Çumra İlçe Profili (Çatalhöyük, Apa Barajı, Çumra kavunu), 4 interaktif ana çerçeve kartı, 5 temel çıkarım |
| `/bulgular` | İnteraktif Gelir & Bütçe Donut grafiği, Hane/Genel İş Gücü grafikleri (`surveyData.json`), %100 yapısal bulgu banner'ı, Eğitim Engelleri & Bilgi Kaynakları bar grafikleri, Açık Uçlu yanıt filtreleri ve 7 çözüm önerisi |
| `/likert` | `likertData.json` üzerinden 15 boyutlu yatay bar / radar grafiği ve 74 maddenin tamamında 1–5 yığılmış puan dağılım detay paneli |
| `/anket-tablosu` | `@tanstack/react-table` v8 ile 20 anonimleştirilmiş hanede 6 sütun sekmesi, arama/filtre/sıralama, Hane Karnesi çekmecesi ve UTF-8 BOM CSV dışa aktarım |
| `/makaleler` | FAO, WEAI, World Development, Tarım ve Orman Bakanlığı EYDB, TÜİK ve DergiPark'tan doğrulanmış makale/rapor kartları, bulgu özeti modalı ve sunumun resmî kaynakçası |
| `/galeri` | Next.js Server Component (`fs.readdirSync`) ile `/public/gallery/` klasörünü otomatik tarayan Masonry galeri + tam ekran Lightbox |
| `/ekip` | "7 Çapa 1 Dümen" hikâyesi, 8 üye kartı, `/public/team/<slug>.jpg` otomatik fotoğraf desteği ve `surveyData.json` üzerinden hesaplanan anket rozetleri |
| `/yarisma` | Kahoot tarzı **çift ekranlı (tahtadan oku, telefondan işaretle)** gerçek zamanlı yarışma platformu (Supabase Realtime + Postgres sunucu zaman damgalı puanlama + tek sunucu kilidi) |

---

## Yerel Geliştirme

```bash
cd 7-capa-1-dumen
npm install
cp .env.example .env.local   # veya değerleri elle doldurun
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

> Not: Supabase ortam değişkenleri olmadan da sitenin tüm araştırma sayfaları tam olarak çalışır; `/yarisma` sayfası ise kurulum rehberi ile **Tahta Ekranı** ve **Telefon Kumandası** arayüz önizlemelerini gösterir.

---

## 1. Adım: Ücretsiz Supabase Projesi ve SQL Kurulumu

1. [supabase.com](https://supabase.com) üzerinden ücretsiz hesap açıp yeni bir proje oluşturun.
2. Sol menüden **SQL Editor → New Query** ekranını açın.
3. Bu repodaki [`supabase/schema.sql`](./supabase/schema.sql) dosyasının tüm içeriğini yapıştırıp **Run** butonuna tıklayın.
   - `quiz_sessions`, `quiz_players`, `quiz_answers` tabloları oluşturulur.
   - **RLS politikaları** ve atomik RPC fonksiyonları (`join_quiz_pool`, `claim_quiz_host`, `release_quiz_host`, `advance_quiz_state`, `submit_quiz_answer`) tanımlanır.
   - **Realtime publication** üç tablo için de aktif edilir.
4. **Project Settings → API** bölümünden şu iki değeri kopyalayın:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Sunucu (Host) şifresi olarak dilediğiniz gizli bir PIN belirleyin:
   - Örnek: `HOST_SECRET_PIN=742026` *(Bu değişken asla `NEXT_PUBLIC_` öneki taşımaz; yalnızca `POST /api/quiz/claim-host` sunucu rotasında `timingSafeEqual` ile doğrulanır.)*

---

## 2. Adım: Fotoğraf Galerisi ve Ekip Fotoğrafları (Kod Değiştirmeden!)

### A. Saha Galerisi (`/public/gallery/`)
Desteklenen uzantılar: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`

Fotoğrafları aşağıdaki klasörlere sürükleyip bırakmanız yeterlidir:
- `/public/gallery/saha/` → *"Saha Çalışması"* kategorisinde listelenir.
- `/public/gallery/anket/` → *"Anket Görüşmeleri"* kategorisinde listelenir.
- `/public/gallery/ekip/` → *"Ekip & Hazırlık"* kategorisinde listelenir.
- `/public/gallery/` (kök) → *"Genel"* kategorisinde listelenir.

Dosya adı otomatik olarak Türkçe başlığa dönüştürülür:
- `cumra-kavun-tarlasi.jpg` → **"Çumra Kavun Tarlası"**
- `alibeyhuyugu-gorusme.png` → **"Alibeyhüyüğü Görüşme"**

### B. Ekip Fotoğrafları (`/public/team/`)
Üyenin slug adıyla fotoğraf eklediğinizde `/ekip` sayfasında otomatik gösterilir (yoksa baş harfli avatar kullanılır):

| Üye | Dosya Adı |
| --- | --- |
| **Elif YILMAZ** *(Dümen / Kaptan)* | `/public/team/elif-yilmaz.jpg` |
| Seyyid Ahmed TOPBAŞ | `/public/team/seyyid-ahmed-topbas.jpg` |
| Enes Cevdet ERCİYAS | `/public/team/enes-cevdet-erciyas.jpg` |
| Mümin Efe YÜCEL | `/public/team/mumin-efe-yucel.jpg` |
| Semih KAYA | `/public/team/semih-kaya.jpg` |
| Mehmet Furkan TAŞ | `/public/team/mehmet-furkan-tas.jpg` |
| Çağrı ÇİFTÇİ | `/public/team/cagri-ciftci.jpg` |
| Ahmet Eren DALKILIÇ | `/public/team/ahmet-eren-dalkilic.jpg` |

*(Not: `.png` veya `.webp` uzantıları da otomatik tanınır.)*

---

## 3. Adım: Vercel'e Tek Tık Deploy ve Environment Variables

1. `7-capa-1-dumen` klasörünü GitHub'a yükleyin (veya ana reponun içinde bırakıyorsanız Vercel'de **Root Directory** olarak `7-capa-1-dumen` seçin).
2. [vercel.com/new](https://vercel.com/new) üzerinden reponuzu seçin.
3. **Framework Preset:** `Next.js` (otomatik algılanır).
4. **Environment Variables** bölümüne şu 3 değişkeni ekleyin:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://xxxx.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `eyJhbG...`
   - `HOST_SECRET_PIN` = `742026` *(sınıf sunumunda sadece sunucunun bileceği şifre)*
5. **Deploy** butonuna tıklayın.

> **Önemli:** Vercel üzerinde `fs.readdirSync` ile `/public/gallery/` ve `/public/team/` taraması her dağıtımda (deploy) eklenen fotoğrafları anında görür. Canlı yarışma ise Supabase Realtime + Postgres RPC sayesinde serverless mimaride sıfır bağlantı kopmasıyla çalışır.

---

## 4. Sınıf İçi Yarışma Kullanım Akışı (`/yarisma`)

1. Tüm öğrenciler ve sunucu `/yarisma` adresine girer, rumuz + avatar seçip **"Havuza Katıl"** der.
2. Projeksiyon bilgisayarındaki (tahta) kişi, sağ alttaki **küçük kilit kutusuna** `HOST_SECRET_PIN` şifresini girip **Sunucu (Host)** olur.
   - İlk doğru şifre giren kişi kilidi alır ve oyuncu havuzundan çıkarılır.
   - Başka biri aynı doğru şifreyi girse bile yayın bölünmez; kutuda *"Aktif bir sunucu zaten bağlı"* mesajı çıkar.
3. Tahta ekranında dev **QR kod** görünür; sınıftakiler okutup doğrudan havuza katılır.
4. Sunucu süreyi (`15sn / 20sn / 30sn`) seçip **"Yarışmayı Başlat"** der.
5. **Sunucu / Tahta:** Büyük soru + 2×2 şıklar (`A ▲`, `B ◆`, `C ●`, `D ■`) + canlı cevaplayan sayacı.
6. **Katılımcı / Telefon:** Saf kumanda modu (varsayılan olarak soru metni gizli, 4 dev renkli-şekilli başparmak butonu + isteğe bağlı *"Soruyu telefonda göster"* anahtarı).
7. Hız bazlı puanlama sunucu (`now()`) zaman damgasıyla hesaplanır:
   - Yanlış / boş: `0`
   - Doğru: `500 + Math.round(500 * Math.max(0, remainingMs / totalDurationMs))`
8. Yarışma sonunda animasyonlu **Top 3 Podyum + Konfeti** tahtada kutlanır.

---

## Veri Gizliliği

`/data/surveyData.json` dosyası kaynak Excel çalışma kitabından otomatik olarak üretilmiş ve **tamamen anonimleştirilmiştir** (`Hane #01 – #20`). Katılımcı ad-soyad ve telefon bilgileri veri setine dahil edilmemiştir.

---

## Komutlar

```bash
npm run dev        # Geliştirme sunucusu
npm run typecheck  # TypeScript tip kontrolü
npm run build      # Vercel üretim derlemesi
npm run start      # Üretim sunucusu
```
