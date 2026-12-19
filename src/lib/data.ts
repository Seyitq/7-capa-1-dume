import surveyJson from "@data/surveyData.json";
import likertJson from "@data/likertData.json";
import type {
  HouseholdRecord,
  LikertDataset,
  SurveyDataset,
} from "@/lib/types";

export const surveyData = surveyJson as SurveyDataset;
export const likertData = likertJson as LikertDataset;
export const households: HouseholdRecord[] = surveyData.households;

export function getKpiSummary() {
  const totalHouseholds = households.length;
  const totalIndividuals = households.reduce(
    (sum, h) => sum + h.totalPopulation,
    0
  );
  const maleCount = households.reduce((sum, h) => sum + h.maleCount, 0);
  const femaleCount = households.reduce((sum, h) => sum + h.femaleCount, 0);
  const workingAgeCount = households.reduce(
    (sum, h) => sum + h.workingAgeCount,
    0
  );
  const agriExperiencedCount = households.reduce(
    (sum, h) => sum + h.agriExperiencedCount,
    0
  );
  const socialSecurityCount = households.reduce(
    (sum, h) => sum + h.socialSecurityCount,
    0
  );
  const onlyMaleInformedCount = households.filter((h) =>
    h.trainingAwareness.toLowerCase().includes("sadece erkekler")
  ).length;

  const avgHouseholdSize = totalIndividuals / totalHouseholds;
  const avgWorkingAge = workingAgeCount / totalHouseholds;
  const avgAgriExp = agriExperiencedCount / totalHouseholds;

  return {
    totalHouseholds,
    totalIndividuals,
    maleCount,
    femaleCount,
    malePct: (maleCount / totalIndividuals) * 100,
    femalePct: (femaleCount / totalIndividuals) * 100,
    workingAgeCount,
    workingAgePct: (workingAgeCount / totalIndividuals) * 100,
    agriExperiencedCount,
    agriExperiencedPct: (agriExperiencedCount / totalIndividuals) * 100,
    socialSecurityCount,
    socialSecurityPct: (socialSecurityCount / totalIndividuals) * 100,
    uninsuredCount: totalIndividuals - socialSecurityCount,
    uninsuredPct:
      ((totalIndividuals - socialSecurityCount) / totalIndividuals) * 100,
    onlyMaleInformedCount,
    onlyMaleInformedPct: (onlyMaleInformedCount / totalHouseholds) * 100,
    avgHouseholdSize,
    avgWorkingAge,
    avgAgriExp,
    totalDimensions: likertData.totalDimensions,
    totalLikertItems: likertData.totalItems,
    overallLikertAverage: likertData.overallAverage,
  };
}

export interface FrequencyItem {
  key: string;
  label: string;
  shortLabel: string;
  count: number;
  pct: number;
  color: string;
  note: string;
}

export function getBarrierCounts(): FrequencyItem[] {
  const buckets = {
    mekan: 0,
    engel_yok: 0,
    haberdar_olmama: 0,
    saat: 0,
  };
  for (const h of households) {
    for (const b of h.educationBarriers) {
      if (b.includes("köy kahvesi") || b.includes("uygun olmaması")) {
        buckets.mekan += 1;
      } else if (b.includes("engel bulunmamaktadır")) {
        buckets.engel_yok += 1;
      } else if (b.includes("haberdar dahi olmaması")) {
        buckets.haberdar_olmama += 1;
      } else if (b.includes("çakışması")) {
        buckets.saat += 1;
      }
    }
  }
  const n = households.length;
  return [
    {
      key: "mekan",
      label: "Eğitim yerlerinin kadınlar için uygun olmaması (köy kahvesi vb.)",
      shortLabel: "Uygun olmayan mekân",
      count: buckets.mekan,
      pct: (buckets.mekan / n) * 100,
      color: "#C85A32",
      note: "Erkek ağırlıklı geleneksel mekânlar kadın katılımını fiilen engelliyor.",
    },
    {
      key: "engel_yok",
      label: "Herhangi bir engel bulunmamaktadır",
      shortLabel: "Engel yok",
      count: buckets.engel_yok,
      pct: (buckets.engel_yok / n) * 100,
      color: "#2A7B76",
      note: "Katılımcıların %30'u görünür bir engel tanımlamıyor.",
    },
    {
      key: "haberdar_olmama",
      label: "Kadınların bu tür eğitimlerden haberdar dahi olmaması",
      shortLabel: "Haberdar olmama",
      count: buckets.haberdar_olmama,
      pct: (buckets.haberdar_olmama / n) * 100,
      color: "#D99B26",
      note: "Duyurular kadınlara ulaşmadığı için süreç en başta kopuyor.",
    },
    {
      key: "saat",
      label: "Toplantı saatlerinin ev, çocuk ve ahır işleriyle çakışması",
      shortLabel: "Saat çakışması",
      count: buckets.saat,
      pct: (buckets.saat / n) * 100,
      color: "#7E5A4B",
      note: "Günlük hane ve ahır rutini toplantı zamanlamasıyla örtüşmüyor.",
    },
  ];
}

export function getInfoSourceCounts(): FrequencyItem[] {
  const buckets = {
    tarim_mud: 0,
    bayi: 0,
    dijital: 0,
    komsu: 0,
  };
  for (const h of households) {
    for (const s of h.infoSources) {
      if (s.includes("Tarım Müdürlüğü")) {
        buckets.tarim_mud += 1;
      } else if (s.includes("Ziraat bayileri")) {
        buckets.bayi += 1;
      } else if (s.includes("Sosyal medya")) {
        buckets.dijital += 1;
      } else if (s.includes("Komşular")) {
        buckets.komsu += 1;
      }
    }
  }
  const n = households.length;
  return [
    {
      key: "tarim_mud",
      label: "İl / İlçe Tarım Müdürlüğü uzmanları ve ziraat mühendisleri",
      shortLabel: "Tarım Müd. uzmanları",
      count: buckets.tarim_mud,
      pct: (buckets.tarim_mud / n) * 100,
      color: "#1C3028",
      note: "Kamu kurumu uzmanları en güvenilen ilk başvuru noktası.",
    },
    {
      key: "bayi",
      label: "Ziraat bayileri / Gübre-ilaç satan esnaf",
      shortLabel: "Ziraat bayileri",
      count: buckets.bayi,
      pct: (buckets.bayi / n) * 100,
      color: "#2A7B76",
      note: "Ticari esnaf, pratik girdi kararlarında güçlü bir ikinci kanal.",
    },
    {
      key: "dijital",
      label: "Sosyal medya, internet ve tarımsal mobil uygulamalar",
      shortLabel: "Sosyal medya / mobil",
      count: buckets.dijital,
      pct: (buckets.dijital / n) * 100,
      color: "#D99B26",
      note: "Dijital araçlar henüz ilk başvuru kaynağı olarak sınırlı.",
    },
    {
      key: "komsu",
      label: "Komşular / Akrabalar / Köydeki diğer üreticiler",
      shortLabel: "Komşular / akrabalar",
      count: buckets.komsu,
      pct: (buckets.komsu / n) * 100,
      color: "#C85A32",
      note: "Sosyal çevre üzerinden akran öğrenimi düşük oranda ilk kaynak.",
    },
  ];
}

export function getDecisionDistributions() {
  const countBy = (getter: (h: HouseholdRecord) => string) => {
    const map = new Map<string, number>();
    for (const h of households) {
      const k = getter(h);
      map.set(k, (map.get(k) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .map(([label, count]) => ({
        label,
        count,
        pct: (count / households.length) * 100,
      }))
      .sort((a, b) => b.count - a.count);
  };

  return {
    agriWork: countBy((h) => h.agriWorkDivision),
    householdCare: countBy((h) => h.householdCareDivision),
    productionDecision: countBy((h) => h.productionDecision),
    budgetControl: countBy((h) => h.budgetControl),
  };
}

export function getSurveyCountsByEnumerator(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const h of households) {
    counts[h.enumeratorSlug] = (counts[h.enumeratorSlug] ?? 0) + 1;
  }
  return counts;
}

export const INCOME_BUDGET_DATA = [
  {
    id: "bitkisel",
    name: "Bitkisel üretim gelirleri",
    value: 28,
    color: "#2A7B76",
    group: "Üretim Gövdesi",
    description:
      "Çumra ovasında buğday, şeker pancarı, dane mısır, havuç ve coğrafi işaretli Çumra kavunu gibi ana tarla ürünlerinden elde edilen gelir payı. Hayvansal üretimle birlikte toplam gelirin yarısını (%50) oluşturur.",
    takeaway:
      "Hangi ürünün ekileceğine karar vermek doğrudan işletme gelirinin dörtte birinden fazlasını belirler.",
  },
  {
    id: "hayvansal",
    name: "Hayvansal üretim gelirleri",
    value: 22,
    color: "#1C3028",
    group: "Üretim Gövdesi",
    description:
      "Büyükbaş, küçükbaş ve kümes hayvancılığı ile süt işleme (yoğurt, peynir, tereyağı) faaliyetlerinden gelen gelir. Likert 9. boyut (3,81) ahır bakımının büyük ölçüde kadın emeğine dayandığını gösterir.",
    takeaway:
      "Emek ağırlıklı olarak kadında olmasına rağmen stratejik veteriner/yatırım kararları hâlâ sınırlı paylaşılmaktadır.",
  },
  {
    id: "destekleme",
    name: "Tarımsal destekleme ve teşvikler",
    value: 16,
    color: "#C85A32",
    group: "Destek & Denge",
    description:
      "ÇKS bazlı devlet destekleri, mazot-gübre, kırsal kalkınma hibeleri ve genç/kadın çiftçi teşviklerinden oluşan üçüncü en büyük bütçe kalemi.",
    takeaway:
      "Takvimleri ve başvuru koşullarını takip eden kadın üreticiler işletmeye doğrudan kaynak kazandırabilir.",
  },
  {
    id: "girdi",
    name: "Girdi ve üretim maliyetleri kontrolü",
    value: 13,
    color: "#D99B26",
    group: "Gider Kontrolü",
    description:
      "Tohum, gübre, zirai ilaç, sulama enerjisi ve işçilik gibi sezonluk doğrudan üretim maliyetlerinin yönetimine ayrılan pay.",
    takeaway:
      "İşletme yönetim giderleriyle (%10) birlikte toplam %23'lük pay gider disiplinine ayrılır.",
  },
  {
    id: "yonetim",
    name: "İşletme ve yönetim giderleri kontrolü",
    value: 10,
    color: "#6C8E89",
    group: "Gider Kontrolü",
    description:
      "Makine bakımı, muhasebe, ulaşım, depolama ve genel işletme idaresi için planlanan bütçe kalemi.",
    takeaway:
      "Ekimden hasada yazılı takvim tutulması maliyet görünürlüğünü ve ortak karar almayı güçlendirir.",
  },
  {
    id: "tarim_disi",
    name: "Tarım dışı ve ek faaliyet gelirleri",
    value: 6,
    color: "#8EA87D",
    group: "Gelecek & Dayanıklılık",
    description:
      "Mevsimlik ek işler, yerel ürün işleme, el emeği veya tarım dışı hane kazançları ile riski dağıtan tamamlayıcı gelir.",
    takeaway:
      "İklim ve fiyat şoklarına karşı hanenin gelir çeşitliliğini artırır.",
  },
  {
    id: "yatirim",
    name: "Yatırım ve altyapı bütçe kalemleri",
    value: 3,
    color: "#527B9B",
    group: "Gelecek & Dayanıklılık",
    description:
      "Damla sulama modernizasyonu, ahır/depo iyileştirme ve yeni nesil ekipman yatırımlarına ayrılan pay.",
    takeaway:
      "Küçük görünse de uzun vadede beden gücü yükünü azaltıp verimi büyütür.",
  },
  {
    id: "diger",
    name: "Diğer gelirler ve rezerv kontrolü",
    value: 2,
    color: "#C48A78",
    group: "Gelecek & Dayanıklılık",
    description:
      "Kuraklık, don, hastalık veya beklenmedik makine arızalarına karşı kenarda tutulan acil durum ihtiyat payı.",
    takeaway:
      "Zayıf bir sezonu borçlanmadan atlatmak ve işletmeyi ayakta tutmak için kritik güvenlik ağıdır.",
  },
] as const;

export const SOLUTION_ROADMAP = [
  {
    no: "01",
    title: "Köyde uzman ve tecrübeli kişilerce eğitim",
    description:
      "İlgili kurumların ve uzman personelin doğrudan köye gelerek birebir kurs ve seminer açması, kadınların teknik bilgiye erişimini hızlandırır.",
    icon: "GraduationCap",
  },
  {
    no: "02",
    title: "Kadınlara özel mekân ve uygun saat seçimi",
    description:
      "Köy kahvesi yerine kadınların rahatça katılabileceği ayrı lokaller ve ev/çocuk/ahır mesaisiyle çakışmayan saatler katılımı doğrudan artırır.",
    icon: "Clock",
  },
  {
    no: "03",
    title: "Kooperatif, birlik ve yeni eğitim örgütleri",
    description:
      "Sadece tek seferlik eğitim değil; kadın kooperatifleri ve bilgi düzeyi yüksek yeni eğitici örgütler ile köyde kalıcı kurumsallık sağlanmalıdır.",
    icon: "Users",
  },
  {
    no: "04",
    title: "İlgili kurumların düzenli ve yönlendirici takibi",
    description:
      "Yöneticilerin ve kamu kurumlarının bilginin doğru kullanılması konusunda düzenli saha çalışmaları başlatması mevcut boşluğu kapatır.",
    icon: "Building2",
  },
  {
    no: "05",
    title: "İlgi çekici yenilikler ve pratik içerikler",
    description:
      "Klasik teorik anlatım yerine doğrudan uygulanabilir; verim, kalite, tertip, düzen, hijyen ve iş bölümü odaklı yenilikçi modüller hazırlanmalıdır.",
    icon: "Sparkles",
  },
  {
    no: "06",
    title: "Ekonomik katkı ve masraf yönetiminin vurgusu",
    description:
      "Gelir artışı beklentisinin yanında sahadan gelen 'masraflar artar' endişesini gidermek için maliyet kontrolü eğitimlere mutlaka eklenmelidir.",
    icon: "Wallet",
  },
  {
    no: "07",
    title: "Toplumsal rol ve sorumluluk bilinci",
    description:
      "Eğitimler teknik bilginin yanı sıra kadınların özgüvenini, karar alma yetkisini ve toplumsal temsiliyetini güçlendirecek şekilde kurgulanmalıdır.",
    icon: "Award",
  },
] as const;

export const KEY_TAKEAWAYS = [
  "Ev içi sorumluluklar ile çocuk ve hayvan bakımı ağırlıklı olarak kadınların omuzundadır; ancak üretim kararları ve gelir kontrolü büyük oranda erkek üreticilerde toplanmaktadır.",
  "Tarımsal toplantı ve eğitim duyuruları kadınlara ulaşmamakta; köy kahvesi gibi uygun olmayan mekânlar ve ev işleriyle çakışan saatler katılımı doğrudan engellemektedir.",
  "Ölçek ortalamalarında en düşük puanlar karar alma (2,45), eğitim ve yayım hizmetlerine erişim (2,56) ile gelir yönetimi (2,65) boyutlarında görülürken; en yüksek beklenti gelecek ve genç nesil (4,15) boyutunda çıkmıştır.",
  "Açık uçlu cevaplar, kadınlara özel mekânlarda ve uygun saatlerde uzmanlarca verilecek köy içi eğitimlerin ve kadın kooperatiflerinin sahada en gerçekçi çözüm olduğunu göstermektedir.",
  "Kadınların eğitime ve kararlara aktif katılımının; verimi, kaliteyi, tertip-düzeni ve hane gelirini artıracağı yönündeki genel görüş, bu alandaki çalışmaların hem hane hem de bölge ekonomisine katkı sağlayacağını ortaya koymaktadır.",
];
