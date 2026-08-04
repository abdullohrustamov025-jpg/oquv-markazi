import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, GraduationCap, MapPin, Phone, Star, Users } from "lucide-react";
import { CENTERS, getCenterBySlug, REVIEWS } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Badge from "@/components/Badge";
import FavoriteToggleButton from "@/components/FavoriteToggleButton";
import CenterAdvice from "@/components/CenterAdvice";
import DemoForm from "@/components/DemoForm";
import CoursesList from "@/components/CoursesList";

export function generateStaticParams() {
  return CENTERS.map((c) => ({ slug: c.slug }));
}

export default async function CenterDetailPage({ params }: { params: { slug: string } }) {
  const center = await getCenterBySlug(params.slug);
  if (!center) notFound();

  const stats: [React.ReactNode, string, string][] = [
    [<Star key="s" className="w-4 h-4 text-amber-500" />, center.rating.toFixed(1), "Reyting"],
    [<Users key="u" className="w-4 h-4 text-indigo-600 dark:text-indigo-300" />, center.studentsCount.toLocaleString(), "O'quvchi"],
    [<GraduationCap key="g" className="w-4 h-4 text-indigo-600 dark:text-indigo-300" />, String(center.teachersCount), "O'qituvchi"],
    [<Award key="a" className="w-4 h-4 text-emerald-600" />, `${center.certificateRate}%`, "Sertifikat"],
  ];

  return (
    <div className="min-h-screen bg-paper dark:bg-[#0B1020]">
      <Navbar />

      <div className="max-w-3xl mx-auto px-5 pt-6">
        <Link
          href="/#markazlar"
          className="inline-flex items-center gap-1.5 text-ink/50 dark:text-white/45 text-sm hover:text-ink dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Barcha markazlar
        </Link>
      </div>

      <main className="max-w-3xl mx-auto px-5 pt-4 pb-20">
        <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden mb-6">
          <Image src={center.image} alt={`${center.name} o'quv markazi`} fill className="object-cover" priority />
          <div className="absolute top-4 right-4">
            <FavoriteToggleButton id={center.id} />
          </div>
        </div>

        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink dark:text-white">{center.name}</h1>
            <div className="flex items-center gap-1 text-ink/50 dark:text-white/45 text-sm mt-1.5">
              <MapPin className="w-4 h-4" /> {center.city}, {center.district}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {center.categories.map((cat) => (
            <Badge key={cat}>{cat}</Badge>
          ))}
          {center.isVerified && <Badge tone="emerald">Tasdiqlangan</Badge>}
          {center.demoAvailable && <Badge tone="amber">Demo dars mavjud</Badge>}
        </div>

        <div className="grid grid-cols-4 gap-2 mb-8">
          {stats.map(([icon, val, label], i) => (
            <div key={i} className="rounded-xl bg-white dark:bg-[#131A2E] border border-black/[0.06] dark:border-white/10 p-3 text-center shadow-card">
              <div className="flex justify-center mb-1">{icon}</div>
              <p className="text-sm font-semibold text-ink dark:text-white">{val}</p>
              <p className="text-[10px] text-ink/40 dark:text-white/35">{label}</p>
            </div>
          ))}
        </div>

        <p className="text-ink/65 dark:text-white/60 text-[15px] leading-relaxed mb-8">{center.description}</p>

        <section className="mb-8">
          <h2 className="font-display text-ink dark:text-white font-semibold text-lg mb-1">Kurslar</h2>
          <p className="text-ink/40 dark:text-white/35 text-xs mb-3">
            Har bir yo'nalish ustiga bosib davomiylik, oylik to'lov va o'qituvchi haqida ma'lumot oling.
          </p>
          <CoursesList courses={center.courses} />
        </section>

        <section className="mb-8">
          <CenterAdvice centerName={center.name} />
        </section>

        <section className="mb-8">
          <h2 className="font-display text-ink dark:text-white font-semibold text-lg mb-3">Sharhlar</h2>
          <div className="space-y-2">
            {REVIEWS.map((r, i) => (
              <div key={i} className="rounded-xl bg-white dark:bg-[#131A2E] border border-black/[0.06] dark:border-white/10 p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-ink/80 dark:text-white/75 text-sm font-medium">{r.name}</span>
                  <div className="flex items-center gap-0.5">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span className="text-xs font-semibold text-ink dark:text-white">{4 + (i % 2)}.0</span>
                  </div>
                </div>
                <p className="text-ink/50 dark:text-white/45 text-sm">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-4">
          <DemoForm centerId={center.id} courses={center.courses} />
          <div className="rounded-2xl border border-black/10 dark:border-white/15 p-5 flex flex-col justify-center gap-3">
            <p className="font-display text-ink dark:text-white font-semibold text-sm">
              Oylik narx: {center.monthlyPrice.toLocaleString()} so'm
            </p>
            <a
              href={`tel:${center.phone}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/15 text-ink dark:text-white text-sm font-medium hover:bg-black/[0.06] dark:hover:bg-white/10"
            >
              <Phone className="w-4 h-4" /> {center.phone}
            </a>
            <p className="text-ink/40 dark:text-white/35 text-xs text-center">Telegram: {center.telegram}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
