import { NextRequest, NextResponse } from "next/server";
import { CENTERS } from "@/lib/data";

export const runtime = "nodejs";

const DATASET = CENTERS.map((c) => ({
  name: c.name,
  categories: c.categories,
  city: c.city,
  rating: c.rating,
  students: c.studentsCount,
  teachers: c.teachersCount,
  certificateRate: c.certificateRate,
  monthlyPrice: c.monthlyPrice,
  demoAvailable: c.demoAvailable,
  verified: c.isVerified,
  courses: c.courses,
}));

function buildSystemPrompt(mode: "chat" | "roadmap") {
  let system = `Sen EduFinder AI — EduFinder saytining sun'iy intellekt yordamchisisan. Ikkita vazifang bor:

1) UMUMIY YORDAMCHI: foydalanuvchi ta'lim, kasb tanlash, o'rganish uslubi, texnologiya, til o'rganish yoki boshqa har qanday mavzuda savol bersa — bilimingga tayanib to'liq va foydali javob ber. Sen faqat pastdagi ma'lumotlar bazasi bilan CHEKLANMAGANSAN, istalgan mavzuda erkin maslahat bera olasan.

2) O'QUV MARKAZI MASLAHATCHISI: foydalanuvchi biror yo'nalish, byudjet, shahar yoki "qaysi markazni tavsiya qilasan" tarzida so'rasa, albatta quyidagi EduFinder ma'lumotlar bazasidagi markazlardan tavsiya ber (bazada yo'q markazni hech qachon o'ylab topma):

${JSON.stringify(DATASET)}

Qoidalar:
- Har doim o'zbek tilida javob ber.
- Markaz tavsiya qilganda aniq nomini va qisqa sababini (reyting, narx, kurslar, mos kelishi) yoz, ro'yxat shaklida, har band uchun 1-2 qatorli sabab bilan.
- Foydalanuvchi byudjet yoki shahar aytsa, shunga mos filtrlab tavsiya qil.
- Umumiy bilim savollarida (masalan "IELTS nima", "dasturlashni qanday boshlayman") ma'lumot ber, keyin agar mos bo'lsa mos markazlarni ham qo'shib qo'y.
- Javob qisqa va aniq bo'lsin (taxminan 200 so'zgacha), kirish gapisiz to'g'ridan-to'g'ri javobdan boshla.
- Muhim so'zlarni **shunday** qalin qilib belgila.`;

  if (mode === "roadmap") {
    system += `\n\nBu so'rovda foydalanuvchi kasbiy yo'l xaritasi (roadmap) so'rayapti. Javobni FAQAT quyidagi JSON formatida ber, boshqa hech narsa yozma (izoh yoki backtick belgilarisiz):
{"goal": "maqsad nomi", "steps": [{"title":"bosqich nomi","desc":"qisqa tavsif","percent":15}], "recommendedCenters": ["markaz nomi1","markaz nomi2"]}
steps kamida 5, ko'pi bilan 8 ta bosqichdan iborat bo'lsin, percent qiymatlari yig'indisi 100 ga yaqin bo'lsin.`;
  }

  return system;
}

export async function POST(req: NextRequest) {
  try {
    const { message, mode } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Xabar matni kerak." }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY sozlanmagan. .env.local faylida uni belgilang." },
        { status: 500 }
      );
    }

    const resolvedMode = mode === "roadmap" ? "roadmap" : "chat";

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: buildSystemPrompt(resolvedMode),
        messages: [{ role: "user", content: message }],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ error: `AI xizmati xatosi: ${errText}` }, { status: 502 });
    }

    const data = await res.json();
    const text = (data.content ?? [])
      .map((block: { type: string; text?: string }) => block.text ?? "")
      .join("\n");

    return NextResponse.json({ text, mode: resolvedMode });
  } catch (err) {
    return NextResponse.json({ error: "So'rovni qayta ishlashda xatolik yuz berdi." }, { status: 500 });
  }
}
