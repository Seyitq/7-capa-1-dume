/* ============================================================================
 * YENİ MAKALE / KAYNAK EKLEME ŞABLONU (Aşağıdaki nesneyi ARTICLES dizisine ekleyin)
 * { id: "kisa-benzersiz-id", title: "Makale Başlığı", authors: "Yazar(lar)",
 *   institution: "Kurum / Dergi", year: 2025, category: "Tarımsal Yayım",
 *   language: "TR", sourceType: "Akademik Makale", summary: "Kısa özet...",
 *   keyFindings: ["Bulgu 1", "Bulgu 2", "Bulgu 3"], cumraConnection: "Çumra bağlantısı...",
 *   url: "https://gercek-ve-dogrulanmis-url" }
 * ============================================================================ */

import type { ArticleItem, BibliographyItem } from "@/lib/types";

export const ARTICLE_CATEGORIES = [
  "Tümü",
  "Küresel Raporlar",
  "Tarımsal Yayım & Eğitim",
  "Karar Alma & Güçlenme",
  "Dijital Tarım & İletişim",
  "Kooperatifler & Örgütlenme",
  "Türkiye Verileri",
] as const;

export const ARTICLES: ArticleItem[] = [
  {
    id: "fao-status-women-agrifood-2023",
    title: "The Status of Women in Agrifood Systems",
    authors: "FAO (Food and Agriculture Organization of the United Nations)",
    institution: "Birleşmiş Milletler Gıda ve Tarım Örgütü (FAO)",
    year: 2023,
    category: "Küresel Raporlar",
    language: "EN",
    sourceType: "Rapor",
    summary:
      "Tarım-gıda sistemlerinde kadınların işgücüne katılımını, arazi ve bilgi erişimini, ücret ve verimlilik açıklarını küresel ölçekte inceleyen FAO amiral gemisi raporu.",
    keyFindings: [
      "Toplumsal cinsiyet kaynaklı tarımsal verimlilik ve ücret açığının kapatılması küresel GSYİH'ye ve gıda güvenliğine doğrudan katkı sağlar.",
      "Kadınların arazi, kredi, dijital araç ve yayım hizmetlerine erişimi erkeklere kıyasla hâlâ yapısal olarak sınırlıdır.",
      "Bakım ve ev içi iş yükünün dengesizliği, kadınların eğitim ve kooperatif faaliyetlerine ayırabileceği zamanı kısıtlamaktadır.",
      "Hedefe yönelik yayım ve kırsal danışmanlık modelleri kadınların karar alma gücünü ölçülebilir biçimde artırır.",
    ],
    cumraConnection:
      "Çumra'da saptanan %100 erkek odaklı eğitim haberdarlığı ve düşük Karar Alma ortalaması (2,45), FAO'nun tanımladığı küresel yapısal engellerle doğrudan örtüşmektedir.",
    url: "https://doi.org/10.4060/cc5343en",
  },
  {
    id: "fao-turkey-gender-profile-2016",
    title: "National Gender Profile of Agriculture and Rural Livelihoods: Turkey",
    authors: "FAO Country Gender Assessment Series",
    institution: "FAO & Türkiye Ortaklık Programı",
    year: 2016,
    category: "Türkiye Verileri",
    language: "EN",
    sourceType: "Rapor",
    summary:
      "Türkiye tarımında ve kırsal geçim kaynaklarında toplumsal cinsiyet yapısını, ücretsiz aile işçiliğini, mülkiyet ve yayım erişimini kapsamlı verilerle inceleyen ülke raporu.",
    keyFindings: [
      "Türkiye'de kırsal kadınların büyük bölümü tarımda ücretsiz aile işçisi statüsünde çalışmakta ve sosyal güvenceden yoksun kalmaktadır.",
      "Tapu ve çiftçi kayıt sistemlerinde (ÇKS) erkek hane reisinin ön planda olması, kadınların destek ve krediye erişimini sınırlar.",
      "Cinsiyete duyarlı veri üretimi ve kırsal yayım politikaları, aile işletmelerinin sürdürülebilirliği için temel öncelik olarak öne çıkar.",
    ],
    cumraConnection:
      "Çumra örnekleminde bireylerin %54,8'inin sosyal güvencesiz olması ve madde 13.4'te 'ücretsiz aile işçisi algısından rahatsızlık' (3,65) bu raporun saha düzeyindeki karşılığıdır.",
    url: "https://www.fao.org/3/i6192e/i6192e.pdf",
  },
  {
    id: "fao-sofa-2011",
    title: "The State of Food and Agriculture 2010–11: Women in Agriculture — Closing the Gender Gap for Development",
    authors: "FAO",
    institution: "Birleşmiş Milletler Gıda ve Tarım Örgütü (FAO)",
    year: 2011,
    category: "Küresel Raporlar",
    language: "EN",
    sourceType: "Rapor",
    summary:
      "Tarımda kadınların üretim girdilerine, eğitime ve pazarlara eşit erişiminin sağlanması halinde ortaya çıkacak verimlilik ve kalkınma kazanımlarını modelleyen temel başvuru eseri.",
    keyFindings: [
      "Kadın çiftçilere erkeklerle eşit girdi ve yayım erişimi sağlandığında çiftlik verimlerinin anlamlı düzeyde artacağı ortaya konmuştur.",
      "Kadınların gelir kontrolüne katılması, hane bütçesinden eğitim ve beslenmeye ayrılan payı yükseltir.",
      "Kırsal kalkınma programlarının yalnızca kayıtlı hane reisini değil tüm üretici bireyleri hedeflemesi önerilir.",
    ],
    cumraConnection:
      "Araştırmamızın 'Yayım eğitimi aile işletmesinin bütün bireylerine ulaşmalı' ana çerçevesi, bu raporun temel önerisiyle birebir paralellik taşır.",
    url: "https://www.fao.org/4/i2050e/i2050e00.htm",
  },
  {
    id: "fao-gender-icts-2018",
    title: "Gender and ICTs: Mainstreaming Gender in the Use of Information and Communication Technologies for Agriculture",
    authors: "Sophie Treinen & Alice Van der Elstraeten",
    institution: "FAO",
    year: 2018,
    category: "Dijital Tarım & İletişim",
    language: "EN",
    sourceType: "Rapor",
    summary:
      "Tarım ve kırsal kalkınmada bilgi ve iletişim teknolojilerinin (BİT) kadınları kapsayıcı biçimde tasarlanması için yedi kritik başarı faktörünü sunan rehber yayın.",
    keyFindings: [
      "Dijital uçurumu kapatmak için cihaz erişimi kadar içerik yerelliği, zaman kısıtı ve dijital okuryazarlık eğitimi de belirleyicidir.",
      "Erkek ağırlıklı kamusal bilgi noktaları kadınların teknolojiye erişimini ve mobil uygulama kullanımını kısıtlar.",
      "Katılımcı tasarım ve kadın topluluklarına özel iletişim kanalları benimsendiğinde dijital araçların etkisi hızla artar.",
    ],
    cumraConnection:
      "Çumra'da dijital okuryazarlık madde 5.3 yüksek (3,80) çıkarken ilk bilgi kaynağı olarak sosyal medya/mobilin %10'da kalması bu boşluğun önemini doğrular.",
    url: "https://www.fao.org/3/I8670EN/i8670en.pdf",
  },
  {
    id: "alkire-weai-2013",
    title: "The Women's Empowerment in Agriculture Index",
    authors:
      "Sabina Alkire, Ruth Meinzen-Dick, Amber Peterman, Agnes Quisumbing, Greg Seymour & Ana Vaz",
    institution: "World Development",
    year: 2013,
    category: "Karar Alma & Güçlenme",
    language: "EN",
    sourceType: "Akademik Makale",
    summary:
      "Tarımda kadınların güçlenmesini 5 temel alan (üretim kararları, kaynaklar, gelir, liderlik ve zaman) üzerinden ölçen uluslararası standart WEAI endeksini tanıtan öncü çalışma.",
    keyFindings: [
      "Kadının tarımda güçlenmesi tek boyutlu değildir; üretim kararları, kaynak sahipliği, gelir kontrolü, toplumsal liderlik ve zaman yönetimi birlikte ölçülmelidir.",
      "Hane içi erkek-kadın karşılaştırması, görünmez karar alma eşitsizliklerini istatistiksel olarak ortaya çıkarır.",
      "Zaman yoksulluğu ve toplumsal ağ eksikliği, kadınların liderlik ve kooperatif katılımını en çok düşüren alanlardandır.",
    ],
    cumraConnection:
      "15 boyutlu Likert ölçeğimiz (karar alma 2,45; gelir 2,65; örgütlenme 2,77; zaman 3,75) WEAI çerçevesinin saha ölçeğine uyarlanmış geniş bir okumasını sunar.",
    url: "https://doi.org/10.1016/j.worlddev.2013.06.007",
  },
  {
    id: "quisumbing-pandolfelli-2010",
    title: "Promising Approaches to Address the Needs of Poor Female Farmers: Resources, Constraints, and Interventions",
    authors: "Agnes R. Quisumbing & Lauren Pandolfelli",
    institution: "World Development",
    year: 2010,
    category: "Tarımsal Yayım & Eğitim",
    language: "EN",
    sourceType: "Akademik Makale",
    summary:
      "Kadın çiftçilerin karşılaştığı toprak, kredi, teknoloji ve yayım kısıtlarını aşmaya yönelik saha müdahalelerini karşılaştırmalı olarak değerlendiren derleme makale.",
    keyFindings: [
      "Geleneksel yayım toplantıları çoğunlukla erkeklere hitap ettiğinden, bilgi kadınlara 'hane içi sızma' yoluyla tam aktarılmaz.",
      "Kadınlara uygun yer ve saatlerde yapılan uygulamalı eğitimler ile grup tabanlı öğrenme modelleri çok daha yüksek katılım sağlar.",
      "Eğitim müdahalelerinin finansal erişim ve kooperatifleşmeyle birlikte yürütülmesi kalıcılığı güçlendirir.",
    ],
    cumraConnection:
      "Çumra'daki açık uçlu yanıtların 'köyde uzman eğitim', 'kadınlara özel mekân' ve 'uygun saat' talepleri bu makalenin müdahale bulgularıyla birebir örtüşmektedir.",
    url: "https://doi.org/10.1016/j.worlddev.2009.10.006",
  },
  {
    id: "doss-productivity-2017",
    title: "Women and Agricultural Productivity: Reframing the Issues",
    authors: "Cheryl R. Doss",
    institution: "Development Policy Review",
    year: 2017,
    category: "Karar Alma & Güçlenme",
    language: "EN",
    sourceType: "Akademik Makale",
    summary:
      "Tarımda kadın emeği ve verimliliği tartışmasını yeniden çerçeveleyerek, yalnızca bireysel parsel değil aile işletmesi bütünlüğü içinde analiz yapılması gerektiğini vurgulayan makale.",
    keyFindings: [
      "Tarımsal çıktı çoğu zaman hane içindeki kadın ve erkek emeğinin ortak sonucudur; sadece 'hane reisi' verisiyle yapılan okumalar eksiktir.",
      "Üretim emeği ile karar yetkisinin farklı bireylerde toplanması kaynak verimliliğini ve yenilik adaptasyonunu yavaşlatır.",
      "Politikalar, kadınları aile işletmesinin aktif ortağı ve karar vericisi olarak tanıyacak biçimde tasarlanmalıdır.",
    ],
    cumraConnection:
      "Çumra saha araştırmasında erkek üreticilerden alınan yanıtların kadınların bilgiye erişimiyle birlikte okunması bu metodolojik bakış açısına dayanır.",
    url: "https://doi.org/10.1111/dpr.12243",
  },
  {
    id: "tobm-eydb-kadin-ciftciler",
    title: "Eğitim ve Yayın Dairesi Başkanlığı — Kırsalda Kadın Çiftçiler Eğitim ve Yayım Programları",
    authors: "T.C. Tarım ve Orman Bakanlığı (EYDB)",
    institution: "Tarım ve Orman Bakanlığı",
    year: 2025,
    category: "Tarımsal Yayım & Eğitim",
    language: "TR",
    sourceType: "Resmî Portal",
    summary:
      "81 ilde İl ve İlçe Tarım ve Orman Müdürlükleri koordinesinde yürütülen tarımsal yayım, 'Kadın Çiftçiler Tarımsal Yeniliklerle Buluşuyor' ve girişimcilik eğitim çalışmalarının resmî portalı.",
    keyFindings: [
      "Kadın çiftçilere bitkisel üretim, hayvancılık, seracılık, gıda güvenliği ve ev ekonomisi alanlarında yüz yüze ve uzaktan eğitimler sunulmaktadır.",
      "Uygulamalı yayım projeleriyle fide, ekipman ve girişimcilik destekleri bir arada yürütülerek yenilik adaptasyonu teşvik edilir.",
      "Resmî desteklerden faydalanmada ÇKS/HBS kayıtları ve İl/İlçe Tarım Müdürlükleriyle doğrudan iletişim kritik rol oynar.",
    ],
    cumraConnection:
      "Çumra'da yeni bir teknik öğrenmek isteyen üreticilerin ilk başvuru kaynağı %45 ile İl/İlçe Tarım Müdürlüğü uzmanlarıdır; bu kanalın kadınlara açılması en hızlı kaldıraçtır.",
    url: "https://www.tarimorman.gov.tr/EYDB",
  },
  {
    id: "tuik-istihdam-istatistikleri",
    title: "İstihdam, İşsizlik ve Ücret — İstatistiklerle Kadın ve Tarımsal İşgücü Verileri",
    authors: "Türkiye İstatistik Kurumu (TÜİK)",
    institution: "TÜİK Veri Portalı",
    year: 2025,
    category: "Türkiye Verileri",
    language: "TR",
    sourceType: "Resmî Portal",
    summary:
      "Türkiye'de kadın işgücüne katılımı, sektörel istihdam payları ve tarım sektöründeki kayıtdışı/ücretsiz aile işçiliği göstergelerini barındıran resmî istatistik portalı.",
    keyFindings: [
      "Tarım sektörü, Türkiye'de kadınların en yüksek kayıtdışı ve ücretsiz aile işçisi oranıyla yer aldığı sektörlerden biridir.",
      "İstatistiklerle Kadın bültenleri, kırsal ve kentsel işgücü farklarını ve eğitim düzeyine göre katılım eğilimlerini yıllara göre izler.",
      "ADNKS ilçe nüfus verileri Çumra'nın 2025 yılı nüfusunu 68.803 olarak ortaya koymaktadır.",
    ],
    cumraConnection:
      "Sunumdaki Çumra nüfus göstergesi (68.803) ve sahadaki sosyal güvencesiz birey oranı (%54,8) TÜİK'in ulusal eğilimleriyle karşılaştırılmalıdır.",
    url: "https://data.tuik.gov.tr/Kategori/GetKategori?p=istihdam-issizlik-ve-ucret-108",
  },
  {
    id: "dergipark-kirsal-kadin-yayim",
    title: "Kırsal Kadın ve Tarımsal Yayım Literatürü — Akademik Makale Taraması",
    authors: "Çeşitli Araştırmacılar (DergiPark)",
    institution: "TÜBİTAK ULAKBİM DergiPark",
    year: 2025,
    category: "Tarımsal Yayım & Eğitim",
    language: "TR",
    sourceType: "Literatür Arşivi",
    summary:
      "Türkiye'deki ziraat ve sosyal bilimler dergilerinde yayımlanan kırsal kadın, tarımsal yayım erişimi ve hane içi karar alma odaklı hakemli makalelerin güncel arama dizini.",
    keyFindings: [
      "Tokat, Uşak ve Kuzeydoğu Anadolu gibi farklı bölgelerdeki çalışmalar, kadının tarlada yüksek emeğine karşın karar süreçlerinde geri planda kaldığını doğrulamaktadır.",
      "Eğitim düzeyi, gelir katkısı ve kurumsal erişim, kadının hane içi kararlara katılımını anlamlı düzeyde yükselten başlıca değişkenlerdir.",
      "Bölgesel saha çalışmaları, köy içi uygulamalı yayım ve kadın dostu eğitim ortamlarını ortak çözüm olarak önermektedir.",
    ],
    cumraConnection:
      "Konya-Çumra saha bulgularımızı Türkiye'deki diğer illerde yapılan tarımsal yayım ve kırsal kadın araştırmalarıyla kıyaslamak için doğrudan başvuru kaynağıdır.",
    url: "https://dergipark.org.tr/tr/search?q=k%C4%B1rsal+kad%C4%B1n+tar%C4%B1msal+yay%C4%B1m",
  },
  {
    id: "dergipark-kadin-kooperatifleri",
    title: "Kadın Kooperatifleri ve Kırsal Kalkınma — Hakemli Yayın Arşivi",
    authors: "Çeşitli Araştırmacılar (DergiPark)",
    institution: "TÜBİTAK ULAKBİM DergiPark",
    year: 2025,
    category: "Kooperatifler & Örgütlenme",
    language: "TR",
    sourceType: "Literatür Arşivi",
    summary:
      "Kırsal alanda kadınların kooperatifleşme süreçlerini, ürün pazarlama gücünü, birlik yönetimindeki temsiliyetini ve sürdürülebilirlik engellerini inceleyen akademik çalışmalar dizini.",
    keyFindings: [
      "Kadın kooperatifleri, üretilen ürünlerin aracıya bağımlı olmadan katma değerli ve doğrudan satışında önemli bir kaldıraçtır.",
      "Örgütlenme eksikliği olan köylerde kadın üreticiler hem fiyat pazarlığında hem de destek programlarını takipte dezavantajlıdır.",
      "Kooperatif içi eğitim ve ortak yönetim deneyimi kadınların özgüvenini ve hane içi karar yetkisini güçlendirir.",
    ],
    cumraConnection:
      "Likert 10. boyut 'Köyde kadın kooperatifi varlığı' maddesinin (10.1: 2,25) düşüklüğü ile katılımcıların açık uçlu 'kooperatif kurulmalı' talepleri bu literatürle doğrudan örtüşmektedir.",
    url: "https://dergipark.org.tr/tr/search?q=kad%C4%B1n+kooperatifleri",
  },
];

export const OFFICIAL_BIBLIOGRAPHY: BibliographyItem[] = [
  {
    id: 1,
    source: "Konya Yatırım (konyadayatirim.gov.tr)",
    detail: "Çumra ilçe profili",
    url: "https://www.konyadayatirim.gov.tr/",
  },
  {
    id: 2,
    source: "TÜİK",
    detail: "Adrese Dayalı Nüfus Kayıt Sistemi (ADNKS) 2025 ilçe verileri (68.803 nüfus)",
    url: "https://data.tuik.gov.tr/Kategori/GetKategori?p=istihdam-issizlik-ve-ucret-108",
  },
  {
    id: 3,
    source: "T.C. Kültür ve Turizm Bakanlığı",
    detail: "muze.gov.tr / kvmgm.ktb.gov.tr — Çatalhöyük kazı alanı ve görsel kaynağı",
  },
  {
    id: 4,
    source: "UNESCO",
    detail: "Dünya Mirası Listesi — Neolitik Çatalhöyük Alanı (2012)",
    url: "https://whc.unesco.org/en/list/1405/",
  },
  {
    id: 5,
    source: "Konya İl Tarım ve Orman Müdürlüğü",
    detail: "Çumra ilçe tarım ve ürün istatistikleri",
    url: "https://www.tarimorman.gov.tr/EYDB",
  },
  {
    id: 6,
    source: "Çumra Belediyesi",
    detail: "Stratejik Plan (2020–2024)",
  },
  {
    id: 7,
    source: "Saha Araştırması (7 Çapa 1 Dümen)",
    detail: "Konya Çumra ilçesi yüz yüze anket ve saha gözlem notları (N = 20 hane, n = 84 birey, 2026)",
  },
  {
    id: 8,
    source: "Ali Fatih Akçay",
    detail: "Trabzon Fotoğrafı (Tarım ve İnsan Fotoğraf Yarışması Arşivi — sunum kapak görseli)",
  },
];
