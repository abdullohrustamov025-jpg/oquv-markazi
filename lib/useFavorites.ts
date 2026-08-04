"use client";

import { useEffect, useState, useCallback } from "react";

const KEY = "edufinder:favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(KEY);
      if (stored) setFavorites(JSON.parse(stored));
    } catch {
      // localStorage mavjud emas — sukut bo'yicha bo'sh ro'yxat bilan davom etiladi
    }
    setReady(true);
  }, []);

  const toggle = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // saqlashda xatolik bo'lsa ham UI holati yangilanishda davom etadi
      }
      return next;
    });
  }, []);

  return { favorites, toggle, ready };
}
