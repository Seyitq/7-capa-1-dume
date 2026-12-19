"use client";

import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  Download,
  Eye,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { households, likertData } from "@/lib/data";
import { formatTrDecimal, getLikertTierMeta } from "@/lib/utils";
import type { HouseholdRecord } from "@/lib/types";
import { HouseholdDrawer } from "@/components/table/HouseholdDrawer";

type TabId =
  | "profile"
  | "land"
  | "decision"
  | "education"
  | "likert"
  | "open";

const TABS: { id: TabId; label: string }[] = [
  { id: "profile", label: "Hane Profili" },
  { id: "land", label: "Arazi & Hayvancılık" },
  { id: "decision", label: "İş Bölümü & Karar" },
  { id: "education", label: "Eğitim & Bilgi" },
  { id: "likert", label: "Likert Ortalamaları" },
  { id: "open", label: "Açık Uçlu Cevaplar" },
];

export function SurveyDataTable() {
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [villageFilter, setVillageFilter] = useState<string>("Tümü");
  const [livestockFilter, setLivestockFilter] = useState<string>("Tümü");
  const [barrierFilter, setBarrierFilter] = useState<string>("Tümü");
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "id", desc: false },
  ]);
  const [selectedHousehold, setSelectedHousehold] =
    useState<HouseholdRecord | null>(null);

  const filteredData = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return households.filter((h) => {
      if (villageFilter !== "Tümü" && h.village !== villageFilter) return false;
      if (livestockFilter === "Evet" && !h.livestock.hasLivestock) return false;
      if (livestockFilter === "Hayır" && h.livestock.hasLivestock) return false;
      if (barrierFilter !== "Tümü") {
        const raw = h.educationBarrierRaw.toLocaleLowerCase("tr-TR");
        if (barrierFilter === "mekan" && !raw.includes("uygun olmaması"))
          return false;
        if (barrierFilter === "yok" && !raw.includes("engel bulunmamaktadır"))
          return false;
        if (barrierFilter === "habersiz" && !raw.includes("haberdar dahi"))
          return false;
        if (barrierFilter === "saat" && !raw.includes("çakışması")) return false;
      }
      if (q) {
        const haystack = [
          h.code,
          h.village,
          h.enumerator,
          h.agriWorkDivision,
          h.householdCareDivision,
          h.productionDecision,
          h.budgetControl,
          h.educationBarrierRaw,
          h.infoSourceRaw,
          h.openEndedExpectations,
          h.openEndedImpact,
        ]
          .join(" ")
          .toLocaleLowerCase("tr-TR");
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [villageFilter, livestockFilter, barrierFilter, searchQuery]);

  const columns = useMemo<ColumnDef<HouseholdRecord>[]>(() => {
    const baseCols: ColumnDef<HouseholdRecord>[] = [
      {
        id: "id",
        accessorKey: "id",
        header: "Hane",
        cell: ({ row }) => (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedHousehold(row.original);
            }}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-pine hover:text-turquoise whitespace-nowrap tabular-nums"
          >
            <span>{row.original.code}</span>
            <Eye className="h-3 w-3 opacity-50" />
          </button>
        ),
      },
      {
        id: "village",
        accessorKey: "village",
        header: "Köy / Mahalle",
        cell: ({ getValue }) => (
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${
              getValue() === "Alibeyhüyüğü"
                ? "bg-turquoise/10 text-turquoise"
                : "bg-linen text-ink-muted"
            }`}
          >
            {String(getValue())}
          </span>
        ),
      },
    ];

    if (activeTab === "profile") {
      return [
        ...baseCols,
        {
          id: "totalPopulation",
          accessorKey: "totalPopulation",
          header: "Nüfus",
          cell: ({ getValue }) => (
            <span className="font-mono font-semibold tabular-nums">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "gender",
          accessorFn: (r) => r.femaleCount,
          header: "Erkek / Kadın",
          cell: ({ row }) => (
            <span className="font-mono text-xs tabular-nums whitespace-nowrap">
              {row.original.maleCount}E / {row.original.femaleCount}K
            </span>
          ),
        },
        {
          id: "averageAge",
          accessorKey: "averageAge",
          header: "Ort. Yaş",
          cell: ({ getValue }) => {
            const v = getValue() as number | null;
            return (
              <span className="font-mono tabular-nums">
                {v !== null ? formatTrDecimal(v, 1) : "—"}
              </span>
            );
          },
        },
        {
          id: "workingAgeCount",
          accessorKey: "workingAgeCount",
          header: "İş Gücü (15–64)",
          cell: ({ getValue }) => (
            <span className="font-mono text-turquoise font-semibold tabular-nums">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "agriExperiencedCount",
          accessorKey: "agriExperiencedCount",
          header: "Tarımsal Deneyim",
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums">{String(getValue())}</span>
          ),
        },
        {
          id: "socialSecurityCount",
          accessorKey: "socialSecurityCount",
          header: "Sosyal Güvence",
          cell: ({ getValue }) => (
            <span className="font-mono tabular-nums">{String(getValue())}</span>
          ),
        },
        {
          id: "enumerator",
          accessorKey: "enumerator",
          header: "Anketör",
          cell: ({ getValue }) => (
            <span className="text-xs text-ink-muted whitespace-nowrap">
              {String(getValue())}
            </span>
          ),
        },
      ];
    }

    if (activeTab === "land") {
      return [
        ...baseCols,
        {
          id: "hasLivestock",
          accessorFn: (r) => (r.livestock.hasLivestock ? 1 : 0),
          header: "Hayvancılık",
          cell: ({ row }) => (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                row.original.livestock.hasLivestock
                  ? "bg-turquoise/15 text-turquoise"
                  : "bg-linen text-ink-muted"
              }`}
            >
              {row.original.livestock.hasLivestock ? "Evet" : "Hayır"}
            </span>
          ),
        },
        {
          id: "cattle",
          accessorFn: (r) => r.livestock.cattle ?? "—",
          header: "Büyükbaş",
          cell: ({ getValue }) => (
            <span className="font-mono text-xs">{String(getValue())}</span>
          ),
        },
        {
          id: "smallRuminants",
          accessorFn: (r) => r.livestock.smallRuminants ?? "—",
          header: "Küçükbaş",
          cell: ({ getValue }) => (
            <span className="font-mono text-xs whitespace-nowrap">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "ownedDa",
          accessorFn: (r) => r.land.ownedDa ?? -1,
          header: "Mülk (da)",
          cell: ({ row }) => (
            <span className="font-mono tabular-nums">
              {row.original.land.ownedDa ?? "—"}
            </span>
          ),
        },
        {
          id: "rentedDa",
          accessorFn: (r) => r.land.rentedDa ?? -1,
          header: "Kiralık (da)",
          cell: ({ row }) => (
            <span className="font-mono tabular-nums">
              {row.original.land.rentedDa ?? "—"}
            </span>
          ),
        },
        {
          id: "totalCultivatedDa",
          accessorFn: (r) => r.land.totalCultivatedDa ?? -1,
          header: "Toplam İşlenen (da)",
          cell: ({ row }) => (
            <span className="font-mono font-bold text-pine tabular-nums">
              {row.original.land.totalCultivatedDa ?? "—"}
            </span>
          ),
        },
      ];
    }

    if (activeTab === "decision") {
      return [
        ...baseCols,
        {
          id: "agriWorkDivision",
          accessorKey: "agriWorkDivision",
          header: "Tarımsal İş Yükü (2.1)",
          cell: ({ getValue }) => (
            <span className="block max-w-[210px] text-xs leading-snug">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "householdCareDivision",
          accessorKey: "householdCareDivision",
          header: "Ev / Çocuk / Ahır (2.2)",
          cell: ({ getValue }) => (
            <span className="block max-w-[210px] text-xs leading-snug">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "productionDecision",
          accessorKey: "productionDecision",
          header: "Üretim Kararı (3.1)",
          cell: ({ getValue }) => (
            <span className="block max-w-[210px] text-xs leading-snug">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "budgetControl",
          accessorKey: "budgetControl",
          header: "Bütçe Kontrolü (3.2)",
          cell: ({ getValue }) => (
            <span className="block max-w-[210px] text-xs leading-snug">
              {String(getValue())}
            </span>
          ),
        },
      ];
    }

    if (activeTab === "education") {
      return [
        ...baseCols,
        {
          id: "trainingAwareness",
          accessorKey: "trainingAwareness",
          header: "Eğitimden Haberdar Olma (4.1)",
          cell: ({ getValue }) => (
            <span className="inline-flex rounded-lg bg-terracotta/10 px-2.5 py-1 text-[11px] font-medium text-terracotta">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "educationBarrierRaw",
          accessorKey: "educationBarrierRaw",
          header: "Katılım Engeli (4.2)",
          cell: ({ getValue }) => (
            <span className="block max-w-[270px] text-xs leading-snug">
              {String(getValue())}
            </span>
          ),
        },
        {
          id: "infoSourceRaw",
          accessorKey: "infoSourceRaw",
          header: "İlk Bilgi Kaynağı (4.3)",
          cell: ({ getValue }) => (
            <span className="block max-w-[260px] text-xs leading-snug">
              {String(getValue())}
            </span>
          ),
        },
      ];
    }

    if (activeTab === "likert") {
      const dimCols: ColumnDef<HouseholdRecord>[] = likertData.dimensions.map(
        (d) => ({
          id: `dim_${d.id}`,
          accessorFn: (r) => r.likertDimensionAverages[String(d.id)] ?? 0,
          header: `B${d.id}`,
          cell: ({ getValue }) => {
            const val = Number(getValue());
            const meta = getLikertTierMeta(val);
            return (
              <span
                className="font-mono text-xs font-semibold tabular-nums"
                style={{ color: meta.color }}
                title={d.fullTitle}
              >
                {formatTrDecimal(val)}
              </span>
            );
          },
        })
      );
      return [
        ...baseCols,
        {
          id: "likertOverallAverage",
          accessorKey: "likertOverallAverage",
          header: "Genel Ort.",
          cell: ({ getValue }) => {
            const val = Number(getValue());
            const meta = getLikertTierMeta(val);
            return (
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${meta.bgClass} ${meta.textClass}`}
              >
                {formatTrDecimal(val)}
              </span>
            );
          },
        },
        ...dimCols,
      ];
    }

    // open
    return [
      ...baseCols,
      {
        id: "openEndedExpectations",
        accessorKey: "openEndedExpectations",
        header: "6.1 Yetkililerden Beklentiler",
        cell: ({ getValue }) => (
          <span className="block max-w-[340px] text-xs leading-relaxed">
            {String(getValue())}
          </span>
        ),
      },
      {
        id: "openEndedImpact",
        accessorKey: "openEndedImpact",
        header: "6.2 Aktif Katılımın Etkisi",
        cell: ({ getValue }) => (
          <span className="block max-w-[340px] text-xs leading-relaxed">
            {String(getValue())}
          </span>
        ),
      },
    ];
  }, [activeTab]);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const handleExportCsv = () => {
    const headers = [
      "Hane Kodu",
      "Köy / Mahalle",
      "Anketör",
      "Toplam Nüfus",
      "Erkek",
      "Kadın",
      "Ortalama Yaş",
      "İş Gücü (15-64)",
      "Tarımsal Deneyim",
      "Sosyal Güvence",
      "Hayvancılık",
      "Mülk Arazi (da)",
      "Kiralanan Arazi (da)",
      "Toplam İşlenen (da)",
      "Tarımsal İş Yükü",
      "Ev/Çocuk/Ahır Bakımı",
      "Üretim Kararı",
      "Bütçe Kontrolü",
      "Eğitimden Haberdar Olma",
      "Katılım Engeli",
      "İlk Bilgi Kaynağı",
      "Likert Genel Ort.",
      "6.1 Beklentiler",
      "6.2 Etki",
    ];
    const escape = (v: unknown) => {
      const s = String(v ?? "").replace(/"/g, '""');
      return `"${s}"`;
    };
    const rows = filteredData.map((h) =>
      [
        h.code,
        h.village,
        h.enumerator,
        h.totalPopulation,
        h.maleCount,
        h.femaleCount,
        h.averageAge ?? "",
        h.workingAgeCount,
        h.agriExperiencedCount,
        h.socialSecurityCount,
        h.livestock.hasLivestock ? "Evet" : "Hayır",
        h.land.ownedDa ?? "",
        h.land.rentedDa ?? "",
        h.land.totalCultivatedDa ?? "",
        h.agriWorkDivision,
        h.householdCareDivision,
        h.productionDecision,
        h.budgetControl,
        h.trainingAwareness,
        h.educationBarrierRaw,
        h.infoSourceRaw,
        h.likertOverallAverage,
        h.openEndedExpectations,
        h.openEndedImpact,
      ]
        .map(escape)
        .join(";")
    );
    const csv = "\uFEFF" + [headers.map(escape).join(";"), ...rows].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cumra-anket-verileri-anonim.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Column Group Tabs + CSV */}
      <div className="flex flex-col gap-4 rounded-2xl border border-linen-border bg-surface p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeTab === t.id
                    ? "bg-pine text-linen shadow-sm"
                    : "bg-linen text-ink/80 hover:bg-linen-border/70"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-pine bg-pine px-4 py-2 text-xs font-semibold text-melon transition-all hover:bg-pine-light"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CSV Dışa Aktar</span>
          </button>
        </div>

        {/* Filters */}
        <div className="grid gap-3 border-t border-linen-border pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Hane, köy, yanıt ara..."
              className="w-full rounded-xl border border-linen-border bg-linen py-2 pl-9 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-pine focus:outline-none"
            />
          </div>

          <select
            value={villageFilter}
            onChange={(e) => setVillageFilter(e.target.value)}
            className="rounded-xl border border-linen-border bg-linen px-3 py-2 text-xs text-ink focus:border-pine focus:outline-none"
          >
            <option value="Tümü">Köy/Mahalle: Tümü</option>
            <option value="Alibeyhüyüğü">Alibeyhüyüğü (7)</option>
            <option value="Belirtilmedi">Belirtilmedi (13)</option>
          </select>

          <select
            value={livestockFilter}
            onChange={(e) => setLivestockFilter(e.target.value)}
            className="rounded-xl border border-linen-border bg-linen px-3 py-2 text-xs text-ink focus:border-pine focus:outline-none"
          >
            <option value="Tümü">Hayvancılık: Tümü</option>
            <option value="Evet">Hayvancılık: Evet (8)</option>
            <option value="Hayır">Hayvancılık: Hayır (12)</option>
          </select>

          <select
            value={barrierFilter}
            onChange={(e) => setBarrierFilter(e.target.value)}
            className="rounded-xl border border-linen-border bg-linen px-3 py-2 text-xs text-ink focus:border-pine focus:outline-none"
          >
            <option value="Tümü">Eğitim Engeli: Tümü</option>
            <option value="mekan">Uygun olmayan mekân (köy kahvesi)</option>
            <option value="yok">Engel bulunmamaktadır</option>
            <option value="habersiz">Haberdar dahi olmaması</option>
            <option value="saat">Saatlerin çakışması</option>
          </select>
        </div>
      </div>

      {/* Info strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
          <SlidersHorizontal className="h-3.5 w-3.5 text-turquoise" />
          Gösterilen: <strong className="text-pine">{filteredData.length}</strong> /{" "}
          {households.length} hane
        </span>
        <span>
          Detaylı <strong>Hane Karnesi</strong> için herhangi bir satıra
          tıklayın.
        </span>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-3xl border border-linen-border bg-surface shadow-editorial">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-linen-border bg-linen/80 text-[11px] uppercase tracking-wider text-ink-muted">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => {
                    const canSort = header.column.getCanSort();
                    return (
                      <th
                        key={header.id}
                        className="px-4 py-3.5 font-semibold whitespace-nowrap select-none"
                      >
                        {canSort ? (
                          <button
                            type="button"
                            onClick={header.column.getToggleSortingHandler()}
                            className="inline-flex items-center gap-1 hover:text-pine transition-colors"
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            <ArrowUpDown className="h-3 w-3 opacity-50" />
                          </button>
                        ) : (
                          flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-linen-border/70">
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-12 text-center text-sm text-ink-muted"
                  >
                    Filtrelerinize uyan hane kaydı bulunamadı.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedHousehold(row.original)}
                    className="cursor-pointer transition-colors hover:bg-melon/10"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 align-middle">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <HouseholdDrawer
        household={selectedHousehold}
        onClose={() => setSelectedHousehold(null)}
      />
    </div>
  );
}
