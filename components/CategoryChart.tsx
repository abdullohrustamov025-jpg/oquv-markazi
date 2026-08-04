import { BarChart3 } from "lucide-react";
import { Center } from "@/lib/data";

export default function CategoryChart({ centers }: { centers: Center[] }) {
  const counts: Record<string, number> = {};
  centers.forEach((c) => c.categories.forEach((cat) => (counts[cat] = (counts[cat] || 0) + 1)));
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(([, v]) => v));

  return (
    <section id="statistika" className="scroll-mt-24 rounded-3xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#131A2E] p-6 shadow-card">
      <h3 className="font-display text-ink dark:text-white font-semibold text-[15px] mb-5 flex items-center gap-2">
        <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-300" /> Yo'nalishlar bo'yicha markazlar statistikasi
      </h3>
      <div className="space-y-3">
        {entries.map(([name, value]) => (
          <div key={name} className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-xs text-ink/55 dark:text-white/50">{name}</span>
            <div className="flex-1 h-2.5 rounded-full bg-black/[0.05] dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-indigo-500 dark:bg-indigo-400"
                style={{ width: `${(value / max) * 100}%` }}
              />
            </div>
            <span className="w-6 text-right text-xs font-semibold text-ink dark:text-white">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
