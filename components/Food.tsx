"use client";

import Image from "next/image";
import { Apple, Cookie, MessageCircle, Milk, Soup } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Leaf, Sparkle } from "./Decorations";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ShapeBadge, ShapeFrame, type BadgeShape, type FrameShape } from "./Shapes";

/** Тәрелкенің айналасындағы төрт белгіше — күніне төрт мезгіл */
const meals: { Icon: typeof Apple; shape: BadgeShape; className: string }[] = [
  { Icon: Milk, shape: "drop", className: "top-0 left-2 fill-sky text-sky-darker" },
  { Icon: Soup, shape: "cloud", className: "top-1 right-0 fill-white text-mint-deep" },
  { Icon: Apple, shape: "flower", className: "bottom-1 left-0 fill-mint text-mint-deep" },
  { Icon: Cookie, shape: "pebble", className: "right-2 bottom-0 fill-butter text-ink" },
];

const photoShapes: FrameShape[] = ["leaf", "arch", "blob", "leafAlt"];

function Plate() {
  return (
    <div aria-hidden className="relative h-52 w-64 shrink-0 sm:h-60 sm:w-72">
      <svg viewBox="0 0 280 220" className="absolute inset-0 h-full w-full">
        <ellipse cx="140" cy="118" rx="84" ry="84" fill="#263548" opacity=".07" />
        <circle cx="140" cy="110" r="82" fill="#FFF" />
        <circle cx="140" cy="110" r="70" fill="none" stroke="#FFE6AE" strokeWidth="4" strokeDasharray="1 11" strokeLinecap="round" />
        <circle cx="140" cy="110" r="55" fill="#FFF5DC" />
        <text x="140" y="133" textAnchor="middle" fontSize="68" fontWeight="800" fill="#B7791F" className="font-display">
          4
        </text>
      </svg>
      {meals.map(({ Icon, shape, className }) => (
        <ShapeBadge key={shape} shape={shape} className={`absolute! h-14 w-14 sm:h-16 sm:w-16 ${className}`}>
          <Icon className="h-6 w-6" />
        </ShapeBadge>
      ))}
    </div>
  );
}

export default function Food({ images }: { images: string[] }) {
  const { t } = useLang();
  const photos = images.slice(0, 4);

  return (
    <section id="food" aria-labelledby="food-title" className="section-pad relative isolate overflow-hidden">
      <Sparkle className="animate-twinkle absolute top-14 right-[5%] -z-10 hidden w-6 lg:block" color="#FFD27A" />
      <Leaf className="animate-float-slow absolute bottom-16 left-[4%] -z-10 hidden w-9 xl:block" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`grid items-center gap-10 ${photos.length ? "lg:grid-cols-[1fr_1.1fr] lg:gap-14" : ""}`}>
          <Reveal
            className={`relative rounded-[3.5rem_2rem_4rem_2.5rem] bg-butter-soft px-5 py-7 sm:rounded-[7rem_4rem_8rem_5rem] sm:px-12 sm:py-9 ${
              photos.length ? "" : "mx-auto w-full max-w-4xl"
            }`}
          >
            <Leaf className="absolute -top-3 right-10 w-9 sm:right-20 sm:w-11" />
            <div className={`flex flex-col items-center gap-5 ${photos.length ? "" : "md:flex-row md:gap-12"}`}>
              <Plate />
              <div className={photos.length ? "" : "text-center md:text-left"}>
                <span className="kicker bg-white!">{t.food.kicker}</span>
                <h2 id="food-title" className="section-title">
                  {t.food.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">{t.food.text}</p>
                <p className="mt-2 text-[0.95rem] text-ink-soft">{t.food.note}</p>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp mt-5"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {t.food.ask}
                </a>
              </div>
            </div>
          </Reveal>

          {photos.length > 0 && (
            <ul className={`grid gap-3 sm:gap-4 ${photos.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
              {photos.map((src, i) => (
                <Reveal
                  as="li"
                  key={src}
                  from="scale"
                  delay={i * 0.07}
                  className={`${
                    photos.length === 3 && i === 0 ? "col-span-2 aspect-[2/1]" : photos.length === 1 ? "aspect-[4/3]" : "aspect-square"
                  }`}
                >
                  <ShapeFrame shape={photoShapes[i]} className="h-full w-full">
                    <Image
                      src={src}
                      alt={t.food.imageAlt(i + 1)}
                      fill
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="object-cover"
                    />
                  </ShapeFrame>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
