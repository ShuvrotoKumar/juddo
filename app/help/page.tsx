"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function HelpPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";
  const faqs = [
    {
      qEn: "Can I change my booking?",
      qBn: "আমি কি বুকিং পরিবর্তন করতে পারি?",
      aEn: "Most bookings can be changed from your trips page, depending on airline and fare rules.",
      aBn: "এয়ারলাইন ও ফেয়ার নিয়মের ওপর ভিত্তি করে বেশিরভাগ বুকিং আপনি আপনার ট্রিপ পেজ থেকেই পরিবর্তন করতে পারেন।",
    },
    {
      qEn: "How do refunds work?",
      qBn: "রিফান্ড কিভাবে কাজ করে?",
      aEn: "If your booking is refundable we will process the refund back to your original payment method.",
      aBn: "যদি আপনার বুকিং রিফান্ডেবল হয়, আমরা মূল পেমেন্ট মেথডেই রিফান্ড পাঠিয়ে দিই।",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {isBn ? "হেল্প / প্রশ্নোত্তর" : "Help / FAQ"}
        </h1>
        <p className="text-slate-600 mb-8">
          {isBn
            ? "সাধারণ কিছু প্রশ্নের উত্তর নিচে দেওয়া হলো। আরও সাহায্যের প্রয়োজন হলে আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।"
            : "Here are answers to some common questions. Contact support if you need more help."}
        </p>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <article key={idx} className="rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-slate-900 mb-1">
                {isBn ? item.qBn : item.qEn}
              </h2>
              <p className="text-sm text-slate-600">
                {isBn ? item.aBn : item.aEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
