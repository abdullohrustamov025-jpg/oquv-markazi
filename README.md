# EduFinder AI

O'zbekistondagi xususiy o'quv markazlarini qidirish, taqqoslash va sun'iy intellekt yordamida tanlash platformasi. Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Ishga tushirish

```bash
npm install
cp .env.local.example .env.local
# .env.local faylida ANTHROPIC_API_KEY qiymatini kiriting
npm run dev
```

Brauzerda [http://localhost:3000](http://localhost:3000) ni oching.

## Loyiha strukturasi

```
app/
  page.tsx                 Bosh sahifa (qidiruv, filtrlar, grid, AI panel)
  markaz/[slug]/page.tsx   Har bir markaz uchun batafsil sahifa
  api/ai/route.ts          AI Maslahatchi uchun server route (Claude API)
components/                Barcha UI komponentlari
lib/data.ts                Ma'lumotlar (hozircha ichki massiv)
lib/search.ts              Yo'nalish bo'yicha aniq qidiruv mantig'i
lib/useFavorites.ts        LocalStorage asosidagi sevimlilar hook'i
```

## Qidiruv mantig'i

Qidiruv qutisiga aniq yo'nalish nomi kiritilsa (masalan `IT`, `IELTS`, `Ingliz tili`), natijalar **faqat** o'sha yo'nalishdagi markazlar bilan cheklanadi. Boshqa matn kiritilsa, markaz nomi, kurslar va shahar bo'yicha erkin qidiruv ishlaydi. Mantiq `lib/search.ts` faylida.

## MockAPI'ga ulash (to'liq qo'llanma)

Hozircha ma'lumotlar `lib/data.ts` ichidagi `CENTERS` massivida saqlanadi va sayt shu bilan ishlaydi. `getCenters()` funksiyasi allaqachon MockAPI'ni qo'llab-quvvatlaydi — faqat quyidagi qadamlarni bajaring:

### 1-qadam — MockAPI'da loyiha yarating
1. [mockapi.io](https://mockapi.io) saytiga kiring, ro'yxatdan o'ting.
2. **New Project** tugmasini bosing, nomini masalan `edufinder` deb qo'ying.
3. Loyiha yaratilgach, sizga shunga o'xshash asosiy URL beriladi:
   `https://6650abcd1234567890abcde.mockapi.io/api/v1`

### 2-qadam — `learningCenters` resursini yarating
1. Loyiha ichida **New Resource** tugmasini bosing, nomini `learningCenters` deb yozing.
2. Schema (maydonlar) qo'shing — `lib/data.ts` dagi `Center` turiga mos:

   | Maydon | Turi |
   |---|---|
   | name | String |
   | slug | String |
   | initials | String |
   | categories | Array (String) |
   | city | String |
   | district | String |
   | rating | Number |
   | studentsCount | Number |
   | teachersCount | Number |
   | certificateRate | Number |
   | monthlyPrice | Number |
   | demoAvailable | Boolean |
   | isPopular | Boolean |
   | isVerified | Boolean |
   | phone | String |
   | telegram | String |
   | description | String |
   | image | String |
   | courses | Array (Object) — quyidagi maydonlar bilan: `id`, `courseName`, `category`, `duration`, `monthlyPrice`, `teacher`, `level`, `description` |

   MockAPI'ning schema muharriri ichki (nested) obyektlar massivini qo'llab-quvvatlaydi — `courses` maydonini qo'shganda turi sifatida **Array of Objects** ni tanlab, ichiga yuqoridagi kichik maydonlarni qo'shing.

3. MockAPI avtomatik ravishda `lib/data.ts` dagi `CENTERS` massiviga o'xshash 20-30 ta namunaviy yozuv generatsiya qiladi — ularni real markazlaringiz bilan almashtiring, yoki mavjud `CENTERS` massivini JSON qilib eksport qilib, MockAPI'ning **Import** funksiyasidan foydalaning.

### 3-qadam — loyihaga ulang
`.env.local` faylida:

```
MOCKAPI_BASE_URL=https://6650abcd1234567890abcde.mockapi.io/api/v1
```

Serverni qayta ishga tushiring (`npm run dev`). Shundan so'ng sayt avtomatik ravishda MockAPI'dagi ma'lumotlarni ko'rsata boshlaydi — kod tomonida hech narsani o'zgartirish shart emas (`lib/data.ts` ichidagi `getCenters()` buni o'zi hal qiladi). Agar `MOCKAPI_BASE_URL` bo'sh qoldirilsa yoki MockAPI'ga ulanib bo'lmasa, sayt xatosiz ravishda ichki demo ma'lumotlarga qaytadi.

### CRUD amallar
MockAPI paneli o'zi to'liq CRUD (qo'shish, o'chirish, tahrirlash) imkonini beradi — alohida admin panel yozmasdan ham markaz va kurslarni MockAPI veb-interfeysi orqali boshqarishingiz mumkin.

## AI Maslahatchi

`app/api/ai/route.ts` — server-side route, `ANTHROPIC_API_KEY` orqali Claude API'ga so'rov yuboradi va faqat `lib/data.ts` dagi markazlar asosida javob beradi. API kalitingiz hech qachon brauzerga chiqmaydi.

## Build

```bash
npm run build
npm start
```
