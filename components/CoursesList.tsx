"use client";

import { useState } from "react";
import { Clock, Wallet, User, BarChart2, ChevronDown } from "lucide-react";
import { Course } from "@/lib/data";

export default function CoursesList({ courses }: { courses: Course[] }) {
  const [openId, setOpenId] = useState<string | null>(courses[0]?.id ?? null);

  return (
    <div className="space-y-2">
      {courses.map((course) => {
        const isOpen = openId === course.id;
        return (
          <div
            key={course.id}
            className="rounded-2xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#131A2E] overflow-hidden shadow-card"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : course.id)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-display text-ink dark:text-white font-medium text-sm truncate">
                  {course.courseName}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700/50 shrink-0">
                  {course.category}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-ink/40 dark:text-white/40 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isOpen && (
              <div className="px-4 pb-4 pt-1 border-t border-black/[0.06] dark:border-white/10">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                  <div className="rounded-xl bg-black/[0.03] dark:bg-white/5 p-2.5 text-center">
                    <Clock className="w-4 h-4 mx-auto mb-1 text-indigo-600 dark:text-indigo-300" />
                    <p className="text-xs font-semibold text-ink dark:text-white">{course.duration}</p>
                    <p className="text-[10px] text-ink/40 dark:text-white/35">Davomiyligi</p>
                  </div>
                  <div className="rounded-xl bg-black/[0.03] dark:bg-white/5 p-2.5 text-center">
                    <Wallet className="w-4 h-4 mx-auto mb-1 text-indigo-600 dark:text-indigo-300" />
                    <p className="text-xs font-semibold text-ink dark:text-white">
                      {course.monthlyPrice.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-ink/40 dark:text-white/35">so'm / oy</p>
                  </div>
                  <div className="rounded-xl bg-black/[0.03] dark:bg-white/5 p-2.5 text-center">
                    <User className="w-4 h-4 mx-auto mb-1 text-indigo-600 dark:text-indigo-300" />
                    <p className="text-xs font-semibold text-ink dark:text-white truncate">{course.teacher}</p>
                    <p className="text-[10px] text-ink/40 dark:text-white/35">O'qituvchi</p>
                  </div>
                  <div className="rounded-xl bg-black/[0.03] dark:bg-white/5 p-2.5 text-center">
                    <BarChart2 className="w-4 h-4 mx-auto mb-1 text-indigo-600 dark:text-indigo-300" />
                    <p className="text-xs font-semibold text-ink dark:text-white">{course.level}</p>
                    <p className="text-[10px] text-ink/40 dark:text-white/35">Daraja</p>
                  </div>
                </div>
                <p className="text-ink/60 dark:text-white/55 text-[13px] leading-relaxed">{course.description}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
