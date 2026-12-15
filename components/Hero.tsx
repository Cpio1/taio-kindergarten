"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Brand from "./Brand";
import { Balloon, Cloud, Moon, Sparkle, Star, Sun } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Edge, ShapeFrame } from "./Shapes";

export default function Hero({ image, logo }: { image: string | null; logo: string | null }) {
  const { t } = useLang();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-sky-soft to-sky/60 pt-24 pb-14 sm:pt-28 lg:pt-32 lg:pb-20"
    >
      {/* Декор */}
      <Edge variant="hills" side="bottom" />
      <Cloud className="animate-drift absolute top-24 -left-8 -z-10 w-20 opacity-90 sm:w-28 lg:w-36" />
      <Cloud className="animate-drift absolute right-[2%] bottom-16 -z-10 hidden w-28 opacity-90 [animation-delay:-6s] lg:block" />
      <Sparkle className="animate-twinkle absolute bottom-20 left-[4%] -z-10 hidden w-5 [animation-delay:-1.4s] lg:block" />

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <motion.p {...fade(0)} className="kicker bg-white!">
            <Star className="h-3.5 w-3.5" color="#E8A93A" />
            {t.hero.badge}
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            id="hero-title"
            className="mt-4 text-[1.9rem] leading-[1.15] font-bold text-ink sm:text-[2.5rem] lg:text-[2.9rem]"
          >
            <span className="text-sky-deep">{t.hero.titleLead}</span> — {t.hero.title}
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            {...fade(0.24)}
            className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageCircle className="h-4.5 w-4.5" aria-hidden />
              {t.hero.signUp}
            </a>
            <a href="#about" className="btn-ghost">
              {t.hero.aboutBtn}
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </motion.div>

          <motion.ul {...fade(0.32)} className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {t.hero.chips.map((c, i) => (
              <li
                key={c}
                className={`px-4 py-2 text-sm font-bold text-ink ${
                  [
                    "rounded-[1.4rem_0.9rem_1.4rem_0.5rem] bg-white",
                    "rounded-[0.6rem_1.4rem_1rem_1.4rem] bg-mint",
                    "rounded-[1.4rem_0.6rem_1.3rem_1.1rem] bg-butter",
                  ][i % 3]
                }`}
              >
                {c}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* Бұлт пішінді фотоның артындағы органикалық дақтар */}
          <span aria-hidden className="absolute -bottom-3 -left-3 -z-10 h-[62%] w-[58%] rounded-[58%_42%_38%_62%/52%_60%_40%_48%] bg-butter sm:-bottom-5 sm:-left-5" />
          <span aria-hidden className="absolute -right-2 -bottom-2 -z-10 h-[70%] w-[52%] rounded-[44%_56%_62%_38%/60%_44%_56%_40%] bg-mint sm:-right-4 sm:-bottom-4" />
          <ShapeFrame shape="cloud" className="aspect-[4/3] w-full">
            {image ? (
              <Image
                src={image}
                alt={t.hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 448px, 92vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sky via-sky-soft to-mint">
                <Cloud className="absolute top-8 left-6 w-28" />
                <Cloud className="absolute right-6 bottom-10 w-24 opacity-90" />
                <Moon className="absolute top-8 right-10 w-10" />
                <Star className="animate-twinkle absolute bottom-14 left-12 w-7" />
                <Sparkle className="absolute top-1/3 right-1/4 w-5" color="#FFFFFF" />
                <div className="flex flex-col items-center gap-3">
                  <span className="grid h-28 w-28 place-items-center rounded-[2rem] bg-white/80 shadow-soft">
                    <Brand logo={logo} size={84} />
                  </span>
                  <span className="font-display text-3xl font-bold tracking-widest text-ink">TAIO</span>
                </div>
              </div>
            )}
          </ShapeFrame>
          <Sun className="animate-float-slow absolute -top-3 left-1 w-11 sm:w-14" />
          <Balloon className="animate-float absolute -top-5 right-0 w-6 sm:-top-8 sm:w-8" />
        </motion.div>
      </div>
    </section>
  );
}
