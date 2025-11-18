"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function CareersPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 py-24">
      <div className="j-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {language === "bn" ? "ক্যারিয়ার" : "Careers"}
        </h1>
        <p className="text-slate-600 mb-8">
          {language === "bn"
            ? "জাডু-তে আমরা বিশ্বাস করি যে ভ্রমণ মানুষের জীবন বদলে দিতে পারে। আমাদের টিমে যোগ দিন এবং বিশ্বব্যাপী ভ্রমণকারীদের জন্য দারুণ অভিজ্ঞতা তৈরি করুন।"
            : "At Jadoo we believe travel can transform lives. Join our team and help us create delightful experiences for travelers around the world."}
        </p>
        <div className="space-y-4">
          <JobCard
            titleEn="Product Designer"
            titleBn="প্রোডাক্ট ডিজাইনার"
            locationEn="Remote / Dhaka"
            locationBn="রিমোট / ঢাকা"
            language={language}
          />
          <JobCard
            titleEn="Frontend Engineer"
            titleBn="ফ্রন্টএন্ড ইঞ্জিনিয়ার"
            locationEn="Dhaka"
            locationBn="ঢাকা"
            language={language}
          />
        </div>
      </div>
    </main>
  );
}

type Lang = "en" | "bn";

function JobCard({
  titleEn,
  titleBn,
  locationEn,
  locationBn,
  language,
}: {
  titleEn: string;
  titleBn: string;
  locationEn: string;
  locationBn: string;
  language: Lang | string;
}) {
  const isBn = language === "bn";
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm flex items-center justify-between">
      <div>
        <h2 className="font-semibold text-slate-900">
          {isBn ? titleBn : titleEn}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {isBn ? locationBn : locationEn}
        </p>
      </div>
      <button className="rounded-full border border-slate-200 px-4 py-1 text-xs font-medium text-slate-700 hover:border-orange-400 hover:text-orange-500 transition">
        {isBn ? "এপ্লাই করুন" : "Apply"}
      </button>
    </article>
  );
}
