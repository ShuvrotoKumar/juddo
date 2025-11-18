"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

const destinations = [
  {
    key: "rome",
    nameEn: "Rome",
    nameBn: "রোম",
    countryEn: "Italy",
    countryBn: "ইতালি",
    priceEn: "$5,42k",
    priceBn: "$৫.৪২কে",
    durationEn: "10 Days Trip",
    durationBn: "১০ দিনের ট্রিপ",
    color: "from-[#FFFBF0] to-[#FFE3E3]",
  },
  {
    key: "london",
    nameEn: "London",
    nameBn: "লন্ডন",
    countryEn: "UK",
    countryBn: "যুক্তরাজ্য",
    priceEn: "$4,2k",
    priceBn: "$৪.২কে",
    durationEn: "12 Days Trip",
    durationBn: "১২ দিনের ট্রিপ",
    color: "from-[#F0F4FF] to-[#E5F2FF]",
  },
  {
    key: "europe",
    nameEn: "Full Europe",
    nameBn: "পুরো ইউরোপ",
    countryEn: "Tour",
    countryBn: "ট্যুর",
    priceEn: "$15k",
    priceBn: "$১৫কে",
    durationEn: "28 Days Trip",
    durationBn: "২৮ দিনের ট্রিপ",
    color: "from-[#F0FFFB] to-[#D9FFF0]",
  },
];

export default function TopDestinations() {
  const language = useSelector((state: RootState) => state.ui.language);

  return (
    <section className="j-section bg-slate-50" id="destinations">
      <div className="j-container">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            {language === "bn" ? "টপ সেলিং" : "Top Selling"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 md:text-4xl">
            {language === "bn" ? "শীর্ষ গন্তব্য" : "Top Destinations"}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {destinations.map((item, index) => (
            <article
              key={item.key}
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${item.color} shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]`}
              style={{ animation: `fade-up 0.6s ease-out ${index * 0.1}s both` }}
            >
              <div className="relative h-56 w-full overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#fed7aa,transparent_60%),radial-gradient(circle_at_80%_80%,#bfdbfe,transparent_60%)] opacity-80 group-hover:opacity-100 transition" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-3 text-xs shadow-md">
                  <div className="flex items-center justify-between font-medium text-slate-900">
                    <span>
                      {language === "bn"
                        ? `${item.nameBn}, ${item.countryBn}`
                        : `${item.nameEn}, ${item.countryEn}`}
                    </span>
                    <span>
                      {language === "bn" ? item.priceBn : item.priceEn}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      {language === "bn" ? item.durationBn : item.durationEn}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-semibold text-orange-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                      {language === "bn" ? "এখনই বুক করুন" : "Book Now"}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}