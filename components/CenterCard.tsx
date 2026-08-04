"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Star, Scale, ArrowUpRight } from "lucide-react";
import { Center } from "@/lib/data";
import Badge from "./Badge";

export default function CenterCard({
  center,
  isFavorite,
  onToggleFavorite,
  isComparing,
  onToggleCompare,
}: {
  center: Center;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  isComparing: boolean;
  onToggleCompare: (id: number) => void;
}) {
  return (
    <article className="group rounded-2xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#131A2E] shadow-card hover:shadow-cardHover transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="relative h-40 w-full">
        <Image
          src={center.image}
          alt={`${center.name} o'quv markazi`}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
        <button
          onClick={() => onToggleFavorite(center.id)}
          aria-label="Sevimlilarga qo'shish"
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur flex items-center justify-center"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-600 text-rose-600" : "text-ink/50 dark:text-white/60"}`} />
        </button>
        {center.isVerified && (
          <span className="absolute top-2.5 left-2.5">
            <Badge tone="emerald">Tasdiqlangan</Badge>
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-display text-[17px] font-semibold leading-snug text-ink dark:text-white">
            {center.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 pt-0.5">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span className="text-sm font-semibold text-ink dark:text-white">{center.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-ink/50 dark:text-white/45 text-xs mb-3">
          <MapPin className="w-3 h-3" /> {center.city}, {center.district}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {center.categories.slice(0, 3).map((cat) => (
            <Badge key={cat}>{cat}</Badge>
          ))}
        </div>

        <p className="text-ink/60 dark:text-white/55 text-[13px] leading-relaxed mb-4 line-clamp-2">
          {center.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-black/[0.06] dark:border-white/10">
          <div>
            <p className="font-display text-[15px] font-semibold text-ink dark:text-white">
              {center.monthlyPrice.toLocaleString()} so'm
            </p>
            <p className="text-[11px] text-ink/40 dark:text-white/35">oyiga</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onToggleCompare(center.id)}
              aria-label="Taqqoslashga qo'shish"
              className={`p-2 rounded-lg border transition-colors ${
                isComparing
                  ? "bg-indigo-50 border-indigo-300 text-indigo-700 dark:bg-indigo-900/40 dark:border-indigo-600 dark:text-indigo-200"
                  : "border-black/10 text-ink/40 hover:border-black/25 dark:border-white/15 dark:text-white/40"
              }`}
            >
              <Scale className="w-4 h-4" />
            </button>
            <Link
              href={`/markaz/${center.slug}`}
              className="px-3 py-2 rounded-lg bg-ink text-white dark:bg-white dark:text-ink text-xs font-semibold flex items-center gap-1 hover:opacity-85 transition-opacity"
            >
              Batafsil <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
