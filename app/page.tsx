import { getCenters } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CenterExplorer from "@/components/CenterExplorer";
import CategoryChart from "@/components/CategoryChart";
import AIPanel from "@/components/AIPanel";

export default async function HomePage() {
  const centers = await getCenters();

  return (
    <div className="min-h-screen bg-paper dark:bg-[#0B1020]">
      <Navbar />
      <Hero centers={centers} />

      <main className="max-w-6xl mx-auto px-5 pb-20 grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        <div className="space-y-10">
          <CenterExplorer centers={centers} />
          <CategoryChart centers={centers} />
        </div>
        <div id="ai" className="scroll-mt-24 lg:sticky lg:top-20">
          <AIPanel />
        </div>
      </main>

      <footer className="border-t border-black/[0.06] dark:border-white/10 py-8 text-center text-ink/35 dark:text-white/30 text-xs">
        EduFinder AI — O'zbekistondagi xususiy o'quv markazlari katalogi
      </footer>
    </div>
  );
}
