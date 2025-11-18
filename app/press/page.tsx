"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function PressPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {isBn ? "প্রেস" : "Press"}
        </h1>
        <p className="text-slate-600 mb-6">
          {isBn
            ? "মিডিয়া ও প্রেস সম্পর্কিত যেকোনো তথ্যের জন্য আমাদের প্রেস টিমের সাথে যোগাযোগ করুন।"
            : "For media and press enquiries, please reach out to our press team."}
        </p>
        <div className="rounded-2xl bg-white p-5 shadow-sm text-sm text-slate-600 space-y-2">
          <p>
            {isBn ? "ইমেইল" : "Email"}: press@jadoo.travel
          </p>
          <p>
            {isBn ? "মিডিয়া কিট" : "Media kit"}: coming soon
          </p>
        </div>
      </div>
    </main>
  );
}
