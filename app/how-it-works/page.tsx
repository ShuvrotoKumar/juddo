"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function HowItWorksPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";
  const steps = [
    {
      key: "search",
      titleEn: "Search",
      titleBn: "খুঁজুন",
      descEn: "Find destinations, dates and experiences that match your style.",
      descBn: "আপনার পছন্দ ও স্টাইল অনুযায়ী গন্তব্য ও তারিখ বেছে নিন।",
    },
    {
      key: "customize",
      titleEn: "Customize",
      titleBn: "কাস্টমাইজ",
      descEn: "Adjust flights, stays and activities in a single view.",
      descBn: "ফ্লাইট, হোটেল ও এক্টিভিটি এক স্ক্রিনেই কাস্টমাইজ করুন।",
    },
    {
      key: "travel",
      titleEn: "Travel",
      titleBn: "ভ্রমণ",
      descEn: "Get live support before, during and after your trip.",
      descBn: "ভ্রমণের আগে, ভ্রমণের সময় এবং পরে—সব সময় সাপোর্ট পান।",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-orange-50 py-24">
      <div className="j-container max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {isBn ? "কিভাবে কাজ করে" : "How Jadoo works"}
        </h1>
        <p className="text-slate-600 mb-8">
          {isBn
            ? "তিনটি সহজ ধাপেই আপনার পুরো ভ্রমণ প্ল্যানিং ও বুকিং সম্পন্ন করুন।"
            : "Plan and book your entire trip in just three simple steps."}
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.key}
              className="rounded-2xl bg-white p-5 shadow-sm relative"
            >
              <div className="mb-2 text-xs font-semibold text-orange-500">
                {index + 1 < 10 ? `0${index + 1}` : index + 1}
              </div>
              <h2 className="font-semibold text-slate-900 mb-1">
                {isBn ? step.titleBn : step.titleEn}
              </h2>
              <p className="text-xs text-slate-600">
                {isBn ? step.descBn : step.descEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
