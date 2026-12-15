/**
 * Сайт өз доменінің (https://taiokids.edu.kz) түбірінде тұр, сондықтан префикс бос.
 * Егер сайт https://cpio1.github.io/taio-kindergarten/ адресіне қайтарылса, мәнін "/taio-kindergarten" етіңіз.
 * next/image және <video> basePath-ты өздері қоспайды, сондықтан public/ файлдарына withBasePath қолданыңыз.
 */
export const BASE_PATH: string = "";

export const withBasePath = (path: string) => `${BASE_PATH}${path}`;
