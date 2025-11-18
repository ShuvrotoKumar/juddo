"use client";

import { HiCloud, HiCog8Tooth, HiMapPin, HiPaperAirplane } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

const services = [
  {
    key: "weather",
    titleEn: "Calculated Weather",
    titleBn: "হিসেবি আবহাওয়া",
    descriptionEn:
      "Accurate forecasts to plan your perfect day at the destination.",
    descriptionBn:
      "গন্তব্যের প্রতিটি দিনের পরিকল্পনার জন্য নির্ভুল আবহাওয়ার পূর্বাভাস।",
    icon: HiCloud,
  },
  {
    key: "flights",
    titleEn: "Best Flights",
    titleBn: "সেরা ফ্লাইট",
    descriptionEn:
      "Handpicked flight options with great comfort and pricing.",
    descriptionBn:
      "আরামদায়ক ও সাশ্রয়ী মূল্যের জন্য বাছাইকৃত ফ্লাইট অপশন।",
    icon: HiPaperAirplane,
  },
  {
    key: "events",
    titleEn: "Local Events",
    titleBn: "স্থানীয় ইভেন্ট",
    descriptionEn:
      "Discover concerts, festivals and experiences around you.",
    descriptionBn:
      "কনসার্ট, উৎসব ও নানা অভিজ্ঞতা এক ক্লিকেই খুঁজে নিন।",
    icon: HiMapPin,
  },
  {
    key: "custom",
    titleEn: "Customization",
    titleBn: "কাস্টমাইজেশন",
    descriptionEn:
      "Trips tailored exactly to your taste and travel style.",
    descriptionBn:
      "আপনার পছন্দ ও ভ্রমণ স্টাইল অনুযায়ী সম্পূর্ণ কাস্টম ট্রিপ।",
    icon: HiCog8Tooth,
  },
];

export default function Services() {
  const language = useSelector((state: RootState) => state.ui.language);
  return (
    <section id="services" className="j-section">
      <div className="j-container">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            {language === "bn" ? "ক্যাটেগরি" : "Category"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 md:text-4xl">
            {language === "bn" ? "আমরা সেরা ভ্রমণ সেবা দেই" : "We Offer Best Services"}
          </h2>
        </div>

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute -left-5 bottom-4 hidden h-24 w-24 -rotate-12 border-[10px] border-dotted border-orange-200 md:block" />

          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.key}
                className="group relative rounded-3xl bg-white p-6 shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.10)]"
                style={{ animation: `fade-up 0.6s ease-out ${index * 0.08}s both` }}
              >
                <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-orange-50 via-white to-sky-50 opacity-0 transition group-hover:opacity-100" />
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center text-orange-500">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {language === "bn" ? service.titleBn : service.titleEn}
                </h3>
                <p className="text-sm text-slate-500">
                  {language === "bn" ? service.descriptionBn : service.descriptionEn}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
