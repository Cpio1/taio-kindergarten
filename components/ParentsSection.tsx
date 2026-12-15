"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  Apple,
  Backpack,
  CalendarHeart,
  ChevronDown,
  Clock,
  Gem,
  Hand,
  HeartHandshake,
  House,
  MessageCircleHeart,
  Moon as MoonIcon,
  Pill,
  Puzzle,
  Scissors,
  Shirt,
  Smartphone,
  Smile,
  Sparkles,
  Sprout,
  Sunrise,
  Thermometer,
  TriangleAlert,
  Turtle,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Balloon, Flower, Leaf, PaperPlane, Star } from "./Decorations";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { Edge, ShapeBadge, type BadgeShape } from "./Shapes";
import TabList from "./Tabs";

type Figure = { Icon: LucideIcon; shape: BadgeShape; tone: string };

const sky = "fill-sky text-sky-darker";
const mint = "fill-mint text-mint-deep";
const butter = "fill-butter text-ink";

const TOPICS: Figure[] = [
  { Icon: HeartHandshake, shape: "cloud", tone: sky },
  { Icon: House, shape: "drop", tone: mint },
  { Icon: CalendarHeart, shape: "sun", tone: butter },
];

const STAGES: (Figure & { panel: string })[] = [
  { Icon: Sparkles, shape: "sun", tone: butter, panel: "bg-butter-soft" },
  { Icon: Sprout, shape: "drop", tone: mint, panel: "bg-mint-soft" },
  { Icon: Turtle, shape: "cloud", tone: sky, panel: "bg-sky-soft" },
];

const ADVICE: Figure[] = [
  { Icon: Backpack, shape: "blob", tone: sky },
  { Icon: Sunrise, shape: "sun", tone: butter },
  { Icon: Hand, shape: "drop", tone: mint },
  { Icon: Smile, shape: "flower", tone: butter },
  { Icon: TriangleAlert, shape: "pebble", tone: sky },
  { Icon: Clock, shape: "cloud", tone: mint },
];

const HOME: Figure[] = [
  { Icon: Gem, shape: "flower", tone: sky },
  { Icon: Puzzle, shape: "blob", tone: butter },
  { Icon: Scissors, shape: "drop", tone: mint },
  { Icon: Pill, shape: "cloud", tone: mint },
  { Icon: Smartphone, shape: "pebble", tone: sky },
  { Icon: Apple, shape: "sun", tone: butter },
];

const RULES: Figure[] = [
  { Icon: Clock, shape: "sun", tone: butter },
  { Icon: MoonIcon, shape: "cloud", tone: sky },
  { Icon: Shirt, shape: "blob", tone: mint },
  { Icon: Thermometer, shape: "drop", tone: sky },
  { Icon: MessageCircleHeart, shape: "flower", tone: mint },
  { Icon: House, shape: "pebble", tone: butter },
];

/** Қойынды ауысқандағы жеңіл өту */
const swap = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 },
};

function Note({ children }: { children: string }) {
  return (
    <p className="flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
      <Star className="mt-0.5 h-4 w-4 shrink-0" />
      {children}
    </p>
  );
}

function Adaptation() {
  const { t } = useLang();
  const a = t.parents.adaptation;
  const [stage, setStage] = useState(0);
  const [openTopic, setOpenTopic] = useState<number | null>(0);
  const current = a.stages[stage];

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <h3 className="text-lg font-bold text-ink sm:text-xl">{a.stagesTitle}</h3>
        <div className="relative mt-4">
          {/* Үш кезеңді жалғайтын соқпақ */}
          <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden className="absolute inset-x-[14%] top-3 h-9 w-[72%]">
            <path
              d="M0 20C40 -8 70 44 110 22S190 -4 220 20S280 36 300 18"
              fill="none"
              stroke="#8FD3EC"
              strokeWidth="3"
              strokeDasharray="2 9"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <TabList
            idBase="stage"
            label={a.stagesLabel}
            count={a.stages.length}
            selected={stage}
            onSelect={setStage}
            className="relative grid grid-cols-3 gap-2"
            tabClassName={(active) =>
              `group flex min-h-11 flex-col items-center gap-1.5 rounded-3xl py-1 text-sm font-bold transition-colors duration-200 ${
                active ? "text-ink" : "text-ink-soft hover:text-ink"
              }`
            }
          >
            {(i, active) => {
              const { Icon, shape, tone } = STAGES[i];
              return (
                <>
                  <ShapeBadge
                    shape={shape}
                    className={`h-14 w-14 transition-transform duration-200 sm:h-16 sm:w-16 ${tone} ${
                      active ? "scale-110" : "scale-90 group-hover:scale-100"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden />
                  </ShapeBadge>
                  <span className={`border-b-2 px-1 pb-0.5 ${active ? "border-sky-deep" : "border-transparent"}`}>
                    {a.stages[i].name}
                  </span>
                </>
              );
            }}
          </TabList>
        </div>

        <div
          role="tabpanel"
          id="stage-panel"
          aria-labelledby={`stage-tab-${stage}`}
          className={`mt-4 rounded-[2.5rem_1.25rem_3rem_1.5rem] px-5 py-5 transition-colors duration-200 sm:px-7 ${STAGES[stage].panel}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={stage} {...swap}>
              <h4 className="font-display text-base font-bold text-ink">{current.full}</h4>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{current.text}</p>
              <ul className="mt-3 grid gap-2">
                {current.tips.map((tip) => (
                  <li key={tip} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink">
                    <Leaf className="mt-0.5 h-4 w-4 shrink-0" color="#2B7F53" />
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4">
          <Note>{a.note}</Note>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-ink sm:text-xl">{a.topicsTitle}</h3>
        <ul className="mt-3 divide-y-2 divide-dotted divide-sky">
          {a.topics.map((topic, i) => {
            const { Icon, shape, tone } = ADVICE[i];
            const open = openTopic === i;
            return (
              <li key={i}>
                <h4>
                  <button
                    type="button"
                    id={`advice-btn-${i}`}
                    aria-expanded={open}
                    aria-controls={`advice-${i}`}
                    onClick={() => setOpenTopic(open ? null : i)}
                    className="group flex min-h-14 w-full items-center gap-3 py-1.5 text-left text-[0.98rem] font-bold text-ink"
                  >
                    <ShapeBadge
                      shape={shape}
                      className={`h-11 w-11 transition-transform duration-200 group-hover:rotate-6 ${tone}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </ShapeBadge>
                    <span className="flex-1 leading-snug">{topic.title}</span>
                    <ChevronDown
                      aria-hidden
                      className={`h-5 w-5 shrink-0 text-sky-deep transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                </h4>
                <div
                  id={`advice-${i}`}
                  role="region"
                  aria-labelledby={`advice-btn-${i}`}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden pl-14 text-[0.95rem] leading-relaxed text-ink-soft">
                    <span className="block pb-3">{topic.text}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function LeaveAtHome() {
  const { t } = useLang();
  const h = t.parents.home;
  return (
    <>
      <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-center lg:gap-10">
        <h3 className="shrink-0 text-lg font-bold text-ink sm:text-xl">{h.title}</h3>
        <Note>{h.note}</Note>
      </div>
      <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-8">
        {h.items.map((item, i) => {
          const { Icon, shape, tone } = HOME[i];
          return (
            <li
              key={i}
              className={`flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3 ${i % 3 === 1 ? "lg:translate-y-4" : ""}`}
            >
              <ShapeBadge shape={shape} className={`h-16 w-16 lg:h-20 lg:w-20 ${tone}`}>
                <Icon className="h-7 w-7 lg:h-8 lg:w-8" aria-hidden />
              </ShapeBadge>
              <div>
                <h4 className="font-display text-base leading-snug font-bold text-ink">{item.title}</h4>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div aria-hidden className="hidden h-4 lg:block" />
    </>
  );
}

function DailyRules() {
  const { t } = useLang();
  const r = t.parents.rules;
  return (
    <>
      <h3 className="text-lg font-bold text-ink sm:text-xl">{r.title}</h3>
      <ol className="relative mt-5 grid gap-x-10 gap-y-5 lg:grid-cols-2 lg:gap-y-6">
        {/* Мобильді нұсқада ережелерді жалғайтын нүктелі соқпақ */}
        <span aria-hidden className="absolute top-8 bottom-8 left-8 border-l-[3px] border-dotted border-sky lg:hidden" />
        {r.items.map((item, i) => {
          const { Icon, shape, tone } = RULES[i];
          return (
            <li key={i} className={`relative flex items-center gap-4 ${i % 2 ? "lg:translate-x-4" : ""}`}>
              <span className="relative">
                <ShapeBadge shape={shape} className={`h-16 w-16 ${tone}`}>
                  <Icon className="h-7 w-7" aria-hidden />
                </ShapeBadge>
                <span
                  aria-hidden
                  className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-sky-deep text-xs font-extrabold text-white"
                >
                  {i + 1}
                </span>
              </span>
              <div>
                <h4 className="font-display text-base leading-snug font-bold text-ink">{item.title}</h4>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

const PANELS = [Adaptation, LeaveAtHome, DailyRules];

export default function ParentsSection() {
  const { t } = useLang();
  const p = t.parents;
  const [topic, setTopic] = useState(0);
  const Panel = PANELS[topic];

  return (
    <section id="parents" aria-labelledby="parents-title" className="section-pad relative isolate overflow-hidden bg-butter-soft">
      <Edge variant="clouds" />
      <Edge variant="wave" side="bottom" />
      <Balloon className="animate-float absolute top-24 left-[3%] -z-10 hidden w-9 xl:block" />
      <Balloon className="animate-float-slow absolute top-40 left-[6%] -z-10 hidden w-7 xl:block" color="#9BD9B2" />
      <Flower className="absolute right-[3%] bottom-16 -z-10 hidden w-12 xl:block" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="kicker bg-white!">{p.kicker}</span>
            <h2 id="parents-title" className="section-title">
              {p.title}
            </h2>
            <p className="mt-2 text-base text-ink-soft">{p.subtitle}</p>
          </div>
          <PaperPlane className="mr-6 hidden w-32 shrink-0 md:block" />
        </Reveal>

        <Reveal className="mt-6">
          <TabList
            idBase="parents"
            label={p.tabsLabel}
            count={p.tabs.length}
            selected={topic}
            onSelect={setTopic}
            className="relative z-10 mx-1 grid grid-cols-3 gap-1 sm:mx-6 sm:gap-3"
            tabClassName={(active) =>
              `group relative flex flex-col items-center gap-1.5 rounded-t-[1.75rem] px-1.5 pt-3 pb-3 text-center text-[0.8rem] leading-tight font-bold transition-colors duration-200 sm:flex-row sm:justify-center sm:gap-3 sm:px-4 sm:text-left sm:text-[0.95rem] ${
                active ? "text-ink" : "text-ink-soft hover:text-ink"
              }`
            }
          >
            {(i, active) => {
              const { Icon, shape, tone } = TOPICS[i];
              return (
                <>
                  {active && (
                    <motion.span
                      layoutId="parents-active"
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute inset-0 rounded-t-[1.75rem] bg-white"
                    />
                  )}
                  <ShapeBadge
                    shape={shape}
                    className={`h-11 w-11 transition-transform duration-200 sm:h-12 sm:w-12 ${tone} ${
                      active ? "scale-110" : "group-hover:-rotate-6"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </ShapeBadge>
                  <span className="relative">{p.tabs[i]}</span>
                </>
              );
            }}
          </TabList>

          <div
            role="tabpanel"
            id="parents-panel"
            aria-labelledby={`parents-tab-${topic}`}
            className="rounded-[2rem_2rem_2.5rem_2rem] bg-white px-4 py-6 shadow-soft sm:rounded-[2.5rem_3.5rem_5rem_2.5rem] sm:px-9 sm:py-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={topic} {...swap}>
                <Panel />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
