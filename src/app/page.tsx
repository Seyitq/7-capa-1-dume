import { HomeShowcase } from "@/components/home/HomeShowcase";
import { getKpiSummary } from "@/lib/data";

export default function HomePage() {
  const kpis = getKpiSummary();
  return <HomeShowcase kpis={kpis} />;
}
