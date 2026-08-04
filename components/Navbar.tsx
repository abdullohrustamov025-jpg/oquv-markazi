"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Compass, Moon, Sun } from "lucide-react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("edufinder:theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("edufinder:theme", next ? "dark" : "light");
  };

  return (
    <nav className="sticky top-0 z-30 border-b border-black/[0.06] dark:border-white/10 bg-paper/85 dark:bg-[#0B1020]/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-ink dark:bg-white flex items-center justify-center">
            <Compass className="w-4.5 h-4.5 text-white dark:text-ink" />
          </div>
          <span className="font-display font-semibold text-ink dark:text-white">
            EduFinder <span className="text-indigo-600 dark:text-indigo-300">AI</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm text-ink/60 dark:text-white/55">
          <a href="/#markazlar" className="hover:text-ink dark:hover:text-white transition-colors">
            O'quv markazlari
          </a>
          <a href="/#ai" className="hover:text-ink dark:hover:text-white transition-colors">
            AI Maslahatchi
          </a>
          <a href="/#statistika" className="hover:text-ink dark:hover:text-white transition-colors">
            Statistika
          </a>
        </div>
        <button
          onClick={toggle}
          aria-label="Rejimni almashtirish"
          className="w-9 h-9 rounded-lg border border-black/10 dark:border-white/15 flex items-center justify-center text-ink/60 dark:text-white/60 hover:border-black/25"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </nav>
  );
}
