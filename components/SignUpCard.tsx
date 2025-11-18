"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function SignUpCard() {
  const language = useSelector((state: RootState) => state.ui.language);

  const t = {
    title: language === "bn" ? "একাউন্ট তৈরি করুন" : "Create Your Account",
    name: language === "bn" ? "নাম" : "Name",
    email: language === "bn" ? "ইমেইল" : "Email",
    password: language === "bn" ? "পাসওয়ার্ড" : "Password",
    confirmPassword:
      language === "bn" ? "পাসওয়ার্ড নিশ্চিত করুন" : "Confirm Password",
    signup: language === "bn" ? "সাইন আপ" : "Sign Up",
    google: language === "bn" ? "গুগল দিয়ে সাইন আপ" : "Sign up with Google",
    github: language === "bn" ? "গিথাব দিয়ে সাইন আপ" : "Sign up with GitHub",
    already:
      language === "bn" ? "আগেই একটি একাউন্ট আছে?" : "Already have an account?",
    login: language === "bn" ? "লগইন করুন" : "Login",
  } as const;

  return (
    <div className="relative w-full max-w-md">
      <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-orange-200/60 blur-3xl" />
      <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-sky-200/60 blur-3xl" />

      <div className="relative rounded-3xl bg-white/90 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur-md">
        <h1 className="mb-2 text-2xl font-semibold text-slate-900 text-center">
          {t.title}
        </h1>
        <p className="mb-8 text-sm text-slate-500 text-center">
          {language === "bn"
            ? "কয়েকটি সহজ ধাপে আপনার ভ্রমণ একাউন্ট তৈরি করুন।"
            : "Create your travel account in just a few simple steps."}
        </p>

        <form className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              {t.name}
            </label>
            <input
              type="text"
              className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              {t.email}
            </label>
            <input
              type="email"
              className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              {t.password}
            </label>
            <input
              type="password"
              className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              {t.confirmPassword}
            </label>
            <input
              type="password"
              className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <button
            type="submit"
            className="j-btn-primary w-full rounded-2xl mt-2"
          >
            {t.signup}
          </button>
        </form>

        <div className="mt-6 flex items-center gap-3 text-[11px] text-slate-400">
          <div className="h-px flex-1 bg-slate-200" />
          <span>{language === "bn" ? "অথবা" : "or"}</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <button className="j-btn-outline rounded-2xl w-full text-xs">
            {t.google}
          </button>
          <button className="j-btn-outline rounded-2xl w-full text-xs">
            {t.github}
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          {t.already}{" "}
          <Link
            href="/login"
            className="font-semibold text-orange-500 hover:text-orange-600"
          >
            {t.login}
          </Link>
        </div>
      </div>
    </div>
  );
}
