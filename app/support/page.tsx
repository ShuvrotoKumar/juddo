"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function SupportPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {isBn ? "সাপোর্ট" : "Support"}
        </h1>
        <p className="text-slate-600 mb-6">
          {isBn
            ? "আপনার ভ্রমণ সম্পর্কিত যেকোনো সমস্যায় আমাদের সাপোর্ট টিম ২৪/৭ সাহায্যের জন্য প্রস্তুত।"
            : "Our support team is here 24/7 to help with any issues around your trips."}
        </p>
        <div className="space-y-3 text-sm text-slate-600 rounded-2xl bg-white p-5 shadow-sm">
          <p>{isBn ? "লাইভ চ্যাট: শীঘ্রই আসছে" : "Live chat: coming soon"}</p>
          <p>
            {isBn ? "ইমেইল" : "Email"}: support@jadoo.travel
          </p>
        </div>
      </div>
    </main>
  );
}
