"use client";

import { HiOutlinePhoneArrowUpRight } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function SupportCallPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 py-24">
      <div className="j-container max-w-3xl space-y-8">
        {/* Call bar */}
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
            <HiOutlinePhoneArrowUpRight className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              {isBn ? "কল সাপোর্ট" : "Call support"}
            </h1>
            <p className="text-xs text-slate-500">
              {isBn
                ? "জরুরি সাহায্য বা বুকিং সম্পর্কিত যেকোনো প্রশ্নের জন্য আমাদেরকে কল করুন।"
                : "Call us for urgent help or any questions about your bookings."}
            </p>
          </div>
        </div>

        {/* Call options */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm text-sm text-slate-600">
            <p className="font-semibold text-slate-900 mb-2">
              {isBn ? "আন্তর্জাতিক সাপোর্ট" : "International support"}
            </p>
            <p>+1 800 000 000</p>
            <p className="mt-1 text-xs text-slate-400">
              {isBn ? "২৪/৭ খোলা" : "Open 24/7"}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm text-sm text-slate-600">
            <p className="font-semibold text-slate-900 mb-2">
              {isBn ? "বাংলাদেশ সাপোর্ট" : "Bangladesh support"}
            </p>
            <p>+880 1234 567 890</p>
            <p className="mt-1 text-xs text-slate-400">
              {isBn ? "শনিবার- বৃহস্পতিবার, সকাল ৯টা - রাত ১১টা" : "Sat–Thu, 9am – 11pm"}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
