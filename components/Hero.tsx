import { Sparkles } from "lucide-react";
import { Center, CITIES } from "@/lib/data";

export default function Hero({ centers }: { centers: Center[] }) {
  const avgRating = (centers.reduce((s, c) => s + c.rating, 0) / centers.length).toFixed(1);
  const verifiedCount = centers.filter((c) => c.isVerified).length;

  const stats: [string, string][] = [
    [String(centers.length), "O'quv markazlari"],
    [String(CITIES.length), "Shaharlar"],
    [avgRating, "O'rtacha reyting"],
    [String(verifiedCount), "Tasdiqlangan"],
  ];

  return (
    <header className="max-w-5xl mx-auto px-5 pt-16 pb-12 text-center">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-700/60 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-medium mb-6">
        <Sparkles className="w-3.5 h-3.5" /> Sun'iy intellekt bilan ishlaydi
      </div>
      <h1 className="font-display text-[2.5rem] md:text-[3.25rem] leading-[1.1] font-semibold text-ink dark:text-white mb-5">
        O'zingizga mos o'quv markazini
        <br />
        <span className="text-indigo-600 dark:text-indigo-300">sun'iy intellekt</span> yordamida toping
      </h1>
      <p className="text-ink/55 dark:text-white/55 max-w-xl mx-auto mb-10 text-[15px]">
        {centers.length}+ tasdiqlangan o'quv markazi, real AI tavsiyalar va shaxsiy yo'l xaritasi — bittа joyda.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
        {stats.map(([val, label]) => (
          <div
            key={label}
            className="rounded-2xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#131A2E] py-4 shadow-card"
          >
            <p className="font-display text-2xl font-semibold text-ink dark:text-white">{val}</p>
            <p className="text-ink/40 dark:text-white/40 text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>
    </header>
  );
}
