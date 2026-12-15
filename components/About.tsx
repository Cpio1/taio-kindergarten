"use client";

import Image from "next/image";
import { Clock, Languages, Soup, Users, Baby } from "lucide-react";
import type { SiteMedia } from "@/lib/media";
import { Cloud, Flower, Leaf, Sparkle } from "./Decorations";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ShapeBadge, ShapeFrame, type BadgeShape } from "./Shapes";

const icons = [Users, Baby, Languages, Soup, Clock];
const shapes: BadgeShape[] = ["blob", "flower", "cloud", "drop", "sun"];
const tones = [
  "fill-sky text-sky-darker",
  "fill-mint text-mint-deep",
  "fill-butter text-ink",
  "fill-mint text-mint-deep",
  "fill-sky text-sky-darker",
];

export default function About({ video, image }: { video: SiteMedia["video"]; image: SiteMedia["aboutImage"] }) {
  const { t } = useLang();
  const hasMedia = Boolean(video || image);

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative isolate overflow-hidden pt-8! sm:pt-10!">
      <Cloud className="animate-float-slow absolute top-6 right-[2%] -z-10 hidden w-24 lg:block" color="#E6F6FC" />
      <Cloud className="absolute bottom-24 left-[1%] -z-10 hidden w-20 xl:block" color="#E6F6FC" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`grid items-center gap-8 ${hasMedia ? "lg:grid-cols-2 lg:gap-14" : ""}`}>
          <Reveal className={hasMedia ? "text-center lg:text-left" : "mx-auto max-w-3xl text-center"}>
            <span className="kicker">{t.about.kicker}</span>
            <h2 id="about-title" className="section-title">
              {t.about.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">{t.about.p1}</p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">{t.about.p2}</p>
          </Reveal>

          {hasMedia && (
            <Reveal from="scale" className="relative mx-auto w-full max-w-md lg:max-w-[30rem]">
              <span aria-hidden className="absolute -top-4 -right-4 -z-10 h-[72%] w-[64%] rounded-[42%_58%_55%_45%/55%_42%_58%_45%] bg-sky" />
              <span aria-hidden className="absolute -bottom-4 -left-4 -z-10 h-[46%] w-[48%] rounded-[60%_40%_50%_50%/50%_55%_45%_50%] bg-butter" />
              {video ? (
                <video
                  className="aspect-video w-full rounded-[3rem_1.5rem_2.5rem_1.5rem] border-4 border-white bg-sky-soft object-cover shadow-lift"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={t.about.videoLabel}
                >
                  <source src={video.src} type={video.type} />
                </video>
              ) : (
                image && (
                  <ShapeFrame shape="scallop" className="aspect-[4/3] w-full" border="p-2">
                    <Image
                      src={image}
                      alt={t.about.imageAlt}
                      fill
                      sizes="(min-width: 1152px) 540px, (min-width: 1024px) 46vw, (min-width: 640px) 512px, 92vw"
                      className="object-cover"
                    />
                  </ShapeFrame>
                )
              )}
              <Flower className="animate-float absolute -top-4 -left-3 w-10 sm:w-12" color="#9BD9B2" />
              <Leaf className="absolute -right-2 -bottom-3 w-8 sm:w-10" />
              <Sparkle className="animate-twinkle absolute -right-5 top-1/3 hidden w-5 sm:block" />
            </Reveal>
          )}
        </div>

        <ul className="mt-9 grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-5 md:gap-4">
          {t.about.cards.map((c, i) => {
            const Icon = icons[i];
            return (
              <Reveal
                as="li"
                key={i}
                delay={i * 0.06}
                className={`group flex items-center gap-3 md:flex-col md:gap-2 md:text-center ${i % 2 ? "md:translate-y-2" : ""} ${
                  i === 4 ? "col-span-2 justify-self-center md:col-span-1 md:justify-self-auto" : ""
                }`}
              >
                <ShapeBadge
                  shape={shapes[i]}
                  className={`h-14 w-14 transition-transform duration-300 group-hover:rotate-6 md:h-18 md:w-18 ${tones[i]}`}
                >
                  <Icon className="h-6 w-6 md:h-7 md:w-7" aria-hidden />
                </ShapeBadge>
                <div className="min-w-0">
                  <p className="font-display text-[0.98rem] leading-snug font-bold text-ink md:text-[1.05rem]">{c.value}</p>
                  <p className="mt-0.5 text-sm leading-snug text-ink-soft">{c.label}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
