/**
 * Сайт GitHub Pages-те домен түбірінде емес, осы жолда орналасады.
 * Өз доменіңізге көшсеңіз, мәнін "" деп өзгертіңіз.
 * next/image және <video> basePath-ты өздері қоспайды, сондықтан public/ файлдарына withBasePath қолданыңыз.
 */
export const BASE_PATH: string = "/taio-kindergarten";

export const withBasePath = (path: string) => `${BASE_PATH}${path}`;
