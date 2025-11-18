"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function BlogPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50 py-24">
      <div className="j-container max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {isBn ? "ভ্রমণ ব্লগ" : "Travel blog"}
        </h1>
        <p className="text-slate-600 mb-8">
          {isBn
            ? "গন্তব্য, টিপস এবং অনুপ্রেরণামূলক গল্প নিয়ে আমাদের সর্বশেষ আর্টিকেলগুলো।"
            : "Read our latest stories with destination guides, tips and travel inspiration."}
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              key: "summer",
              titleEn: "Summer escapes",
              titleBn: "গ্রীষ্মের ভ্রমণ",
            },
            {
              key: "budget",
              titleEn: "Budget hacks",
              titleBn: "বাজেট টিপস",
            },
            {
              key: "remote",
              titleEn: "Work from anywhere",
              titleBn: "যেকোনো জায়গা থেকে কাজ",
            },
          ].map((post) => (
            <article
              key={post.key}
              className="rounded-2xl bg-white p-5 shadow-sm hover:-translate-y-1 hover:shadow-md transition"
            >
              <h2 className="font-semibold text-slate-900 mb-2">
                {isBn ? post.titleBn : post.titleEn}
              </h2>
              <p className="text-xs text-slate-500">
                {isBn
                  ? "শীঘ্রই আসছে বিস্তারিত আর্টিকেল।"
                  : "Full article coming soon."}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
