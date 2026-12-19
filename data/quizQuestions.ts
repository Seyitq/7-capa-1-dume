import type { QuizQuestion } from "@/lib/types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: "Çumra Coğrafyası",
    question:
      "Çumra'da bulunan ve 2012 yılında UNESCO Dünya Mirası Listesi'ne alınan dünyaca ünlü Neolitik yerleşim hangisidir?",
    options: ["Göbeklitepe", "Çatalhöyük", "Hattuşa", "Gordion"],
    correctIndex: 1,
    explanation:
      "Çumra, 2.090 km² yüzölçümü ve ~1.000 m rakımıyla Neolitik dönemden bu yana yerleşim hafızası taşır; Çatalhöyük 2012'de UNESCO Dünya Mirası Listesi'ne girmiştir.",
  },
  {
    id: 2,
    category: "Ekip Hikâyesi",
    question:
      "Grubumuzun adı olan '7 Çapa 1 Dümen' benzetmesinde 'Dümen' neyi temsil etmektedir?",
    options: [
      "En fazla araziye sahip üreticiyi",
      "Gemiyi yerinde tutan 7 sağlam desteği",
      "Bütün emeğin rotasını koruyan kaptanı",
      "Köydeki tarımsal makine parkını",
    ],
    correctIndex: 2,
    explanation:
      "7 arkadaşımız gemiyi yerinde tutan sağlam 7 çapa; 1 dümen ise emeğin rotasını koruyan kaptanı (Elif Yılmaz) simgeler.",
  },
  {
    id: 3,
    category: "Bilgiye Erişim",
    question:
      "Çumra saha araştırmasında resmi tarımsal eğitimlerden aile içinde yalnızca erkeklerin haberdar olduğu hanelerin oranı nedir?",
    options: ["%50 (10/20)", "%75 (15/20)", "%90 (18/20)", "%100 (20/20)"],
    correctIndex: 3,
    explanation:
      "Yapısal bulgu çarpıcıdır: Katılımcıların tamamı (%100, 20/20) eğitim ve toplantılardan yalnızca erkeklerin haberdar olduğunu ve katıldığını belirtmiştir.",
  },
  {
    id: 4,
    category: "Eğitim Engelleri",
    question:
      "Kadın üreticilerin tarımsal yayım ve eğitim faaliyetlerine katılımını engelleyen en büyük etken (%45,0 | n=9) hangisidir?",
    options: [
      "Eğitim yerlerinin uygun olmaması (köy kahvesi vb.)",
      "Ulaşım ücretlerinin yüksekliği",
      "Eğitim konularına ilgi duyulmaması",
      "İnternet bağlantısı olmaması",
    ],
    correctIndex: 0,
    explanation:
      "Köy kahvesi gibi geleneksel ve erkek ağırlıklı mekânlar (%45,0) katılımın önündeki en büyük engeldir. Onu haberdar olmama (%20,0) ve saat çakışması (%10,0) izler.",
  },
  {
    id: 5,
    category: "Bilgi Kaynakları",
    question:
      "Çumra'daki üreticilerin yeni bir teknik veya destek öğrenmek için ilk başvurdukları kaynak (%45,0 | n=9) hangisidir?",
    options: [
      "Komşular ve akrabalar",
      "Sosyal medya ve mobil uygulamalar",
      "İl / İlçe Tarım Müdürlüğü uzmanları",
      "Televizyon tarım kanalları",
    ],
    correctIndex: 2,
    explanation:
      "İlk sırada %45,0 (n=9) ile Tarım Müdürlüğü uzmanları ve ziraat mühendisleri, hemen ardından %40,0 (n=8) ile ziraat bayileri yer alır.",
  },
  {
    id: 6,
    category: "Sosyal Güvence",
    question:
      "Araştırılan 20 hanedeki 84 bireyden sosyal güvence kaydı bulunanların oranı nedir?",
    options: ["%28,4 (24 kişi)", "%45,2 (38 kişi)", "%63,1 (53 kişi)", "%81,0 (68 kişi)"],
    correctIndex: 1,
    explanation:
      "84 bireyin yalnızca 38'i (%45,2) sosyal güvencelidir; yani nüfusun yarısından fazlasında (%54,8) sosyal güvence kaydı bulunmamaktadır.",
  },
  {
    id: 7,
    category: "Likert Analizi",
    question:
      "15 boyutlu Likert ölçeğinde EN DÜŞÜK ortalamaya (2,45) sahip boyut hangisidir?",
    options: [
      "Hayvancılık ve Ahır Yönetimi",
      "Bilgi Kaynakları ve Dijital Okuryazarlık",
      "Karar Alma ve Planlama Süreçleri",
      "Toplumsal Statü, Takdir ve Algı",
    ],
    correctIndex: 2,
    explanation:
      "En düşük ortalama 2,45 (Katılmıyorum) ile '2. Karar Alma ve Planlama Süreçleri' boyutundadır. Onu 2,56 ile Eğitim/Yayım Erişimi izler.",
  },
  {
    id: 8,
    category: "Likert Analizi",
    question:
      "15 boyutlu Likert ölçeğinde EN YÜKSEK ortalamaya (4,15) sahip boyut hangisidir?",
    options: [
      "Gelecek Beklentileri ve Genç Nesil Niyeti",
      "Pazarlama, Satış ve Ticari Ağlar",
      "Gelir Yönetimi ve Bütçe Kontrolü",
      "Finansal Destek, Kredi ve Teşvik Erişimi",
    ],
    correctIndex: 0,
    explanation:
      "En yüksek ortalama 4,15 (Katılıyorum) ile '15. Gelecek Beklentileri ve Genç Nesil Niyeti' boyutundadır; 15.3 maddesi 4,70 ile tüm anketin zirvesindedir.",
  },
  {
    id: 9,
    category: "Hayvancılık Emeği",
    question:
      "Likert ölçeğinde 'Hayvancılık ve Ahır Yönetimi' (9. boyut) ortalaması kaç olarak ölçülmüştür?",
    options: ["2,15", "2,83", "3,23", "3,81"],
    correctIndex: 3,
    explanation:
      "Hayvancılık ve Ahır Yönetimi boyutu 3,81 ortalamayla en yüksek üçüncü boyuttur; özellikle günlük yemleme ve temizlik (9.1) 4,15 puan almıştır.",
  },
  {
    id: 10,
    category: "Gelir & Bütçe",
    question:
      "İşletme gelir ve bütçe dağılımında Bitkisel Üretim (%28) ile Hayvansal Üretim (%22) toplamda gelirin yüzde kaçını oluşturur?",
    options: ["%35", "%50", "%66", "%77"],
    correctIndex: 1,
    explanation:
      "Bitkisel (%28) ve hayvansal üretim (%22) toplamda %50 eder; yani işletme gelirinin yarısı doğrudan toprakta ve ahırda kazanılır.",
  },
  {
    id: 11,
    category: "Çumra Profili",
    question:
      "Çumra Ovası'nın sulama düzenini oluşturan başlıca su kaynağı ve baraj ikilisi hangisidir?",
    options: [
      "Kızılırmak ve Hirfanlı Barajı",
      "Çarşamba Çayı ve Apa Barajı",
      "Sakarya Nehri ve Sarıyar Barajı",
      "Gediz Nehri ve Demirköprü Barajı",
    ],
    correctIndex: 1,
    explanation:
      "Çumra'da karasal iklim ve sınırlı yağış nedeniyle Çarşamba Çayı kanal sistemi ile Apa Barajı tarımsal üretimin bel kemiğidir.",
  },
  {
    id: 12,
    category: "Çözüm Önerileri",
    question:
      "Açık uçlu anket sorularında katılımcıların yetkililerden EN SIK talep ettiği somut değişiklik hangisidir?",
    options: [
      "Tüm eğitimlerin yalnızca çevrimiçi yapılması",
      "Toplantıların il merkezine taşınması",
      "Uzmanların doğrudan köye gelip kadınlara özel ortam ve uygun saatte eğitim vermesi",
      "Sadece büyük ölçekli işletmelere kurs açılması",
    ],
    correctIndex: 2,
    explanation:
      "En güçlü saha talebi; uzman eğitmenlerin köye gelmesi, kadınlara özel lokallerin oluşturulması, uygun saat seçimi ve kadın kooperatiflerinin kurulmasıdır.",
  },
];
