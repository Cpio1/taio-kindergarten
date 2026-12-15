"use client";

import { Check, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import { Cloud, Flower, Leaf, Moon, Rainbow, Star, Sun } from "./Decorations";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { Edge, ShapeBadge, type BadgeShape } from "./Shapes";

/** Әр топтың өз көрінісі: аспан, шалғын, түнгі ертегі */
const themes: {
  bg: string;
  soft: string;
  text: string;
  shape: BadgeShape;
  corners: string;
  /** Мобильді нұсқада — оң жақ, десктопта — төменгі жиек */
  ground: string;
  scene: ReactNode;
}[] = [
  {
    bg: "bg-sky",
    soft: "fill-sky-soft",
    text: "text-sky-darker",
    shape: "cloud",
    corners: "rounded-[2.5rem_1.5rem_3rem_1.5rem]",
    ground: "M0 26C60 4 120 4 180 22S320 42 400 14V48H0Z",
    scene: (
      <>
        <Rainbow className="absolute top-4 left-4 w-14 sm:w-16 md:top-5 md:left-6 md:w-20" />
        <Cloud className="animate-drift absolute right-6 bottom-9 hidden w-14 md:block" />
      </>
    ),
  },
  {
    bg: "bg-mint",
    soft: "fill-mint-soft",
    text: "text-mint-deep",
    shape: "flower",
    corners: "rounded-[1.5rem_3rem_1.5rem_2.5rem]",
    ground: "M0 20C30 4 60 4 90 20C120 4 150 4 180 20C210 4 240 4 270 20C300 4 330 4 360 20C375 10 390 8 400 12V48H0Z",
    scene: (
      <>
        <Flower className="absolute top-4 left-5 w-8 md:top-6 md:left-8 md:w-11" />
        <Leaf className="absolute top-5 right-4 w-6 md:top-8 md:right-10 md:w-8" color="#FFFFFF" />
        <Sun className="animate-twinkle absolute bottom-9 left-[24%] hidden w-7 md:block" />
      </>
    ),
  },
  {
    bg: "bg-butter",
    soft: "fill-butter-soft",
    text: "text-ink",
    shape: "sun",
    corners: "rounded-[3rem_1.5rem_2.5rem_1.5rem]",
    ground: "M0 10C70 44 150 40 220 22S350 2 400 26V48H0Z",
    scene: (
      <>
        <Moon className="absolute top-4 left-5 w-8 md:top-5 md:left-8 md:w-10" color="#FFFFFF" />
        <Star className="animate-twinkle absolute top-6 right-5 w-5 md:right-10 md:w-7" color="#FFFFFF" />
        <Star className="absolute right-[26%] bottom-9 hidden w-4 md:block" color="#FFFFFF" />
      </>
    ),
  },
];

export default function Groups() {
  const { t } = useLang();

  return (
    <section id="groups" aria-labelledby="groups-title" className="section-pad relative isolate overflow-hidden bg-mint-soft">
      <Edge variant="hills" />
      <Edge variant="clouds" side="bottom" />
      <Leaf className="animate-float-slow absolute top-28 left-[4%] -z-10 hidden w-10 lg:block" />
      <Flower className="absolute top-24 right-[5%] -z-10 hidden w-12 lg:block" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="kicker bg-white!">{t.groups.kicker}</span>
          <h2 id="groups-title" className="section-title">
            {t.groups.title}
          </h2>
          <p className="mt-2 text-base text-ink-soft">{t.groups.subtitle}</p>
        </Reveal>

        <ul className="mt-7 grid gap-4 md:grid-cols-3 md:gap-5">
          {t.groups.names.map((name, i) => {
            const th = themes[i];
            return (
              <Reveal as="li" key={name} delay={i * 0.08} className={i === 1 ? "md:translate-y-3" : ""}>
                <article
                  className={`group flex h-full overflow-hidden bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift md:flex-col ${th.corners}`}
                >
                  <div className={`relative flex w-32 shrink-0 items-center justify-center md:h-36 md:w-full ${th.bg}`}>
                    {th.scene}
                    <svg
                      viewBox="0 0 400 48"
                      preserveAspectRatio="none"
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px hidden h-8 w-full fill-white md:block"
                    >
                      <path d={th.ground} />
                    </svg>
                    <ShapeBadge
                      shape={th.shape}
                      className="mt-8 h-16 w-16 fill-white text-ink transition-transform duration-300 group-hover:rotate-6 md:mt-0 md:h-20 md:w-20"
                    >
                      <span className="font-display text-2xl font-extrabold">{i + 1}</span>
                    </ShapeBadge>
                  </div>
                  <div className="flex-1 p-4 sm:p-5 md:px-6 md:pt-3 md:pb-6">
                    <h3 className="text-lg font-bold text-ink md:text-xl">{name}</h3>
                    <ul className="mt-2.5 grid gap-2">
                      {t.groups.common.map((c) => (
                        <li key={c} className="flex items-center gap-2.5 text-[0.95rem] leading-snug text-ink-soft">
                          <ShapeBadge shape={th.shape} className={`h-7 w-7 ${th.soft} ${th.text}`}>
                            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                          </ShapeBadge>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 text-center sm:flex-row sm:text-left md:mt-10">
          <p className="flex-1 text-[0.95rem] text-ink-soft">{t.groups.note}</p>
          <a href={siteConfig.phones[0].href} className="btn-primary shrink-0">
            <Phone className="h-4 w-4" aria-hidden />
            {siteConfig.phones[0].display}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
