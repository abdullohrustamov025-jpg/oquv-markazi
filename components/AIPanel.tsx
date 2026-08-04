"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Loader2, Send } from "lucide-react";
import RichText from "./RichText";
import RoadmapView, { RoadmapData } from "./RoadmapView";

type Message = { role: "user" | "ai"; text?: string; roadmap?: RoadmapData };

const SUGGESTIONS = [
  "IELTS uchun eng yaxshi markaz",
  "Byudjetim 700 ming, IT o'rganmoqchiman",
  "Frontend Developer bo'lmoqchiman",
  "Everest Education vs Cambridge Learning Center",
];

export default function AIPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Assalomu alaykum! Men EduFinder AI yordamchisiman. Maqsadingizni yozing — masalan \"Byudjetim 700 ming, IELTS uchun markaz kerak\" yoki \"Frontend Developer bo'lmoqchiman\" (yo'l xaritasi uchun).",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (override?: string) => {
    const text = (override ?? input).trim();
    if (!text || loading) return;

    const isRoadmap = /rejasi|yo'l xarita|roadmap|bo'lmoqchiman|bo'lishni xohlayman/i.test(text);
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, mode: isRoadmap ? "roadmap" : "chat" }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessages((m) => [...m, { role: "ai", text: data.error || "AI xizmatiga ulanishda xatolik yuz berdi." }]);
      } else if (isRoadmap) {
        try {
          const clean = String(data.text).replace(/```json|```/g, "").trim();
          const parsed: RoadmapData = JSON.parse(clean);
          setMessages((m) => [...m, { role: "ai", roadmap: parsed }]);
        } catch {
          setMessages((m) => [...m, { role: "ai", text: data.text }]);
        }
      } else {
        setMessages((m) => [...m, { role: "ai", text: data.text }]);
      }
    } catch {
      setMessages((m) => [...m, { role: "ai", text: "Server bilan bog'lanishda xatolik yuz berdi." }]);
    }
    setLoading(false);
  };

  return (
    <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#131A2E] shadow-card overflow-hidden flex flex-col h-[560px]">
      <div className="px-5 py-4 border-b border-black/[0.06] dark:border-white/10 bg-indigo-50/60 dark:bg-indigo-950/40 flex items-center gap-2">
        <Bot className="w-5 h-5 text-indigo-700 dark:text-indigo-300" />
        <div>
          <p className="font-display text-ink dark:text-white font-semibold text-sm">AI Maslahatchi</p>
          <p className="text-ink/40 dark:text-white/35 text-[11px]">Ma'lumotlar bazasini real vaqtda tahlil qiladi</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-ink text-white dark:bg-white dark:text-ink"
                  : "bg-black/[0.03] dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-ink/80 dark:text-white/80"
              }`}
            >
              {m.roadmap ? <RoadmapView data={m.roadmap} /> : <RichText text={m.text ?? ""} />}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-2.5 bg-black/[0.03] dark:bg-white/5 border border-black/[0.06] dark:border-white/10 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600 dark:text-indigo-300" />
              <span className="text-ink/40 dark:text-white/40 text-xs">AI tahlil qilmoqda...</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-5 pb-2 flex gap-1.5 flex-wrap">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="text-[11px] px-2.5 py-1 rounded-full border border-black/10 dark:border-white/15 text-ink/50 dark:text-white/45 hover:border-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-black/[0.06] dark:border-white/10 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Savolingizni yozing..."
          className="flex-1 bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-ink dark:text-white placeholder-ink/35 dark:placeholder-white/30 outline-none focus:border-indigo-400"
        />
        <button
          onClick={() => send()}
          disabled={loading}
          aria-label="Yuborish"
          className="w-10 h-10 rounded-xl bg-ink dark:bg-white text-white dark:text-ink flex items-center justify-center disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
