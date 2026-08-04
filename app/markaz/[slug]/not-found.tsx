import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper dark:bg-[#0B1020] px-5 text-center">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink dark:text-white mb-2">
          Bunday o'quv markazi topilmadi
        </h1>
        <p className="text-ink/50 dark:text-white/45 text-sm mb-6">
          Havola noto'g'ri yoki markaz ma'lumotlar bazasidan olib tashlangan bo'lishi mumkin.
        </p>
        <Link href="/" className="text-indigo-600 dark:text-indigo-300 text-sm font-medium hover:underline">
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
