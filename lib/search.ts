import { CATEGORIES, Center } from "./data";

/**
 * Qidiruv mantig'i:
 * 1) Agar kiritilgan matn biror yo'nalish nomiga ANIQ mos kelsa (yoki uning
 *    yagona prefiksi bo'lsa) — masalan "IT" yoki "Ingliz tili" — natijalar
 *    FAQAT o'sha yo'nalishdagi markazlar bilan cheklanadi.
 * 2) Aks holda, markaz nomi va kurslar bo'yicha erkin qidiruv ishlaydi.
 */
export function matchCenter(center: Center, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const exactCategory = CATEGORIES.find((cat) => cat.toLowerCase() === q);
  const prefixMatches = CATEGORIES.filter((cat) => cat.toLowerCase().startsWith(q));
  const matchedCategory = exactCategory || (prefixMatches.length === 1 ? prefixMatches[0] : null);

  if (matchedCategory) {
    return center.categories.includes(matchedCategory);
  }

  return (
    center.name.toLowerCase().includes(q) ||
    center.categories.some((cat) => cat.toLowerCase().includes(q)) ||
    center.courses.some((course) => course.courseName.toLowerCase().includes(q)) ||
    center.city.toLowerCase().includes(q)
  );
}
