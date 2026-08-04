"use client";

import { useState, FormEvent } from "react";
import { Check } from "lucide-react";
import { Course } from "@/lib/data";

/**
 * Hozircha forma faqat mahalliy holatda "yuborildi" deb belgilaydi.
 * Real loyihada onSubmit ichida quyidagicha MockAPI'ga POST qilinadi:
 *
 *   await fetch(`${process.env.NEXT_PUBLIC_MOCKAPI_BASE_URL}/demoRegistrations`, {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify({ name, phone, centerId, date }),
 *   });
 */
export default function DemoForm({ centerId, courses }: { centerId: number; courses: Course[] }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(courses[0]?.courseName ?? "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-700/50 bg-emerald-50 dark:bg-emerald-950/30 p-5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
          <Check className="w-4.5 h-4.5 text-white" />
        </div>
        <div>
          <p className="text-ink dark:text-white text-sm font-medium">Arizangiz qabul qilindi</p>
          <p className="text-ink/50 dark:text-white/45 text-xs">Markaz sizga tez orada bog'lanadi.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-black/10 dark:border-white/15 p-5 space-y-3">
      <p className="font-display text-ink dark:text-white font-semibold text-sm mb-1">Demo darsga yozilish</p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ismingiz"
        required
        className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-white placeholder-ink/35 dark:placeholder-white/30 outline-none focus:border-indigo-400"
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+998 90 123 45 67"
        required
        className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-white placeholder-ink/35 dark:placeholder-white/30 outline-none focus:border-indigo-400"
      />
      <select
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-indigo-400"
      >
        {courses.map((c) => (
          <option key={c.id} value={c.courseName}>
            {c.courseName}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="w-full py-2.5 rounded-xl bg-ink dark:bg-white text-white dark:text-ink text-sm font-semibold hover:opacity-85 transition-opacity"
      >
        Yuborish
      </button>
    </form>
  );
}
