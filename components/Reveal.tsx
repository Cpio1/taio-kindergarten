"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right" | "scale";
  as?: "div" | "li" | "article";
  style?: CSSProperties;
};

const offsets = {
  up: { y: 20 },
  left: { x: -24 },
  right: { x: 24 },
  scale: { scale: 0.95 },
} as const;

/** Айналдыру кезінде жұмсақ пайда болу (reduced-motion — LanguageProvider ішіндегі MotionConfig арқылы) */
export default function Reveal({ children, className, delay = 0, from = "up", as = "div", style }: RevealProps) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
