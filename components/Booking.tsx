"use client";

import { HiCreditCard, HiMapPin, HiPaperAirplane } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

const steps = [
  {
    key: "choose",
    titleEn: "Choose Destination",
    titleBn: "গন্তব্য বেছে নিন",
    descEn: "Browse and select from hundreds of curated locations.",
    descBn: "শত শত বাছাইকৃত গন্তব্য থেকে আপনার পছন্দ বেছে নিন।",
    icon: HiMapPin,
  },
  {
    key: "pay",
    titleEn: "Make Payment",
    titleBn: "পেমেন্ট সম্পন্ন করুন",
    descEn: "Secure payments with instant confirmations.",
    descBn: "নিরাপদ পেমেন্ট এবং তাৎক্ষণিক কনফারমেশনের সুবিধা।",
    icon: HiCreditCard,
  },
  {
    key: "airport",
    titleEn: "Reach Airport on Selected Date",
    titleBn: "নির্বাচিত তারিখে এয়ারপোর্টে পৌঁছান",
    descEn: "We keep you updated from booking to boarding.",
    descBn: "বুকিং থেকে বোর্ডিং পর্যন্ত সব আপডেট আমরা আপনাকে জানাই।",
    icon: HiPaperAirplane,
  },
];

export default function Booking() {
  const language = useSelector((state: RootState) => state.ui.language);

  return (
    <section className="j-section" id="booking">
      <div className="j-container flex flex-col gap-12 md:flex-row md:items-center">
        {/* Left side text */}
        <div className="flex-1 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            {language === "bn" ? "সহজ ও দ্রুত" : "Easy and Fast"}
          </p>
          <h2 className="max-w-md text-2xl font-semibold text-slate-900 md:text-4xl">
            {language === "bn"
              ? "৩টি ধাপে বুক করুন আপনার পরবর্তী ট্রিপ"
              : "Book your next trip in 3 easy steps"}
          </h2>

          <div className="mt-6 space-y-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.key} className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center text-orange-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                      {language === "bn" ? step.titleBn : step.titleEn}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {language === "bn" ? step.descBn : step.descEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side card */}
        <div className="flex flex-1 justify-center">
          <div className="relative w-full max-w-xs rounded-3xl bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
            <div className="flex gap-3">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-orange-300 to-pink-300" />
              <div>
                <h3 className="mb-1 text-sm font-semibold text-slate-900">
                  {language === "bn" ? "গ্রিস ভ্রমণ" : "Trip to Greece"}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === "bn"
                    ? "১৪-২৯ জুন | রবিন জে."
                    : "14-29 June | by Robbin J."}
                </p>
                <p className="mt-2 text-[11px] text-slate-400">
                  {language === "bn" ? "২৪ জন যাচ্ছেন" : "24 people going"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span>{language === "bn" ? "চলমান" : "Ongoing"}</span>
              <span className="text-orange-500">
                {language === "bn" ? "৪০% সম্পন্ন" : "40% completed"}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-2/3 rounded-full bg-orange-400" />
            </div>

            <div className="absolute -right-10 bottom-8 w-40 rounded-2xl bg-white p-3 text-[11px] shadow-[0_16px_40px_rgba(0,0,0,0.15)]">
              <p className="text-slate-500">
                {language === "bn" ? "রোম ভ্রমণ" : "Trip to Rome"}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                {language === "bn" ? "১৫ দিনের ট্রিপ" : "15 days trip"}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-orange-500">
                  {language === "bn" ? "চলমান" : "Ongoing"}
                </span>
                <span className="font-semibold text-slate-900">
                  {language === "bn" ? "৮ দিন বাকি" : "8 days left"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}