import { BASE_PATH } from "./base-path";

/**
 * Сайттың толық адресі, basePath-пен бірге (SEO, Open Graph, sitemap үшін).
 * Өз доменіңіз болса, build кезінде NEXT_PUBLIC_SITE_URL айнымалысын орнатыңыз.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || `https://cpio1.github.io${BASE_PATH}`).replace(/\/$/, "");
