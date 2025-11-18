"use client";

import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function SupportHelpPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl space-y-6">
        {/* Question bar */}
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
            <HiOutlineQuestionMarkCircle className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              {isBn ? "প্রশ্ন ও হেল্প" : "Questions & help"}
            </h1>
            <p className="text-xs text-slate-500">
              {isBn
                ? "বুকিং, পেমেন্ট বা ভ্রমণ নিয়ে যেকোনো প্রশ্নের উত্তর এখানে পাবেন।"
                : "Find answers to common questions about bookings, payments and trips."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
