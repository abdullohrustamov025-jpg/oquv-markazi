export type Course = {
  id: string;
  courseName: string;
  category: string;
  duration: string;
  monthlyPrice: number;
  teacher: string;
  level: string;
  description: string;
};

export type Center = {
  id: number;
  slug: string;
  name: string;
  initials: string;
  categories: string[];
  city: string;
  district: string;
  rating: number;
  studentsCount: number;
  teachersCount: number;
  certificateRate: number;
  monthlyPrice: number;
  demoAvailable: boolean;
  isPopular: boolean;
  isVerified: boolean;
  courses: Course[];
  phone: string;
  telegram: string;
  description: string;
  image: string;
};

export const CITIES = ["Toshkent", "Samarqand", "Buxoro", "Andijon", "Namangan", "Farg'ona"];

export const CATEGORIES = [
  "IT",
  "IELTS",
  "SAT",
  "Ingliz tili",
  "Matematika",
  "Dizayn",
  "Robototexnika",
  "Frontend",
  "Backend",
];

const IMG = {
  code: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80&auto=format&fit=crop",
  screen: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=900&q=80&auto=format&fit=crop",
  classroom: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80&auto=format&fit=crop",
  handsUp: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80&auto=format&fit=crop",
  books: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=900&q=80&auto=format&fit=crop",
  robot: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?w=900&q=80&auto=format&fit=crop",
  team: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=80&auto=format&fit=crop",
  writing: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900&q=80&auto=format&fit=crop",
  campus: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80&auto=format&fit=crop",
  design: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&q=80&auto=format&fit=crop",
};

type Row = [
  string, string[], string, string, number, number, number, number, number,
  boolean, boolean, boolean, string, string, string
];

const raw: Row[] = [
  ["Najot Ta'lim", ["IT", "Frontend", "Backend"], "Toshkent", "Chilonzor", 4.9, 14200, 62, 94, 900000, true, true, true, "Frontend, Backend, Mobil dasturlash, Data Science", "+998 71 200 00 00", IMG.code],
  ["PDP Academy", ["IT", "Backend"], "Toshkent", "Yunusobod", 4.8, 9800, 45, 91, 1100000, true, true, true, "Backend (Java/PHP), DevOps, QA", "+998 71 201 00 00", IMG.screen],
  ["Mars IT School", ["IT", "Robototexnika"], "Toshkent", "Mirzo Ulug'bek", 4.7, 6300, 38, 88, 850000, true, true, true, "Robototexnika, IT asoslari, Game Dev", "+998 71 202 00 00", IMG.robot],
  ["Coddy Camp", ["IT", "Robototexnika"], "Toshkent", "Yashnobod", 4.6, 4100, 22, 85, 750000, true, false, true, "Scratch, Robototexnika, Python (bolalar)", "+998 71 203 00 00", IMG.robot],
  ["Mohirdev", ["IT", "Frontend"], "Toshkent", "Sergeli", 4.8, 5200, 27, 90, 950000, true, true, true, "Frontend, UI/UX, Mobil dasturlash", "+998 71 204 00 00", IMG.code],
  ["Astrum Education", ["IELTS", "SAT", "Ingliz tili"], "Toshkent", "Shayxontohur", 4.7, 7600, 41, 87, 700000, true, true, true, "IELTS, SAT, Umumiy ingliz tili", "+998 71 205 00 00", IMG.books],
  ["Cambridge Learning Center", ["Ingliz tili", "IELTS"], "Toshkent", "Mirobod", 4.9, 8900, 50, 93, 800000, true, true, true, "IELTS, Cambridge dasturlari, Bolalar guruhlari", "+998 71 206 00 00", IMG.classroom],
  ["Registan Ta'lim", ["Matematika", "SAT"], "Samarqand", "Registon", 4.5, 3100, 19, 82, 500000, false, false, true, "Matematika, SAT, Fizika", "+998 66 200 00 00", IMG.writing],
  ["Target Education", ["IELTS", "SAT"], "Toshkent", "Olmazor", 4.6, 4700, 24, 86, 750000, true, false, true, "IELTS, SAT, Abituriyentlar uchun kurslar", "+998 71 207 00 00", IMG.handsUp],
  ["Alpha Education", ["Matematika", "IT"], "Andijon", "Markaz", 4.4, 2600, 15, 80, 450000, false, false, true, "Matematika, Fizika, IT asoslari", "+998 74 200 00 00", IMG.campus],
  ["Team Education", ["Ingliz tili", "IELTS"], "Namangan", "Markaz", 4.5, 3300, 20, 83, 500000, true, false, true, "Ingliz tili, IELTS, Nemis tili", "+998 69 200 00 00", IMG.books],
  ["Smart Education", ["IT", "Dizayn"], "Toshkent", "Uchtepa", 4.6, 3900, 21, 84, 800000, true, false, true, "Grafik dizayn, UI/UX, IT asoslari", "+998 71 208 00 00", IMG.design],
  ["Royal Education", ["SAT", "Matematika"], "Buxoro", "Markaz", 4.3, 2100, 13, 78, 480000, false, false, true, "SAT, Matematika, Kimyo", "+998 65 200 00 00", IMG.writing],
  ["IELTS House", ["IELTS"], "Toshkent", "Yakkasaroy", 4.8, 6100, 30, 92, 650000, true, true, true, "Faqat IELTS — Intensiv va standart guruhlar", "+998 71 209 00 00", IMG.classroom],
  ["Learning Center LC", ["Ingliz tili", "Matematika"], "Farg'ona", "Markaz", 4.4, 2800, 16, 81, 470000, false, false, true, "Ingliz tili, Matematika, Rus tili", "+998 73 200 00 00", IMG.books],
  ["Success Academy", ["IT", "Frontend", "Backend"], "Toshkent", "Bektemir", 4.7, 4400, 23, 89, 920000, true, false, true, "Frontend, Backend, IT karyerasi", "+998 71 210 00 00", IMG.team],
  ["Cambridge LC Samarqand", ["IELTS", "Ingliz tili"], "Samarqand", "Registon", 4.6, 3600, 18, 85, 600000, true, false, true, "IELTS, Umumiy ingliz tili", "+998 66 201 00 00", IMG.classroom],
  ["Future Skills", ["IT", "Dizayn", "Robototexnika"], "Toshkent", "Chilonzor", 4.5, 3200, 17, 82, 780000, false, false, false, "Dizayn, Robototexnika, IT asoslari", "+998 71 211 00 00", IMG.design],
  ["Edu Action", ["Matematika", "SAT"], "Andijon", "Bog'ishamol", 4.3, 1900, 12, 77, 430000, false, false, false, "Matematika, SAT, Fizika", "+998 74 201 00 00", IMG.writing],
  ["Everest Education", ["IELTS", "SAT", "Ingliz tili"], "Toshkent", "Mirzo Ulug'bek", 4.9, 11500, 55, 95, 950000, true, true, true, "IELTS, SAT, Kembridj dasturlari", "+998 71 212 00 00", IMG.campus],
  ["Golden Skills", ["IT", "Backend"], "Buxoro", "Markaz", 4.4, 2200, 14, 79, 520000, false, false, false, "Backend, IT asoslari", "+998 65 201 00 00", IMG.screen],
  ["Bilim Bulog'i", ["Matematika", "Ingliz tili"], "Namangan", "Uychi", 4.2, 1700, 10, 75, 400000, false, false, false, "Matematika, Ingliz tili, Bolalar guruhlari", "+998 69 201 00 00", IMG.handsUp],
  ["NextGen IT", ["IT", "Frontend", "Dizayn"], "Toshkent", "Yashnobod", 4.6, 3700, 19, 86, 870000, true, false, true, "Frontend, UI/UX Dizayn", "+998 71 213 00 00", IMG.code],
  ["Zamin Ta'lim", ["SAT", "Matematika", "Ingliz tili"], "Farg'ona", "Marg'ilon", 4.3, 2000, 12, 78, 460000, false, false, false, "SAT, Matematika, Ingliz tili", "+998 73 201 00 00", IMG.writing],
];

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const TEACHERS = [
  "Aziz Ochilov", "Malika Yusupova", "Bobur Karimov", "Nilufar Xolmatova",
  "Shahzod Tursunov", "Gulnoza Ergasheva", "Javlon Mirzayev", "Dilshod Norqobilov",
  "Sabina Anvarova", "Farrux Islomov",
];

const LEVELS = ["Boshlang'ich", "O'rta", "Yuqori"];

const DURATION_BY_CATEGORY: Record<string, string> = {
  IT: "6 oy",
  Frontend: "5 oy",
  Backend: "6 oy",
  IELTS: "3 oy",
  SAT: "5 oy",
  "Ingliz tili": "4 oy",
  Matematika: "5 oy",
  Dizayn: "4 oy",
  Robototexnika: "8 oy",
};

function buildCourses(courseNames: string[], centerCategories: string[], basePrice: number, centerId: number): Course[] {
  const priceSteps = [-100000, -50000, 0, 80000, 150000, 200000];
  return courseNames.map((courseName, i) => {
    const category = centerCategories[i % centerCategories.length];
    const duration = DURATION_BY_CATEGORY[category] || "5 oy";
    const monthlyPrice = Math.max(300000, basePrice + priceSteps[i % priceSteps.length]);
    const teacher = TEACHERS[(centerId + i) % TEACHERS.length];
    const level = LEVELS[i % LEVELS.length];
    return {
      id: `${centerId}-${i + 1}`,
      courseName,
      category,
      duration,
      monthlyPrice,
      teacher,
      level,
      description: `"${courseName}" kursi ${duration} davom etadi, ${level.toLowerCase()} daraja uchun mo'ljallangan. Dars beruvchi: ${teacher}. Guruh va individual formatda o'qitiladi, kurs oxirida sertifikat beriladi.`,
    };
  });
}

export const CENTERS: Center[] = raw.map((r, i) => {
  const [
    name, categories, city, district, rating, studentsCount, teachersCount,
    certificateRate, monthlyPrice, demoAvailable, isPopular, isVerified,
    courseStr, phone, image,
  ] = r;
  const id = i + 1;
  return {
    id,
    slug: slugify(name),
    name,
    initials: name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase(),
    categories,
    city,
    district,
    rating,
    studentsCount,
    teachersCount,
    certificateRate,
    monthlyPrice,
    demoAvailable,
    isPopular,
    isVerified,
    courses: buildCourses(courseStr.split(", "), categories, monthlyPrice, id),
    phone,
    telegram: "@" + name.toLowerCase().replace(/[^a-z0-9]/g, ""),
    description: `${name} — ${categories.join(", ")} yo'nalishlarida faoliyat yurituvchi xususiy o'quv markazi. ${studentsCount.toLocaleString()}+ o'quvchi va ${teachersCount} o'qituvchi bilan ${city} shahrida ta'lim beradi.`,
    image,
  };
});

export const REVIEWS = [
  { name: "Dilnoza Karimova", text: "O'qituvchilar juda tushuntirib beradi, dars jadvali qulay." },
  { name: "Jasur Ne'matov", text: "Narxi biroz baland, lekin sifat shunga yarasha." },
  { name: "Madina Yusupova", text: "Demo darsdan keyin darrov qaror qildim, hozir 3-oyim." },
  { name: "Sardor Aliyev", text: "Sertifikat olish uchun yaxshi tayyorlaydi." },
  { name: "Kamola Rashidova", text: "Guruhlar kichik, individual yondashuv bor." },
];

/**
 * MockAPI bilan ishlash.
 *
 * Agar .env.local faylida MOCKAPI_BASE_URL sozlangan bo'lsa (masalan
 * https://xxxxxx.mockapi.io/api/v1), ma'lumotlar avtomatik o'sha yerdan
 * olinadi. Sozlanmagan bo'lsa, shu faylda saqlangan CENTERS massivi
 * ishlatiladi — demo rejimida sayt hech qanday tashqi ulanishsiz ishlayveradi.
 *
 * MockAPI'da "learningCenters" resursini yaratganda schema shu Center
 * turiga mos bo'lishi kerak, jumladan "courses" — obyektlar massivi bo'lgan
 * ichki (nested) maydon sifatida qo'shiladi (MockAPI buni qo'llab-quvvatlaydi).
 * To'liq qadamlar README.md faylida yozilgan.
 */
export async function getCenters(): Promise<Center[]> {
  const base = process.env.MOCKAPI_BASE_URL;
  if (!base) return CENTERS;

  try {
    const res = await fetch(`${base}/learningCenters`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`MockAPI xatosi: ${res.status}`);
    const data = (await res.json()) as Center[];
    if (!Array.isArray(data) || data.length === 0) return CENTERS;
    return data;
  } catch {
    // MockAPI'ga ulanib bo'lmasa, sayt buzilmasin — ichki demo ma'lumotlarga qaytadi
    return CENTERS;
  }
}

export async function getCenterBySlug(slug: string): Promise<Center | undefined> {
  const centers = await getCenters();
  return centers.find((c) => c.slug === slug);
}
