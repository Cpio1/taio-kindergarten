"use client";

import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { siteConfig, TWO_GIS_EMBED_URL, twoGisLink } from "@/lib/site-config";
import { Cloud, InstagramIcon, PaperPlane, Sun } from "./Decorations";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { Edge, ShapeBadge, type BadgeShape } from "./Shapes";

function Row({
  icon,
  label,
  tone,
  shape,
  children,
}: {
  icon: ReactNode;
  label: string;
  tone: string;
  shape: BadgeShape;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <ShapeBadge shape={shape} className={`h-13 w-13 ${tone}`}>
        {icon}
      </ShapeBadge>
      <div className="min-w-0">
        <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">{label}</p>
        <div className="mt-1 text-[0.98rem] leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function Contacts() {
  const { t } = useLang();
  const hasEmbed = TWO_GIS_EMBED_URL.trim().length > 0;

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="section-pad relative isolate overflow-hidden bg-sky-soft pb-16! sm:pb-20!"
    >
      <Edge variant="hills" />
      <Edge variant="wave" side="bottom" className="fill-ink" />
      <Cloud className="animate-drift absolute top-28 left-[4%] -z-10 hidden w-28 md:block" />
      <Sun className="animate-float-slow absolute top-20 right-[7%] -z-10 hidden w-14 md:block" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="kicker bg-white!">{t.contacts.kicker}</span>
          <h2 id="contacts-title" className="section-title">
            {t.contacts.title}
          </h2>
          <p className="mt-2 text-base text-ink-soft">{t.contacts.subtitle}</p>
        </Reveal>

        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <Reveal from="left" className="rounded-[2.5rem_1.5rem_3rem_2rem] bg-white p-5 shadow-soft sm:rounded-[4rem_2rem_4.5rem_2.5rem] sm:p-8">
            <address className="grid gap-4 not-italic">
              <Row icon={<MapPin className="h-5 w-5" aria-hidden />} label={t.contacts.address} shape="drop" tone="fill-sky text-sky-darker">
                {t.contacts.addressText}
              </Row>
              <Row icon={<Phone className="h-5 w-5" aria-hidden />} label={t.contacts.phones} shape="flower" tone="fill-mint text-mint-deep">
                <ul className="grid gap-1">
                  {siteConfig.phones.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} className="font-bold whitespace-nowrap text-ink hover:text-sky-deep">
                        {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </Row>
              <Row icon={<Clock className="h-5 w-5" aria-hidden />} label={t.contacts.hours} shape="sun" tone="fill-butter text-ink">
                {t.contacts.hoursText.split(", ").map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && ", "}
                    <span className="whitespace-nowrap">{part}</span>
                  </Fragment>
                ))}
              </Row>
              <Row icon={<InstagramIcon className="h-5 w-5" aria-hidden />} label={t.contacts.instagram} shape="blob" tone="fill-sky text-sky-darker">
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-ink hover:text-sky-deep"
                >
                  {siteConfig.instagram.handle}
                </a>
              </Row>
            </address>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1">
                <MessageCircle className="h-4 w-4" aria-hidden />
                {t.contacts.whatsapp}
              </a>
              <a href={siteConfig.phones[0].href} className="btn-ghost flex-1">
                <Phone className="h-4 w-4" aria-hidden />
                {siteConfig.phones[0].display}
              </a>
            </div>
          </Reveal>

          <Reveal from="right" className="flex flex-col overflow-hidden rounded-[1.5rem_2.5rem_2rem_3rem] bg-white shadow-soft sm:rounded-[2rem_4.5rem_2.5rem_4rem]">
            {hasEmbed ? (
              <iframe
                src={TWO_GIS_EMBED_URL}
                title={t.contacts.mapTitle}
                loading="lazy"
                className="min-h-80 w-full flex-1 border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="relative flex min-h-56 flex-1 items-center justify-center overflow-hidden bg-mint-soft">
                {/* Декоративті карта фоны — нақты координаттарсыз */}
                <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 400 300">
                  <path d="M-10 210 C 90 170, 160 250, 260 200 S 380 150, 420 170" stroke="#FFFFFF" strokeWidth="18" fill="none" />
                  <path d="M120 -10 C 140 80, 100 160, 150 310" stroke="#FFFFFF" strokeWidth="12" fill="none" />
                  <path d="M280 -10 C 300 90, 330 160, 300 310" stroke="#FFFFFF" strokeWidth="10" fill="none" opacity="0.8" />
                  <circle cx="330" cy="70" r="34" fill="#BDE8F6" opacity="0.8" />
                  <path d="M36 52c14-16 46-14 56 2s-2 38-22 40-48-26-34-42Z" fill="#FFE6AE" opacity="0.9" />
                  <path d="M184 248c16-14 52-12 64 4s-6 32-30 32-50-22-34-36Z" fill="#BDE8F6" opacity="0.7" />
                </svg>
                <PaperPlane className="absolute top-6 left-[12%] w-20" />
                <svg aria-hidden viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-5 w-full fill-white">
                  <path d="M0 12C50 0 90 0 140 12S240 24 290 11S370 2 400 10V24H0Z" />
                </svg>
                <div className="relative flex flex-col items-center">
                  <span className="grid h-16 w-16 animate-[float_5s_ease-in-out_infinite] place-items-center rounded-full bg-sky-deep text-white shadow-lift">
                    <MapPin className="h-8 w-8" aria-hidden />
                  </span>
                  <span className="mt-3 rounded-full bg-white px-4 py-1.5 font-display text-sm font-bold text-ink shadow-soft">
                    TAIO
                  </span>
                </div>
              </div>
            )}
            <div className="flex flex-col items-start gap-3 p-5 sm:flex-row sm:px-8 sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-ink">{t.contacts.map}</h3>
                {!hasEmbed && <p className="mt-1 text-sm text-ink-soft">{t.contacts.mapHint}</p>}
              </div>
              <a href={twoGisLink} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
                {t.contacts.openMap}
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
