// YouTube walkthroughs shown below the tool (components/ToolVideo.astro).
// name/description/uploadDate feed the VideoObject schema and match the video
// on YouTube; the schema is only emitted when all three are filled in.
// Only the page copy (heading/caption/play) is localized.

export type ToolVideo = {
  id: string;
  name: string;
  description: string;
  uploadDate: string; // YYYY-MM-DD
};

type VideoCopy = { heading: string; caption: string; play: string };

export const toolVideos: Record<string, ToolVideo> = {
  "/pdf-to-jpg": {
    id: "m6vZWf4J9aI",
    name: "How to Convert PDF to JPG (Every Page or Just the Images, Up to 600 DPI)",
    description:
      "Convert a PDF to JPG images in your browser, with nothing to install. Turn every page into its own JPG, or extract only the pictures embedded in the PDF. Pick the image quality, from 72 DPI for the web to 600 DPI for printing, then download: a single page comes as one JPG, several pages come together in a ZIP file.",
    uploadDate: "2026-11-29",
  },
};

const play: Record<string, string> = {
  en: "Play video",
  ar: "تشغيل الفيديو",
  es: "Reproducir vídeo",
  fr: "Lire la vidéo",
  hi: "वीडियो चलाएँ",
  zh: "播放视频",
};

const copy: Record<string, Record<string, Omit<VideoCopy, "play">>> = {
  "/pdf-to-jpg": {
    en: {
      heading: "Watch: how to convert PDF to JPG",
      caption:
        "Turn every page into its own JPG, or extract only the images inside the PDF. Choose 72 to 600 DPI; several pages download together as a ZIP.",
    },
    ar: {
      heading: "شاهد: كيفية تحويل PDF إلى JPG",
      caption:
        "حوّل كل صفحة إلى صورة JPG مستقلة، أو استخرج الصور الموجودة داخل ملف PDF فقط. اختر الدقة من 72 إلى 600 نقطة في البوصة، وتُنزَّل الصفحات المتعددة معًا في ملف ZIP.",
    },
    es: {
      heading: "Mira: cómo convertir PDF a JPG",
      caption:
        "Convierte cada página en su propia imagen JPG o extrae solo las imágenes del PDF. Elige de 72 a 600 DPI; varias páginas se descargan juntas en un ZIP.",
    },
    fr: {
      heading: "Regardez : comment convertir un PDF en JPG",
      caption:
        "Transformez chaque page en image JPG, ou extrayez uniquement les images du PDF. Choisissez de 72 à 600 DPI ; plusieurs pages se téléchargent ensemble dans un ZIP.",
    },
    hi: {
      heading: "देखें: PDF को JPG में कैसे बदलें",
      caption:
        "हर पेज को अलग JPG इमेज में बदलें, या PDF के अंदर की सिर्फ़ इमेज निकालें। 72 से 600 DPI तक गुणवत्ता चुनें; कई पेज एक साथ ZIP फ़ाइल में डाउनलोड होते हैं।",
    },
    zh: {
      heading: "观看：如何将 PDF 转换为 JPG",
      caption: "将每一页转换为单独的 JPG 图片，或只提取 PDF 中的图片。可选 72 至 600 DPI；多页会打包成一个 ZIP 文件下载。",
    },
  },
};

export function getVideoCopy(to: string, lang: string): VideoCopy | null {
  const byLang = copy[to];
  if (!byLang) return null;
  const c = byLang[lang] ?? byLang.en;
  return { ...c, play: play[lang] ?? play.en };
}
