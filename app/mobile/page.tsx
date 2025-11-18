"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function MobilePage() {
  const language = useSelector((state: RootState) => state.ui.language);
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {language === "bn" ? "মোবাইল অ্যাপ" : "Mobile app"}
        </h1>
        <p className="text-slate-600 mb-6">
          {language === "bn"
            ? "যেখানেই থাকুন, জাডু অ্যাপ দিয়ে কয়েক ট্যাপেই ফ্লাইট, হোটেল ও অভিজ্ঞতা বুক করুন।"
            : "Wherever you are, use the Jadoo app to book flights, stays and experiences in just a few taps."}
        </p>
        <div className="grid gap-4 md:grid-cols-2 mt-6">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900 mb-2">
              {language === "bn" ? "রিয়েল টাইম আপডেট" : "Real‑time updates"}
            </h2>
            <p className="text-sm text-slate-600">
              {language === "bn"
                ? "ফ্লাইট স্ট্যাটাস, গেট পরিবর্তন এবং গুরুত্বপূর্ণ নোটিফিকেশন সরাসরি আপনার ফোনে।"
                : "Flight status, gate changes and important alerts sent straight to your phone."}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900 mb-2">
              {language === "bn" ? "স্মার্ট রিমাইন্ডার" : "Smart reminders"}
            </h2>
            <p className="text-sm text-slate-600">
              {language === "bn"
                ? "চেক‑ইন, ভিসা ডকুমেন্ট, ব্যাগ প্যাক—সব কিছুর জন্য স্মার্ট রিমাইন্ডার।"
                : "Get reminders for check‑in, visa documents, packing and more."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
