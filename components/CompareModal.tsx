"use client";

import { X, Scale } from "lucide-react";
import { Center } from "@/lib/data";

const ROWS: [string, (c: Center) => string][] = [
  ["Shahar", (c) => `${c.city}, ${c.district}`],
  ["Reyting", (c) => `${c.rating.toFixed(1)} ★`],
  ["Oylik narx", (c) => `${c.monthlyPrice.toLocaleString()} so'm`],
  ["O'quvchilar", (c) => c.studentsCount.toLocaleString()],
  ["O'qituvchilar", (c) => String(c.teachersCount)],
  ["Sertifikat foizi", (c) => `${c.certificateRate}%`],
  ["Demo dars", (c) => (c.demoAvailable ? "Mavjud" : "Yo'q")],
  ["Yo'nalishlar", (c) => c.categories.join(", ")],
];

export default function CompareModal({ centers, onClose }: { centers: Center[]; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#131A2E] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold text-ink dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-300" /> Markazlarni taqqoslash
          </h3>
          <button onClick={onClose} aria-label="Yopish">
            <X className="w-5 h-5 text-ink/40 dark:text-white/50" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left pb-3 pr-4"></th>
                {centers.map((c) => (
                  <th key={c.id} className="text-left pb-3 px-4 font-display text-ink dark:text-white font-semibold">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, fn]) => (
                <tr key={label} className="border-t border-black/[0.06] dark:border-white/10">
                  <td className="py-3 pr-4 text-ink/45 dark:text-white/40">{label}</td>
                  {centers.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-ink/80 dark:text-white/75">
                      {fn(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
