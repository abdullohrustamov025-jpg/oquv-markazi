"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import RichText from "./RichText";

export default function CenterAdvice({ centerName }: { centerName: string }) {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getAdvice = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `"${centerName}" haqida qisqacha AI tavsiyasi ber: kimlarga mos, nima uchun tanlash mumkin. 3-4 gap.`,
          mode: "chat",
        }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "AI xizmatiga ulanishda xatolik yuz berdi.");
      else setAdvice(data.text);
    } catch {
      setError("Server bilan bog'lanishda xatolik yuz berdi.");
    }
    setLoading(false);
  };

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-indigo-700/50 bg-indigo-50/50 dark:bg-indigo-950/30 p-5">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-display text-ink dark:text-white font-semibold text-sm flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-300" /> AI tavsiyasi
        </h4>
        {!advice && !loading && (
          <button onClick={getAdvice} className="text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline">
            Olish
          </button>
        )}
      </div>
      {loading && (
        <div className="flex items-center gap-2 text-ink/45 dark:text-white/40 text-xs">
          <Loader2 className="w-3.5 h-3.5 animate-spin" /> AI tahlil qilmoqda...
        </div>
      )}
      {error && <p className="text-rose-600 dark:text-rose-400 text-xs">{error}</p>}
      {advice && (
        <p className="text-ink/65 dark:text-white/60 text-[13px] leading-relaxed">
          <RichText text={advice} />
        </p>
      )}
      {!advice && !loading && !error && (
        <p className="text-ink/45 dark:text-white/40 text-xs">
          Ushbu markaz haqida AI xulosasini olish uchun &quot;Olish&quot; tugmasini bosing.
        </p>
      )}
    </div>
  );
}
