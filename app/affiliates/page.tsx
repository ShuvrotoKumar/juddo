"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function AffiliatesPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";
  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {isBn ? "অ্যাফিলিয়েট প্রোগ্রাম" : "Affiliate program"}
        </h1>
        <p className="text-slate-600 mb-6">
          {isBn
            ? "আপনার প্ল্যাটফর্মে জাডু প্রচার করে প্রতিটি বুকিং থেকে কমিশন আয় করুন।"
            : "Promote Jadoo on your platform and earn commission on every booking."}
        </p>
        <div className="rounded-2xl bg-white p-5 shadow-sm text-sm text-slate-600 space-y-3">
          <p>
            {isBn
              ? "সহজ সাইন‑আপ, ট্র্যাকিং লিংক এবং বিস্তারিত রিপোর্টিং সিস্টেম।"
              : "Easy sign‑up, tracking links and detailed performance reports."}
          </p>
          <button className="rounded-full bg-slate-900 px-5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition">
            {isBn ? "প্রোগ্রামে যোগ দিন" : "Join the program"}
          </button>
        </div>
      </div>
    </main>
  );
}
