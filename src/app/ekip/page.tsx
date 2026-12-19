import type { Metadata } from "next";
import { Anchor, ClipboardList, Compass } from "lucide-react";
import { TEAM_MEMBERS } from "@data/teamMembers";
import { getSurveyCountsByEnumerator } from "@/lib/data";
import { scanTeamPhotos } from "@/lib/mediaScanner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ekip: 7 Çapa 1 Dümen | Çumra Saha Araştırması",
  description:
    "Selçuk Üniversitesi Ziraat Fakültesi 7 Çapa 1 Dümen araştırma ekibi ve anket katkıları.",
};

export default function EkipPage() {
  const counts = getSurveyCountsByEnumerator();
  const teamPhotos = scanTeamPhotos();
  const totalSurveys = Object.values(counts).reduce((s, v) => s + v, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Story Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-pine-border bg-pine p-8 text-linen shadow-editorial sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-melon/15 blur-3xl"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-melon">
              Bölüm 02 · Grubun İsminin Kökeni
            </p>
            <h1 className="font-serif text-3xl font-semibold sm:text-5xl">
              7 Çapa, 1 Dümen
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-linen/80 sm:text-base">
              Bizim grubumuz 7 erkek ve bir kızdan oluşuyor. Derslerde,
              toplantılarda, işlerin yetiştiği yoğun günlerde herkes bir yerden
              çeker. Ama birinin ipi toplayıp rotayı şaşırmaması gerekir. 7
              arkadaşımız gemiyi yerinde tutan, sağlam basan{" "}
              <strong className="text-linen">7 çapa</strong>; 1 dümen ise o
              geminin kaptanı, bütün emeğin rotasını koruyan taraftır.
            </p>
            <blockquote className="rounded-2xl border border-melon/40 bg-pine-light/80 px-5 py-4 font-serif text-lg italic text-melon sm:text-xl">
              &ldquo;Üretimin, emeğin ve toprağın içinde bu kadar farklı yerlerde
              dururken bilgi kime ulaşıyor, dümeni kim tutuyor?&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="h-52 w-52 overflow-hidden rounded-3xl border-2 border-melon/60 bg-[#f9f6ee] shadow-xl">
              <img
                src="/brand/logo-7-capa-1-dumen.jpg"
                alt="7 Çapa 1 Dümen Amblemi"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs text-linen/65 tabular-nums">
              8 Üye · Toplam {totalSurveys} Saha Anketi
            </p>
          </div>
        </div>
      </section>

      {/* Member Grid */}
      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-pine sm:text-3xl">
              Araştırma Ekibi
            </h2>
            <p className="text-sm text-ink-muted">
              Her karttaki anket sayısı doğrudan{" "}
              <code className="font-mono text-xs text-pine">surveyData.json</code>{" "}
              üzerinden otomatik hesaplanır.
            </p>
          </div>
          <p className="text-xs text-ink-muted">
            Fotoğraf eklemek için:{" "}
            <code className="rounded bg-surface border border-linen-border px-2 py-0.5 font-mono text-[11px] text-pine">
              /public/team/&lt;slug&gt;.jpg
            </code>
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => {
            const photoSrc = teamPhotos[member.slug];
            const surveyCount = counts[member.slug] ?? 0;

            return (
              <article
                key={member.slug}
                className={`relative flex flex-col rounded-3xl border p-6 shadow-editorial transition-all hover:-translate-y-0.5 ${
                  member.isCaptain
                    ? "border-melon bg-pine text-linen"
                    : "border-linen-border bg-surface text-ink"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                      member.isCaptain
                        ? "bg-melon text-pine"
                        : "bg-linen text-ink-muted"
                    }`}
                  >
                    {member.isCaptain ? (
                      <>
                        <Compass className="h-3 w-3" />
                        Dümen / Kaptan
                      </>
                    ) : (
                      <>
                        <Anchor className="h-3 w-3" />
                        Çapa
                      </>
                    )}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums ${
                      member.isCaptain
                        ? "bg-pine-light text-melon border border-melon/40"
                        : surveyCount > 0
                        ? "bg-turquoise/10 text-turquoise"
                        : "bg-linen text-ink-muted"
                    }`}
                  >
                    <ClipboardList className="h-3 w-3" />
                    {surveyCount > 0 ? `${surveyCount} Anket` : "Literatür"}
                  </span>
                </div>

                <div className="flex flex-col items-center text-center">
                  {photoSrc ? (
                    <div
                      className={`h-24 w-24 overflow-hidden rounded-full border-2 shadow-md ${
                        member.isCaptain ? "border-melon" : "border-linen-border"
                      }`}
                    >
                      <img
                        src={photoSrc}
                        alt={member.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className="flex h-24 w-24 items-center justify-center rounded-full font-serif text-2xl font-bold text-white shadow-md"
                      style={{ backgroundColor: member.accent }}
                    >
                      {member.initials}
                    </div>
                  )}

                  <h3
                    className={`mt-4 font-serif text-xl font-semibold ${
                      member.isCaptain ? "text-linen" : "text-pine"
                    }`}
                  >
                    {member.name}
                  </h3>
                  <p
                    className={`mt-0.5 text-xs font-medium ${
                      member.isCaptain ? "text-melon" : "text-ink-muted"
                    }`}
                  >
                    {member.responsibilities}
                  </p>
                  <p
                    className={`mt-3 text-xs leading-relaxed ${
                      member.isCaptain ? "text-linen/75" : "text-ink/75"
                    }`}
                  >
                    {member.bio}
                  </p>
                </div>

                <div
                  className={`mt-5 border-t pt-3 text-center font-mono text-[10px] ${
                    member.isCaptain
                      ? "border-pine-border text-linen/45"
                      : "border-linen-border text-ink-muted/70"
                  }`}
                >
                  /public/team/{member.slug}.jpg
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
