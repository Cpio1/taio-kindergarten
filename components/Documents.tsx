"use client";

import { ExternalLink } from "lucide-react";
import { DOCUMENTS_URL } from "@/lib/site-config";
import { Leaf, Sparkle, Star } from "./Decorations";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";

/** Жүрекшесі бар қағаздар салынған папка */
function Folder({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 130" aria-hidden focusable={false} className={className}>
      <path fill="#7CC9E6" d="M14 34c0-8 5-13 13-13h30c5 0 8 2 11 6l5 7h60c8 0 13 5 13 13v58H14Z" />
      <path fill="#FFF" d="M36 14c0-4 3-7 7-6l68 6c4 0 7 4 6 8l-6 70-78-6Z" />
      <path stroke="#BDE8F6" strokeWidth="5" strokeLinecap="round" d="m52 28 48 4M51 41l48 4" />
      <path fill="#CDEDD8" d="M7 59c-1-6 3-11 10-11h126c7 0 11 5 10 11l-8 51c-1 8-6 12-14 12H29c-8 0-13-4-14-12Z" />
      <path fill="#FFF" d="M80 104c-13-8-20-15-20-23 0-11 14-15 20-5 6-10 20-6 20 5 0 8-7 15-20 23Z" />
    </svg>
  );
}

export default function Documents() {
  const { t } = useLang();
  const hasLink = DOCUMENTS_URL.trim().length > 0;

  return (
    <section id="documents" aria-labelledby="documents-title" className="section-pad relative isolate overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="relative isolate flex flex-col items-center gap-4 px-6 py-9 text-center sm:flex-row sm:gap-10 sm:px-16 sm:py-12 sm:text-left">
          {/* Жұмсақ асимметриялы фон */}
          <span
            aria-hidden
            className="absolute inset-0 -z-10 rounded-[3rem_4.5rem_3.5rem_5rem] bg-mint-soft sm:rounded-[42%_58%_46%_54%/62%_48%_52%_38%]"
          />
          <Leaf className="absolute top-5 right-6 w-7 sm:top-6 sm:right-[22%] sm:w-8" />
          <Star className="animate-float absolute bottom-6 left-6 w-6 sm:bottom-2 sm:left-[20%]" />
          <Sparkle className="absolute right-[12%] bottom-8 hidden w-5 sm:block" />
          <Folder className="w-32 shrink-0 sm:w-40" />
          <div>
            <h2 id="documents-title" className="section-title mt-0!">
              {t.docs.title}
            </h2>
            <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-ink-soft sm:text-base">
              {hasLink ? t.docs.text : t.docs.soon}
            </p>
            {hasLink && (
              <a href={DOCUMENTS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
                {t.docs.open}
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
