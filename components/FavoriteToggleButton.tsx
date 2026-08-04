"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/useFavorites";

export default function FavoriteToggleButton({ id }: { id: number }) {
  const { favorites, toggle, ready } = useFavorites();
  const isFavorite = ready && favorites.includes(id);

  return (
    <button
      onClick={() => toggle(id)}
      aria-label="Sevimlilarga qo'shish"
      className="w-11 h-11 rounded-full bg-white/90 dark:bg-black/50 backdrop-blur flex items-center justify-center shrink-0"
    >
      <Heart className={`w-5 h-5 ${isFavorite ? "fill-rose-600 text-rose-600" : "text-ink/55 dark:text-white/60"}`} />
    </button>
  );
}
