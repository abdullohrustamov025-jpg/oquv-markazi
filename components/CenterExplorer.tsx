"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Scale, X, Heart } from "lucide-react";
import { CATEGORIES, CITIES, Center } from "@/lib/data";
import { matchCenter } from "@/lib/search";
import { useFavorites } from "@/lib/useFavorites";
import CenterCard from "./CenterCard";
import CompareModal from "./CompareModal";

const CHIP_TAGS = ["IT", "IELTS", "SAT", "Matematika", "Ingliz tili", "Robototexnika"];

export default function CenterExplorer({ centers }: { centers: Center[] }) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Barchasi");
  const [category, setCategory] = useState("Barchasi");
  const [demoOnly, setDemoOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "price_low" | "price_high" | "students">("rating");
  const [showFavOnly, setShowFavOnly] = useState(false);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const { favorites, toggle: toggleFavorite, ready } = useFavorites();

  const toggleCompare = (id: number) =>
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 4 ? [...prev, id] : prev
    );

  const filtered = useMemo(() => {
    let list = centers.filter((c) => {
      if (!matchCenter(c, query)) return false;
      if (city !== "Barchasi" && c.city !== city) return false;
      if (category !== "Barchasi" && !c.categories.includes(category)) return false;
      if (demoOnly && !c.demoAvailable) return false;
      if (showFavOnly && !favorites.includes(c.id)) return false;
      return true;
    });

    switch (sortBy) {
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "price_low":
        list = [...list].sort((a, b) => a.monthlyPrice - b.monthlyPrice);
        break;
      case "price_high":
        list = [...list].sort((a, b) => b.monthlyPrice - a.monthlyPrice);
        break;
      case "students":
        list = [...list].sort((a, b) => b.studentsCount - a.studentsCount);
        break;
    }
    return list;
  }, [centers, query, city, category, demoOnly, showFavOnly, favorites, sortBy]);

  return (
    <section id="markazlar" className="scroll-mt-24">
      <div className="max-w-xl mx-auto relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-ink/35 dark:text-white/35" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Yo'nalish yozing: IT, Ingliz tili, SAT, Matematika..."
          className="w-full bg-white dark:bg-[#131A2E] border border-black/10 dark:border-white/15 rounded-2xl pl-11 pr-4 py-3.5 text-[15px] text-ink dark:text-white placeholder-ink/35 dark:placeholder-white/30 outline-none focus:border-indigo-400 shadow-card transition-colors"
        />
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {CHIP_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setQuery(tag)}
            className={`px-3 py-1.5 rounded-full border text-xs transition-colors ${
              query.toLowerCase() === tag.toLowerCase()
                ? "border-indigo-400 text-indigo-700 bg-indigo-50 dark:bg-indigo-900/40 dark:text-indigo-200"
                : "border-black/10 text-ink/55 dark:border-white/15 dark:text-white/50 hover:border-black/25"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <SlidersHorizontal className="w-4 h-4 text-ink/35 dark:text-white/35" />
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-white dark:bg-[#131A2E] border border-black/10 dark:border-white/15 rounded-lg px-3 py-1.5 text-xs text-ink/70 dark:text-white/70 outline-none"
        >
          <option>Barchasi</option>
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-white dark:bg-[#131A2E] border border-black/10 dark:border-white/15 rounded-lg px-3 py-1.5 text-xs text-ink/70 dark:text-white/70 outline-none"
        >
          <option>Barchasi</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="bg-white dark:bg-[#131A2E] border border-black/10 dark:border-white/15 rounded-lg px-3 py-1.5 text-xs text-ink/70 dark:text-white/70 outline-none"
        >
          <option value="rating">Reyting bo'yicha</option>
          <option value="price_low">Arzon narx</option>
          <option value="price_high">Qimmat narx</option>
          <option value="students">O'quvchilar soni</option>
        </select>
        <button
          onClick={() => setDemoOnly((d) => !d)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            demoOnly
              ? "border-indigo-400 text-indigo-700 bg-indigo-50 dark:bg-indigo-900/40 dark:text-indigo-200"
              : "border-black/10 text-ink/60 dark:border-white/15 dark:text-white/55"
          }`}
        >
          Demo mavjud
        </button>
        <button
          onClick={() => setShowFavOnly((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            showFavOnly
              ? "border-rose-300 text-rose-700 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-300"
              : "border-black/10 text-ink/60 dark:border-white/15 dark:text-white/55"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${showFavOnly ? "fill-rose-600" : ""}`} />
          Sevimlilar {ready && favorites.length > 0 ? `(${favorites.length})` : ""}
        </button>
        <span className="text-ink/35 dark:text-white/35 text-xs ml-auto">{filtered.length} ta natija</span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-black/10 dark:border-white/15 rounded-2xl">
          <p className="text-ink/45 dark:text-white/40 text-sm">
            Hech narsa topilmadi. Boshqa so'z yoki filtr bilan urinib ko'ring.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <CenterCard
              key={c.id}
              center={c}
              isFavorite={favorites.includes(c.id)}
              onToggleFavorite={toggleFavorite}
              isComparing={compareIds.includes(c.id)}
              onToggleCompare={toggleCompare}
            />
          ))}
        </div>
      )}

      {compareIds.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#131A2E] px-4 py-3 shadow-cardHover">
          <Scale className="w-4 h-4 text-indigo-600 dark:text-indigo-300" />
          <span className="text-ink dark:text-white text-sm">{compareIds.length} ta markaz tanlandi</span>
          <button
            onClick={() => setShowCompare(true)}
            disabled={compareIds.length < 2}
            className="px-3 py-1.5 rounded-lg bg-ink dark:bg-white text-white dark:text-ink text-xs font-semibold disabled:opacity-40"
          >
            Taqqoslash
          </button>
          <button onClick={() => setCompareIds([])} className="text-ink/35 dark:text-white/40 hover:text-ink/70">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {showCompare && (
        <CompareModal
          centers={centers.filter((c) => compareIds.includes(c.id))}
          onClose={() => setShowCompare(false)}
        />
      )}
    </section>
  );
}
