import type {
  tool as _tool,
  web2pdftool as _web2pdftool,
  tools as _tools,
  edit_page as _edit_page,
  footer as _footer,
  errors as _errors,
  downloadFile as _downloadFile,
  landing_page as _landing_page,
} from "../content";
import type { adBlockerContentType } from "./content";

export const tool: _tool = {
  JPG_to_PDF: {
    title: "JPG 转 PDF",
    seoTitle: "在线将 JPG 转换为 PDF - 免费转换器",
    description: "免费在线将 JPG 转换为 PDF。裁剪图片、去除边框、让每页与图片尺寸一致，并将多个文件合并为一个 PDF。无需注册。",
    color: "#f1c40f",
    type: ".jpg",
    to: "/jpg-to-pdf",
    keywords: "将 JPG 转换为 PDF, JPG 转 PDF 转换器, 在线 JPG 转 PDF, 免费 JPG 转 PDF, JPG 图像转 PDF, 将图像转换为 PDF",
    features: [
      {
        title: "文件保护保证",
        description: "我们的 TLS 加密确保您的 JPEG 始终安全。您的文件对任何人都不可访问，我们在转换后会自动将其从服务器中删除，确保您的安心。"
      },
      {
        title: "快速简单的 JPG 转 PDF 工具",
        description: "只需将文件拖放到上面的指定区域，即可快速将其从 JPG 转换为 PDF。此外，您还可以自定义设置，例如边距、方向和大小。"
      },
      {
        title: "高质量转换",
        description: "PDFEquips 允许用户使用其先进的转换技术将图像转换为高质量的 PDF 文件。它保持 100% 的原始质量。"
      }
    ]
  },
  PNG_to_PDF: {
    title: "PNG 转 PDF",
    seoTitle: "在线将 PNG 转换为 PDF - 免费转换器",
    description: "免费在线将 PNG 转换为 PDF。裁剪图片、去除边框、让每页与图片尺寸一致，并将多个文件合并为一个 PDF。无需注册。",
    color: "#3498db",
    type: ".png",
    to: "/png-to-pdf",
    keywords: "将 PNG 转换为 PDF, PNG 转 PDF 转换器, 在线 PNG 转 PDF, 免费 PNG 转 PDF, PNG 图像转 PDF, 将图像转换为 PDF",
    features: [
      {
        title: "我们重视您的隐私",
        description: "除了您之外，任何人都无法查看您的文件——这正是应该的。PDFEquips 使用 TLS 加密确保所有文件传输的安全。所有文件均自动处理。"
      },
      {
        title: "保持 PNG 文件的原始分辨率",
        description: "您可以将 PNG 图像转换为 PDF 文件，有效地减少 PNG 图像的大小。通过 PDFEquips 的先进 PDF 转换技术，PNG 图像的原始分辨率得以保留，确保无质量损失。"
      },
      {
        title: "无需软件的转换",
        description: "将 PNG 转换为 PDF，无需任何软件。使用 PDFEquips，转换过程在云端进行，您可以从任何设备快速服务。只需上传、转换、放松即可。"
      }
    ]
  },
  GIF_to_PDF: {
    title: "GIF 转 PDF",
    seoTitle: "在线将 GIF 转换为 PDF - 免费转换器",
    description: "将 GIF 图像文件转换为 PDF 文档",
    color: "#636e72",
    type: ".gif",
    to: "/gif-to-pdf",
    keywords: "将 GIF 转换为 PDF, GIF 转 PDF 转换器, 在线 GIF 转 PDF, 免费 GIF 转 PDF, GIF 图像转 PDF, 将图像转换为 PDF",
    features: [
      {
        title: "快速的 GIF 转 PDF 转换器",
        description: "使用此有用的工具，只需几秒钟即可将 GIF 图像转换为 PDF 文档。只需上传您的动画 GIF 图像，自定义输出设置并保存文件。快速、方便且完全免费。"
      },
      {
        title: "无需登录",
        description: "无需登录即可访问我们的平台。我们尊重您的时间和隐私，提供便捷的转换服务。"
      },
      {
        title: "无需软件的转换",
        description: "将 GIF 转换为 PDF，无需任何软件。使用 PDFEquips，转换过程在云端进行，您可以从任何设备快速服务。只需上传、转换、放松即可。"
      }
    ]
  },
  TIFF_to_PDF: {
    title: "TIFF 转 PDF",
    seoTitle: "在线将 TIFF 转换为 PDF - 免费转换器",
    description: "将 TIFF 图像文件转换为 PDF 文档",
    color: "#e45453",
    type: ".tiff",
    to: "/tiff-to-pdf",
    keywords: "将 TIFF 转换为 PDF, TIFF 转 PDF 转换器, 在线 TIFF 转 PDF, 免费 TIFF 转 PDF, TIFF 图像转 PDF, 将图像转换为 PDF",
    features: [
      {
        title: "快速的 TIFF 转 PDF 转换器",
        description: "快速高效地将您的 TIFF 图像转换为 PDF 文档。我们的工具确保只需几次点击即可完成无缝转换过程。"
      },
      {
        title: "无需登录",
        description: "无需任何登录凭据即可轻松访问我们的平台。享受即时的 TIFF 转 PDF 转换服务，无需登录复杂。"
      },
      {
        title: "强大的云端转换",
        description: "体验强大的云端 TIFF 转 PDF 转换服务，可以从任何设备快速服务。只需上传 TIFF 文件、转换并轻松下载 PDF 文档。"
      }
    ]
  },
  BMP_to_PDF: {
    title: "BMP 转 PDF",
    seoTitle: "在线将 BMP 转换为 PDF - 免费转换器",
    description: "免费在线将 BMP 转换为 PDF。裁剪图片、去除边框、让每页与图片尺寸一致，并将多个文件合并为一个 PDF。无需注册。",
    color: "#573b26",
    type: ".bmp",
    to: "/bmp-to-pdf",
    keywords: "将 BMP 转换为 PDF, BMP 转 PDF 转换器, 在线 BMP 转 PDF, 免费 BMP 转 PDF, BMP 图像转 PDF, 将图像转换为 PDF",
    features: [
      {
        title: "快速转换",
        description: "通过快速的转换过程，快速将 BMP 图像转换为 PDF 文档。几秒钟内准备好您的 PDF 文件。"
      },
      {
        title: "强大的引擎",
        description: "体验强大的转换引擎，确保每次都能准确可靠地进行 BMP 转 PDF 转换，保持质量和完整性。"
      },
      {
        title: "安全处理",
        description: "我们的转换器优先考虑安全，确保所有 BMP 转 PDF 转换过程安全进行。您的文件在整个过程中都受到保护。"
      }
    ]
  },
  SVG_to_PDF: {
    title: "SVG 转 PDF",
    seoTitle: "SVG转PDF在线转换器 - 免费将SVG转为PDF",
    description: "免费在线将SVG转换为PDF。可将多个SVG图像合并为一个PDF，并设置页面大小、方向和边距，无需注册。",
    color: "#ffb338",
    type: ".svg",
    to: "/svg-to-pdf",
    keywords: "将 SVG 转换为 PDF, SVG 转 PDF 转换器, 在线 SVG 转 PDF, 免费 SVG 转 PDF, SVG 图像转 PDF, 将图像转换为 PDF",
    features: [
      {
        title: "重新排序 SVG",
        description: "在转换之前轻松重新排序 SVG 图像，以自定义 PDF 文档中的顺序。"
      },
      {
        title: "快速转换",
        description: "通过快速的转换过程，快速将 SVG 图像转换为 PDF 文档。几秒钟内准备好您的 PDF 文件。"
      },
      {
        title: "强大的引擎",
        description: "体验强大的转换引擎，确保每次都能准确可靠地进行 SVG 转 PDF 转换，保持质量和完整性。"
      }
    ]
  },
  WebP_to_PDF: {
    title: "WebP 转 PDF",
    seoTitle: "在线将 WebP 转换为 PDF - 免费转换器",
    description: "免费在线将 WebP 转换为 PDF。裁剪图片、去除边框、让每页与图片尺寸一致，并将多个文件合并为一个 PDF。无需注册。",
    color: "#6fc21f",
    type: ".webp",
    to: "/webp-to-pdf",
    keywords: "将 WebP 转换为 PDF, WebP 转 PDF 转换器, 在线 WebP 转 PDF, 免费 WebP 转 PDF, WebP 图像转 PDF, 将图像转换为 PDF",
    features: [
      {
        title: "高质量转换",
        description: "体验 WebP 图像到 PDF 文档的高质量转换，保留图像的分辨率和清晰度。"
      },
      {
        title: "轻松安排页面",
        description: "轻松安排 PDF 文档中的页面顺序，确保转换的 WebP 图像按所需顺序排列。"
      },
      {
        title: "多图像支持",
        description: "将多个 WebP 图像转换为一个 PDF 文档，便于图像的组织和共享。"
      }
    ]
  },
  HEIF_to_PDF: {
    title: "HEIF/HEIC 转 PDF",
    seoTitle: "HEIC转PDF在线转换器 - 免费将iPhone照片转为PDF",
    description: "免费在线将HEIC或HEIF照片转换为PDF。可将多张iPhone照片合并为一个PDF，无需注册或安装应用。",
    color: "#c376b8",
    type: ".heif, .heic",
    to: "/heif-heic-to-pdf",
    keywords: "将 HEIF 转换为 PDF, HEIF 转 PDF 转换器, 在线 HEIF 转 PDF, 免费 HEIF 转 PDF, HEIF 图像转 PDF, 将图像转换为 PDF, 将 HEIC 转换为 PDF, HEIC 转 PDF 转换器, 在线 HEIC 转 PDF, 免费 HEIC 转 PDF, HEIC 图像转 PDF",
    features: [
      {
        title: "高质量转换",
        description: "高质量地将 HEIF/HEIC 图像转换为 PDF 文档，确保最佳的图像清晰度和分辨率。"
      },
      {
        title: "批量转换",
        description: "高效地将多个 HEIF/HEIC 图像一次性转换为一个 PDF 文档，为批量转换节省时间和精力。"
      },
      {
        title: "跨平台兼容性",
        description: "从任何设备或平台访问我们的转换器，轻松将 HEIF/HEIC 图像转换为 PDF 格式。"
      }
    ]
  },

  PDF_to_JPG: {
    title: "PDF 转 JPG",
    seoTitle: "将 PDF 转换为 JPG - 免费在线工具",
    description: "将 PDF 文件转换为 JPG 图像文件",
    color: "#f1c40f",
    type: ".pdf",
    to: "/pdf-to-jpg",
    keywords: "将 PDF 转换为 JPG, PDF 转 JPG 转换器, 在线 PDF 转 JPG, 免费 PDF 转 JPG, PDF 文档转 JPG, 将 PDF 转换为图像",
    features: [
      {
        title: "快速简单的 PDF 转 JPG 工具",
        description: "只需将文件拖放到上面的指定区域，即可快速将其从 PDF 转换为 JPG。此外，您还可以自定义设置，例如边距、方向和大小。"
      },
      {
        title: "文件保护保证",
        description: "我们的 TLS 加密确保您的 PDF 始终安全。您的文件对任何人都不可访问，我们在转换后会自动将其从服务器中删除，确保您的安心。"
      },
      {
        title: "高质量转换",
        description: "PDFEquips 允许用户使用其先进的转换技术将 PDF 转换为高质量的 JPG 文件。它保持 100% 的原始质量。"
      }
    ]
  },
  PDF_to_PNG: {
    title: "PDF 转 PNG",
    seoTitle: "将 PDF 转换为 PNG - 免费在线工具",
    description: "将 PDF 文件转换为 PNG 图像文件",
    color: "#3498db",
    type: ".pdf",
    to: "/pdf-to-png",
    keywords: "将 PDF 转换为 PNG, PDF 转 PNG 转换器, 在线 PDF 转 PNG, 免费 PDF 转 PNG, PDF 文档转 PNG, 将 PDF 转换为图像",
    features: [
      {
        title: "用户友好界面",
        description: "我们的 PDF 转 PNG 转换器具有直观且易于使用的界面，使所有技能水平的用户都能无缝完成转换过程。"
      },
      {
        title: "保持图像质量",
        description: "享受高分辨率的 PNG 图像，而不会丧失任何质量。我们的转换器在转换过程中保留 PDF 图像的原始质量。"
      },
      {
        title: "批量转换",
        description: "高效地将多个 PDF 页面或文档转换为 PNG 图像。通过我们的批量转换功能节省时间和精力。"
      }
    ]
  },
  PDF_to_GIF: {
    title: "PDF 转 GIF",
    seoTitle: "将 PDF 转换为 GIF - 免费在线工具",
    description: "将 PDF 文件转换为 GIF 图像文件",
    color: "#636e72",
    type: ".pdf",
    to: "/pdf-to-gif",
    keywords: "将 PDF 转换为 GIF, PDF 转 GIF 转换器, 在线 PDF 转 GIF, 免费 PDF 转 GIF, PDF 文档转 GIF, 将 PDF 转换为图像",
    features: [
      {
        title: "图像提取",
        description: "从 PDF 文档中提取图像并将其转换为 GIF 格式，保留图像质量和透明度。"
      },
      {
        title: "可定制输出",
        description: "自定义 GIF 图像的输出设置，包括分辨率、帧率和调色板，以满足您的需求。"
      },
      {
        title: "多页支持",
        description: "将多页 PDF 文档转换为一系列 GIF 图像，保持每个 GIF 的页面顺序和顺序。"
      }
    ]
  },
  PDF_to_TIFF: {
    title: "PDF 转 TIFF",
    seoTitle: "将 PDF 转换为 TIFF - 免费在线工具",
    description: "将 PDF 文件转换为 TIFF 图像文件",
    color: "#e45453",
    type: ".pdf",
    to: "/pdf-to-tiff",
    keywords: "将 PDF 转换为 TIFF, PDF 转 TIFF 转换器, 在线 PDF 转 TIFF, 免费 PDF 转 TIFF, PDF 文档转 TIFF, 将 PDF 转换为图像",
    features: [
      {
        title: "强大的云端转换",
        description: "体验强大的云端 PDF 转 TIFF 转换服务，可以从任何设备快速服务。只需上传 PDF 文件、转换并轻松下载 TIFF 图像。"
      },
      {
        title: "无需登录",
        description: "无需任何登录凭据即可轻松访问我们的平台。享受即时的 PDF 转 TIFF 转换服务，无需登录复杂。"
      },
      {
        title: "快速的 PDF 转 TIFF 转换器",
        description: "快速高效地将您的 PDF 文档转换为 TIFF 图像。我们的工具确保只需几次点击即可完成无缝转换过程。"
      }
    ]
  },
  PDF_to_BMP: {
    title: "PDF 转 BMP",
    seoTitle: "将 PDF 转换为 BMP - 免费在线工具",
    description: "将 PDF 文件转换为 BMP 图像文件",
    color: "#573b26",
    type: ".pdf",
    to: "/pdf-to-bmp",
    keywords: "将 PDF 转换为 BMP, PDF 转 BMP 转换器, 在线 PDF 转 BMP, 免费 PDF 转 BMP, PDF 文档转 BMP, 将 PDF 转换为图像",
    features: [
      {
        title: "安全处理",
        description: "我们的转换器优先考虑安全，确保所有 PDF 转 BMP 转换过程安全进行。您的文件在整个过程中都受到保护。"
      },
      {
        title: "强大的引擎",
        description: "体验强大的转换引擎，确保每次都能准确可靠地进行 PDF 转 BMP 转换，保持质量和完整性。"
      },
      {
        title: "快速转换",
        description: "通过快速的转换过程，快速将 PDF 文档转换为 BMP 图像。几秒钟内准备好您的 BMP 文件。"
      }
    ]
  },
  PDF_to_SVG: {
    title: "PDF 转 SVG",
    seoTitle: "PDF转SVG在线转换器 - 免费将PDF转为SVG",
    description: "免费在线将PDF转换为SVG。把PDF的每一页转换为SVG文件，无需注册。",
    color: "#ffb338",
    type: ".pdf",
    to: "/pdf-to-svg",
    keywords: "将 PDF 转换为 SVG, PDF 转 SVG 转换器, 在线 PDF 转 SVG, 免费 PDF 转 SVG, PDF 文档转 SVG, 将 PDF 转换为矢量图像",
    features: [
      {
        title: "矢量图形转换",
        description: "将 PDF 矢量图形转换为 SVG 格式，获得可缩放和高质量的图像，可在不损失质量的情况下调整大小。"
      },
      {
        title: "保留文本和图形",
        description: "在转换过程中保留 PDF 文件中的原始文本和图形，确保准确性和保真度。"
      },
      {
        title: "多页支持",
        description: "将多页 PDF 文档转换为多个 SVG 文件，保持每个 SVG 图像的页面顺序和顺序。"
      }
    ]
  },
  PDF_to_WebP: {
    title: "PDF 转 WebP",
    seoTitle: "将 PDF 转换为 WebP - 免费在线工具",
    description: "将 PDF 文件转换为 WebP 图像文件",
    color: "#6fc21f",
    type: ".pdf",
    to: "/pdf-to-webp",
    keywords: "将 PDF 转换为 WebP, PDF 转 WebP 转换器, 在线 PDF 转 WebP, 免费 PDF 转 WebP, PDF 文档转 WebP, 将 PDF 转换为图像",
    features: [
      {
        title: "图像提取",
        description: "从 PDF 文档中提取图像并将其转换为 WebP 格式，保留图像质量和透明度。"
      },
      {
        title: "高质量转换",
        description: "体验高质量的 PDF 转 WebP 转换，确保最佳的图像清晰度和分辨率。"
      },
      {
        title: "批量转换",
        description: "高效地将多个页面或文档从 PDF 转换为 WebP 格式，为批量转换节省时间和精力。"
      }
    ]
  },
  PDF_to_HEIF: {
    title: "PDF 转 HEIF/HEIC",
    seoTitle: "将 PDF 转换为 HEIF/HEIC - 免费在线工具",
    description: "将 PDF 文件转换为 HEIF/HEIC 图像文件",
    color: "#c376b8",
    type: ".pdf",
    to: "/pdf-to-heif-heic",
    keywords: "将 PDF 转换为 HEIF, PDF 转 HEIF 转换器, 在线 PDF 转 HEIF, 免费 PDF 转 HEIF, PDF 文档转 HEIF, 将 PDF 转换为图像, 将 PDF 转换为 HEIC, PDF 转 HEIC 转换器, 在线 PDF 转 HEIC, 免费 PDF 转 HEIC, PDF 文档转 HEIC",
    features: [
      {
        title: "图像提取",
        description: "从 PDF 文档中提取图像并将其转换为 HEIF/HEIC 格式，保留图像质量和透明度。"
      },
      {
        title: "高质量转换",
        description: "体验高质量的 PDF 转 HEIF/HEIC 转换，确保最佳的图像清晰度和分辨率。"
      },
      {
        title: "多格式支持",
        description: "将您的 PDF 文件转换为 HEIF/HEIC 格式以及其他图像格式，以满足您的偏好。"
      }
    ]
  },
  Image_to_PDF: {
    title: "图像转 PDF",
    seoTitle: "将图像转换为 PDF - 免费在线工具",
    description: "免费在线将图片和照片转换为 PDF。裁剪、去除边框、拉正文档照片，并让每页与图片尺寸一致。无需注册。",
    color: "#3498db",
    type: "image",
    to: "/image-to-pdf",
    keywords: "将图像转换为 PDF, 图像转 PDF 转换器, 在线图像转 PDF, 免费图像转 PDF, JPG 转 PDF, PNG 转 PDF, BMP 转 PDF, TIFF 转 PDF, GIF 转 PDF, SVG 转 PDF, WebP 转 PDF, HEIF 转 PDF",
    features: [
      {
        title: "文件保护保证",
        description: "我们的 TLS 加密确保您的图像始终安全。您的文件对任何人都不可访问，我们在转换后会自动将其从服务器中删除，确保您的安心。"
      },
      {
        title: "快速简单的图像转 PDF 工具",
        description: "只需将文件拖放到上面的指定区域，即可快速将其从各种图像格式转换为 PDF。此外，您还可以自定义设置，例如边距、方向和大小。"
      },
      {
        title: "高质量转换",
        description: "PDFEquips 允许用户使用其先进的转换技术将图像转换为高质量的 PDF 文件。它保持 100% 的原始质量。"
      }
    ]
  },
  PDF_to_Image: {
    title: "PDF 转图像",
    seoTitle: "将 PDF 转换为图像 - 免费在线工具",
    description: "将 PDF 文档转换为图像文件（JPG、PNG、BMP、TIFF、GIF、SVG、WebP、HEIF）",
    color: "#e74c3c",
    type: ".pdf",
    to: "/pdf-to-image",
    keywords: "将 PDF 转换为图像, PDF 转图像转换器, 在线 PDF 转图像, 免费 PDF 转图像, PDF 文档转图像, PDF 转 JPG, PDF 转 PNG, PDF 转 BMP, PDF 转 TIFF, PDF 转 GIF, PDF 转 SVG, PDF 转 WebP, PDF 转 HEIF",
    features: [
      {
        title: "文件保护保证",
        description: "我们的 TLS 加密确保您的 PDF 始终安全。您的文件对任何人都不可访问，我们在转换后会自动将其从服务器中删除，确保您的安心。"
      },
      {
        title: "快速简单的 PDF 转图像工具",
        description: "只需将您的 PDF 文件拖放到上面的指定区域，即可快速将其转换为各种图像格式。此外，您还可以选择所需的图像格式和质量设置。"
      },
      {
        title: "高质量转换",
        description: "PDFEquips 允许用户使用其先进的转换技术将 PDF 文档转换为高质量的图像文件。它保持 100% 的原始质量。"
      }
    ]
  }
}



export const downloadFile: _downloadFile = {
  titles: {
    "jpg-to-pdf": [
      "JPG 文件已转换为 PDF！",
      "JPG 文件已转换为 PDF！",
    ],
    "svg-to-pdf": [
      "SVG 文件已转换为 PDF！",
      "SVG 文件已转换为 PDF！",
    ],
    "png-to-pdf": [
      "PNG 文件已转换为 PDF！",
      "PNG 文件已转换为 PDF！",
    ],
    "gif-to-pdf": [
      "GIF 文件已转换为 PDF！",
      "GIF 文件已转换为 PDF！",
    ],
    "tiff-to-pdf": [
      "TIFF 文件已转换为 PDF！",
      "TIFF 文件已转换为 PDF！",
    ],
    "bmp-to-pdf": [
      "BMP 文件已转换为 PDF！",
      "BMP 文件已转换为 PDF！",
    ],
    "webp-to-pdf": [
      "WEBP 文件已转换为 PDF！",
      "WEBP 文件已转换为 PDF！",
    ],
    "heif-heic-to-pdf": [
      "HEIF/HEIC 文件已转换为 PDF！",
      "HEIF/HEIC 文件已转换为 PDF！",
    ],
    "pdf-to-jpg": [
      "PDF文件已转换为JPG！",
      "PDF文件已转换为JPG！"
    ],
    "pdf-to-svg": [
      "PDF文件已转换为SVG！",
      "PDF文件已转换为SVG！"
    ],
    "pdf-to-png": [
      "PDF文件已转换为PNG！",
      "PDF文件已转换为PNG！"
    ],
    "pdf-to-gif": [
      "PDF文件已转换为GIF！",
      "PDF文件已转换为GIF！"
    ],
    "pdf-to-tiff": [
      "PDF文件已转换为TIFF！",
      "PDF文件已转换为TIFF！"
    ],
    "pdf-to-bmp": [
      "PDF文件已转换为BMP！",
      "PDF文件已转换为BMP！"
    ],
    "pdf-to-webp": [
      "PDF文件已转换为WEBP！",
      "PDF文件已转换为WEBP！"
    ],
    "pdf-to-heif-heic": [
      "PDF文件已转换为HEIF/HEIC！",
      "PDF文件已转换为HEIF/HEIC！"
    ],
    "image-to-pdf": [
      "图片文件已转换为PDF！",
      "图片文件已转换为PDF！"
    ],
    "pdf-to-image": [
      "PDF文件已转换为图片！",
      "PDF文件已转换为图片！"
    ]
  },

  btnText: {
    "jpg-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "svg-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "png-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "gif-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "tiff-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "bmp-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "webp-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "heif-heic-to-pdf": [
      "下载转换后的 PDF 文件",
      "下载转换后的 PDF 文件",
    ],
    "pdf-to-jpg": [
      "下载转换后的JPG文件",
      "下载转换后的JPG文件"
    ],
    "pdf-to-svg": [
      "下载转换后的SVG文件",
      "下载转换后的SVG文件"
    ],
    "pdf-to-png": [
      "下载转换后的PNG文件",
      "下载转换后的PNG文件"
    ],
    "pdf-to-gif": [
      "下载转换后的GIF文件",
      "下载转换后的GIF文件"
    ],
    "pdf-to-tiff": [
      "下载转换后的TIFF文件",
      "下载转换后的TIFF文件"
    ],
    "pdf-to-bmp": [
      "下载转换后的BMP文件",
      "下载转换后的BMP文件"
    ],
    "pdf-to-webp": [
      "下载转换后的WEBP文件",
      "下载转换后的WEBP文件"
    ],
    "pdf-to-heif-heic": [
      "下载转换后的HEIF/HEIC文件",
      "下载转换后的HEIF/HEIC文件"
    ],
    "image-to-pdf": [
      "下载转换后的PDF文件",
      "下载转换后的PDF文件"
    ],
    "pdf-to-image": [
      "下载转换后的图片文件",
      "下载转换后的图片文件"
    ]
  },

  backTo: {
    "jpg-to-pdf": "返回 JPG 到 PDF",
    "svg-to-pdf": "返回 SVG 到 PDF",
    "png-to-pdf": "返回 PNG 到 PDF",
    "gif-to-pdf": "返回 GIF 到 PDF",
    "tiff-to-pdf": "返回 TIFF 到 PDF",
    "bmp-to-pdf": "返回 BMP 到 PDF",
    "webp-to-pdf": "返回 WEBP 到 PDF",
    "heif-heic-to-pdf": "返回 HEIF/HEIC 到 PDF",
    "pdf-to-jpg": "返回PDF转JPG",
    "pdf-to-svg": "返回PDF转SVG",
    "pdf-to-png": "返回PDF转PNG",
    "pdf-to-gif": "返回PDF转GIF",
    "pdf-to-tiff": "返回PDF转TIFF",
    "pdf-to-bmp": "返回PDF转BMP",
    "pdf-to-webp": "返回PDF转WEBP",
    "pdf-to-heif-heic": "返回PDF转HEIF/HEIC",
    "image-to-pdf": "返回图片转PDF",
    "pdf-to-image": "返回PDF转图片"
  },
  trustpilotCTA: {
    prompt: "对结果满意吗？",
    cta: "为我们评分",
    conjunction: "在",
    platformName: "Trustpilot",
    href: "https://www.trustpilot.com/review/pdfequips.com",
  },
  shareOverlayExtra: {
    copiedText: "已复制",
    copy_link: "复制链接",
  },
  shareOverlay: {
    "jpg-to-pdf": {
      modalTitles: ["分享这份喜爱！", "告诉你的朋友！", "助力我们成长！"],
      modalDescription:
        "分散在不同 JPG 文件中的照片，合成为一份值得发送的完整文档。快分享给朋友吧。",
      shareText:
        "按照添加顺序，将一张或多张 JPG 图像合并为一个 PDF 文档。",
      url: "https://www.pdfequips.com/jpg-to-pdf",
    },
    "svg-to-pdf": {
      modalTitles: ["一传十，十传百！", "您的声音很重要！", "加入我们的行列！"],
      modalDescription:
        "矢量图形转换为 PDF，在任何设备上打开效果一致，无需专门的查看器。",
      shareText:
        "将 SVG 矢量图形转换为 PDF，同时保留其形状和路径。",
      url: "https://www.pdfequips.com/svg-to-pdf",
    },
    "png-to-pdf": {
      modalTitles: ["让更多人知道！", "成为我们社区的一员！", "分享这份喜悦！"],
      modalDescription:
        "PNG 截图和图形转换为规范的文档，随时可以发送或打印。",
      shareText:
        "将 PNG 图像转换为 PDF 文档，并用纯色背景填充透明区域。",
      url: "https://www.pdfequips.com/png-to-pdf",
    },
    "gif-to-pdf": {
      modalTitles: ["您的支持至关重要！", "帮助我们触及更多人！", "通过分享来支持我们！"],
      modalDescription:
        "快速将 GIF 放入可打印或归档文档的便捷方法。",
      shareText:
        "将 GIF 图像转换为 PDF 文档；对于动态 GIF，将使用单个静止帧。",
      url: "https://www.pdfequips.com/gif-to-pdf",
    },
    "tiff-to-pdf": {
      modalTitles: ["携手共创改变！", "创造改变 — 立即分享！", "让我们一起打爆朋友圈！"],
      modalDescription:
        "扫描的 TIFF 页面转换为一份易于分享的 PDF，支持多页文件。",
      shareText:
        "将 TIFF 图像转换为 PDF 文档，包含多页 TIFF 文件。",
      url: "https://www.pdfequips.com/tiff-to-pdf",
    },
    "bmp-to-pdf": {
      modalTitles: ["帮助我们做出改变！", "告诉你的朋友！", "分享这份喜爱！"],
      modalDescription:
        "老旧格式的 BMP 文件，转换为可以毫不犹豫发送的通用文档。",
      shareText:
        "将 BMP 图像转换为 PDF 文档。",
      url: "https://www.pdfequips.com/bmp-to-pdf",
    },
    "webp-to-pdf": {
      modalTitles: ["一传十，十传百！", "您的声音很重要！", "助力我们成长！"],
      modalDescription:
        "WebP 图像（大多数浏览器默认保存的格式）转换为任何人都能打开的文档。",
      shareText:
        "将 WebP 图像转换为 PDF 文档。",
      url: "https://www.pdfequips.com/webp-to-pdf",
    },
    "heif-heic-to-pdf": {
      modalTitles: ["成为我们社区的一员！", "加入我们的行列！", "让更多人知道！"],
      modalDescription:
        "HEIF/HEIC 格式的 iPhone 照片转换为可随时随地打开的 PDF，无需先使用转换软件。",
      shareText:
        "将 HEIF/HEIC 格式的照片（许多 iPhone 使用的格式）转换为 PDF 文档。",
      url: "https://www.pdfequips.com/heif-heic-to-pdf",
    },
    "pdf-to-jpg": {
      modalTitles: ["分享这份喜悦！", "您的支持至关重要！", "帮助我们触及更多人！"],
      modalDescription:
        "PDF 的每一页都导出为单独的 JPG 图像 — 非常适合预览、缩略图或分享单页。",
      shareText:
        "将 PDF 的每一页转换为单独的 JPG 图像。",
      url: "https://www.pdfequips.com/pdf-to-jpg",
    },
    "pdf-to-svg": {
      modalTitles: ["通过分享来支持我们！", "携手共创改变！", "告诉你的朋友！"],
      modalDescription:
        "PDF 页面重构为可缩放矢量图形，适用于需要 SVG 输入的设计工具。",
      shareText:
        "将 PDF 的每一页转换为可缩放的 SVG 矢量图像。",
      url: "https://www.pdfequips.com/pdf-to-svg",
    },
    "pdf-to-png": {
      modalTitles: ["创造改变 — 立即分享！", "一传十，十传百！", "成为我们社区的一员！"],
      modalDescription:
        "PDF 页面导出为 PNG，在源文件允许的情况下保留透明度支持。",
      shareText:
        "将 PDF 的每一页转换为单独的 PNG 图像。",
      url: "https://www.pdfequips.com/pdf-to-png",
    },
    "pdf-to-gif": {
      modalTitles: ["让我们一起打爆朋友圈！", "您的声音很重要！", "分享这份喜爱！"],
      modalDescription:
        "PDF 页面转换为单独的 GIF 图像，一页一张。",
      shareText:
        "将 PDF 的每一页转换为单独的 GIF 图像。",
      url: "https://www.pdfequips.com/pdf-to-gif",
    },
    "pdf-to-tiff": {
      modalTitles: ["帮助我们做出改变！", "让更多人知道！", "加入我们的行列！"],
      modalDescription:
        "PDF 导出为 TIFF，这是大多数扫描和打印工作流所支持的格式。",
      shareText:
        "将 PDF 转换为 TIFF 文件，将其页面合并为一个或多个图像帧。",
      url: "https://www.pdfequips.com/pdf-to-tiff",
    },
    "pdf-to-bmp": {
      modalTitles: ["告诉你的朋友！", "您的支持至关重要！", "助力我们成长！"],
      modalDescription:
        "PDF 页面导出为普通 BMP 图像，一页一个文件。",
      shareText:
        "将 PDF 的每一页转换为单独的 BMP 图像。",
      url: "https://www.pdfequips.com/pdf-to-bmp",
    },
    "pdf-to-webp": {
      modalTitles: ["分享这份喜悦！", "一传十，十传百！", "通过分享来支持我们！"],
      modalDescription:
        "PDF 页面导出为 WebP 图像 — 文件更小，内容不变。",
      shareText:
        "将 PDF 的每一页转换为单独的 WebP 图像。",
      url: "https://www.pdfequips.com/pdf-to-webp",
    },
    "pdf-to-heif-heic": {
      modalTitles: ["成为我们社区的一员！", "携手共创改变！", "帮助我们触及更多人！"],
      modalDescription:
        "PDF 页面导出为许多 iPhone 使用的 HEIF/HEIC 格式，可直接放入照片库。",
      shareText:
        "将 PDF 的每一页转换为 HEIF/HEIC 图像（许多 iPhone 使用的格式）。",
      url: "https://www.pdfequips.com/pdf-to-heif-heic",
    },
    "image-to-pdf": {
      modalTitles: ["您的声音很重要！", "让我们一起打爆朋友圈！", "创造改变 — 立即分享！"],
      modalDescription:
        "任意图像格式混合合并为一个 PDF — 无需事先分别转换每一张。",
      shareText:
        "将一张或多张常见格式（如 JPG 和 PNG）的图像合并为一个 PDF 文档。",
      url: "https://www.pdfequips.com/image-to-pdf",
    },
    "pdf-to-image": {
      modalTitles: ["分享这份喜爱！", "加入我们的行列！", "让更多人知道！"],
      modalDescription:
        "PDF 的每一页都导出为其自己的图像文件 — 选择适合您需求的格式。",
      shareText:
        "将 PDF 的每一页转换为单独的图像文件。",
      url: "https://www.pdfequips.com/pdf-to-image",
    },
  },
  premiumToast: {
    variants: [
      {
        message: "想要更好的效果？试试 Premium 以获得更出色的排版和准确度！",
        actionButton: "体验 Premium",
      },
      {
        message: "想要无广告体验？Premium 可完全移除所有广告。",
        actionButton: "升级 Premium",
      },
    ],
  },
};

export const edit_page: _edit_page = {
  edit_page_titles: {
    jpg_to_pdf: "JPG 到 PDF 选项",
    png_to_pdf: "PNG 到 PDF 选项",
    gif_to_pdf: "GIF 到 PDF 选项",
    tiff_to_pdf: "TIFF 到 PDF 选项",
    bmp_to_pdf: "BMP 到 PDF 选项",
    svg_to_pdf: "SVG 到 PDF 选项",
    webp_to_pdf: "WebP 到 PDF 选项",
    heif_heic_to_pdf: "HEIF/HEIC 到 PDF 选项",
    pdf_to_jpg: "PDF转JPG选项",
    pdf_to_svg: "PDF转SVG选项",
    pdf_to_png: "PDF转PNG选项",
    pdf_to_gif: "PDF转GIF选项",
    pdf_to_tiff: "PDF转TIFF选项",
    pdf_to_bmp: "PDF转BMP选项",
    pdf_to_webp: "PDF转WEBP选项",
    pdf_to_heif_heic: "PDF转HEIF/HEIC选项",
    image_to_pdf: "图片转PDF选项",
    pdf_to_image: "PDF转图片选项"
  },
  loader_text: "请稍候...",
  add_more_button: "添加更多文件",
  action_buttons: {
    jpg_to_pdf: "转换为 PDF",
    png_to_pdf: "转换为 PDF",
    gif_to_pdf: "转换为 PDF",
    tiff_to_pdf: "转换为 PDF",
    bmp_to_pdf: "转换为 PDF",
    svg_to_pdf: "转换为 PDF",
    webp_to_pdf: "转换为 PDF",
    heif_heic_to_pdf: "转换为 PDF",
    pdf_to_jpg: "转换为JPG",
    pdf_to_svg: "转换为SVG",
    pdf_to_png: "转换为PNG",
    pdf_to_gif: "转换为GIF",
    pdf_to_tiff: "转换为TIFF",
    pdf_to_bmp: "转换为BMP",
    pdf_to_webp: "转换为WEBP",
    pdf_to_heif_heic: "转换为HEIF/HEIC",
    image_to_pdf: "转换为PDF",
    pdf_to_image: "转换为图片"
  },
  pages: "页",
  page: "页",
  options_content: {
    image_to_pdf: {
      info: "从下拉菜单中选择您要转换为的图像格式:",
      placeholder: "选择图像格式..."
    }
  },
  cta: "查看套餐",
  cropContent: {
    crop: "裁剪",
    title: "裁剪图片",
    trim: "去除边框",
    reset: "重置",
    cancel: "取消",
    apply: "应用",
    apply_all: "应用到所有图片",
    premium_hint: "将同一裁剪应用到所有图片是高级功能。",
    no_border: "未找到可去除的边框。",
    view_plans: "查看方案",
    detect: "自动检测文档",
    detecting: "正在检测...",
    not_found: "未找到页面。请将角点拖到页面边缘。",
    detect_premium: "自动检测文档是高级功能。",
    detect_failed: "检测失败，请重试。",
    rect_mode: "矩形裁剪",
    no_tokens: "AI 令牌不足：您还需要约 {n} 个。",
    recharge_link: "充值 AI 代币",
    tokens_used: "已使用 {n} 个 AI 令牌。",
  },
  imageToPDFOptionsContent: {
    page_orientation: "页面方向",
    portrait: "纵向",
    landscape: "横向",
    page_size: "页面大小",
    page_size_fit: "与图片相同",
    page_size_fit_hint: "每页与其图片大小一致，周围不会留白。",
    margins: "边距",
    margins_none: "无",
    margins_small: "小",
    margins_medium: "中",
    margins_large: "大",
    merge_all: "将所有图像合并到一个PDF文件中",
  },
  pdfToImageOptionsContent: {
    conversion_mode: "转换模式",
    mode_page_title: "页面转 {format}",
    mode_page_description: "此 PDF 的每一页都将转换为 {format} 文件。将创建 {count} 个 {format} 文件。",
    mode_page_description_generic: "此 PDF 的每一页都将转换为 {format} 文件。",
    mode_extract_title: "提取图像",
    mode_extract_description: "PDF 中嵌入的所有图像将被提取为 {format} 图像。",
    image_quality: "图像质量",
    quality_low: "低 (72 DPI)",
    quality_medium: "中 (150 DPI)",
    quality_high: "高 (300 DPI)",
    quality_very_high: "非常高 (600 DPI)",
    quality_low_hint: "文件较小，适合网页浏览。",
    quality_medium_hint: "质量与大小平衡。适用于大多数用途。",
    quality_high_hint: "高质量，适合打印。",
    quality_very_high_hint: "最高质量，文件最大。最适合专业打印。",
  },
  pdfToGifContent: {
    dimensions: "尺寸",
    width: "宽度",
    height: "高度",
    width_placeholder: "自动",
    height_placeholder: "自动",
    fit_mode: "调整模式",
    fit_max: "最大",
    fit_max_description: "调整图像大小以适应指定尺寸，如果较小则不会放大。",
    fit_crop: "裁剪",
    fit_crop_description: "调整图像大小以填充尺寸并裁剪多余部分。",
    fit_scale: "缩放",
    fit_scale_description: "通过缩放强制应用精确尺寸。",
    pages: "页面",
    pages_placeholder: "所有页面",
    pages_hint: "例如：1-3 或 1,2,3",
    strip_metadata: "删除元数据",
  },
  pdfToGifFileCard: {
    loading: "正在加载页面...",
    page: "页面",
    delay: "延迟",
    delay_seconds: "秒",
    enable_page: "启用页面",
    disable_page: "禁用页面",
    remove_file: "删除文件",
    drag_to_reorder: "拖动以重新排序",
    all_pages_disabled_warning:
      "所有页面都已禁用。请至少启用一个页面以创建 GIF。",
    settings: "设置",
    hide_settings: "隐藏设置",
    select_file: "选择要编辑的文件",
    files_count: "个文件",
    optionsContent: {
      dimensions: "尺寸",
      width: "宽度",
      height: "高度",
      width_placeholder: "自动",
      height_placeholder: "自动",
      fit_mode: "适应模式",
      fit_max: "最大（保持比例）",
      fit_max_description: "缩放以适应尺寸，同时保持纵横比。",
      fit_crop: "裁剪（填充并裁切）",
      fit_crop_description: "填充尺寸并裁剪多余部分以保持比例。",
      fit_scale: "拉伸（变形）",
      fit_scale_description: "拉伸到精确尺寸，可能会扭曲图像。",
      strip_metadata: "删除元数据",
    }
  },
  fileNameInput: {
    label: "输出文件名（可选）",
    placeholder: "输入文件名",
    helperText: "这将是下载的文档名称。",
  }
};


export const tools: _tools = {
  select: "选择",
  or_drop: "或将文件拖放到此处",
  files: "文件",
  drop_files: "在此处拖放文件",
};


export const footer: _footer = {
  brand: "PDFEquips",
  terms: "条款",
  conditions: "条件",
  privacy_policy: "隐私政策",
};

// errors.zh.ts
// Location: src/content/zh/errors.ts
/**
 * Chinese (Simplified) translation of error messages.
 */

export const errors = {
  // ============ 文件错误 ============
  EMPTY_FILE: {
    message: "文件为空。请选择一个有效的文件。",
    code: "EMPTY_FILE",
  },
  FILE_TOO_LARGE: {
    message:
      "文件太大。请选择一个较小的文件，或使用我们的PDF压缩工具来减小文件大小。",
    code: "FILE_TOO_LARGE",
  },
  FILE_CORRUPT: {
    message:
      "文件已损坏，无法处理。请选择一个有效的文件。",
    code: "FILE_CORRUPT",
  },
  FILE_NOT_FOUND: {
    message: "未找到请求的文件。请重新上传。",
    code: "FILE_NOT_FOUND",
  },
  NO_FILES_PROVIDED: {
    message: "未提供文件。请至少选择一个文件。",
    code: "NO_FILES_PROVIDED",
  },
  NO_FILES_SELECTED: {
    message: "未选择文件。请至少选择一个文件。",
    code: "NO_FILES_SELECTED",
  },
  NOT_SUPPORTED_TYPE: {
    message: "不支持此文件类型。请选择有效的文件格式。",
    code: "NOT_SUPPORTED_TYPE",
  },

  // ============ 上传限制 ============
  MAX_FILES_EXCEEDED: {
    message:
      "您已超过允许的最大文件数量。请删除一些文件后重试。",
    code: "MAX_FILES_EXCEEDED",
  },
  ERR_UPLOAD_COUNT: {
    message: "您已超过允许的最大文件数量。",
    code: "ERR_UPLOAD_COUNT",
  },
  MAX_PAGES_EXCEEDED: {
    message: "PDF超过最大页数限制。升级您的计划以获得更高的限制。",
    code: "MAX_PAGES_EXCEEDED",
  },
  MAX_IMAGES_EXCEEDED: {
    message:
      "您一次最多可以转换15张图片。升级您的计划以转换更多图片。",
    code: "MAX_IMAGES_EXCEEDED",
  },
  IMAGE_TOO_LARGE: {
    message:
      "一张或多张图片超过大小限制。升级您的计划以上传更大的图片。",
    code: "IMAGE_TOO_LARGE",
  },
  TOTAL_SIZE_EXCEEDED: {
    message:
      "总上传大小超过允许的限制。升级您的计划以获得更高的限制。",
    code: "TOTAL_SIZE_EXCEEDED",
  },
  TOO_MANY_FRAMES: {
    message: "GIF动画帧数太多。请减少启用的页面数量。",
    code: "TOO_MANY_FRAMES",
  },

  // ============ PDF错误 ============
  PASSWORD_REQUIRED: {
    message: "此PDF受密码保护。请输入密码。",
    code: "PASSWORD_REQUIRED",
  },
  INCORRECT_PASSWORD: {
    message: "您输入的密码不正确。",
    code: "INCORRECT_PASSWORD",
  },
  MISSING_FONTS: {
    message:
      "文件包含缺失的字体，无法处理。请确保所有字体都嵌入在PDF中。",
    code: "MISSING_FONTS",
  },
  INVALID_IMAGE_DATA: {
    message:
      "文件包含无效的图像数据。请确保所有图像格式正确。",
    code: "INVALID_IMAGE_DATA",
  },
  SECURITY_RISK: {
    message:
      "文件包含安全风险，无法处理。请选择一个有效的文件。",
    code: "SECURITY_RISK",
  },

  // ============ 格式/选项错误 ============
  FORMAT_REQUIRED: {
    message: "请选择输出格式。",
    code: "FORMAT_REQUIRED",
  },
  INVALID_FORMAT: {
    message: "不支持所选格式。",
    code: "INVALID_FORMAT",
  },
  INVALID_INPUT: {
    message: "提供的输入无效。请检查您的设置后重试。",
    code: "INVALID_INPUT",
  },
  INVALID_MODE: {
    message: "所选转换模式无效。",
    code: "INVALID_MODE",
  },
  INVALID_QUALITY: {
    message: "质量设置无效。请选择有效的质量选项。",
    code: "INVALID_QUALITY",
  },
  INVALID_FIT_MODE: {
    message: "适应模式无效。请选择max、crop或scale。",
    code: "INVALID_FIT_MODE",
  },
  INVALID_DIMENSION: {
    message: "尺寸值无效。宽度和高度必须是正数。",
    code: "INVALID_DIMENSION",
  },
  DIMENSION_TOO_LARGE: {
    message: "尺寸太大。最大允许4096像素。",
    code: "DIMENSION_TOO_LARGE",
  },
  INVALID_PAGE_NUMBER: {
    message: "页码无效。页码必须是正整数。",
    code: "INVALID_PAGE_NUMBER",
  },
  INVALID_DELAY: {
    message: "延迟值无效。延迟必须至少为0.1秒。",
    code: "INVALID_DELAY",
  },
  DELAY_TOO_LONG: {
    message: "延迟太长。每帧最大延迟为60秒。",
    code: "DELAY_TOO_LONG",
  },

  // ============ 转换错误 ============
  CONVERSION_ERROR: {
    message: "转换过程中发生错误。请重试。",
    code: "CONVERSION_ERROR",
  },
  INTERNAL_ERROR: {
    message: "发生内部服务器错误。请稍后重试。",
    code: "INTERNAL_ERROR",
  },
  PERMISSION_ERROR: {
    message: "权限被拒绝。请检查文件权限后重试。",
    code: "PERMISSION_ERROR",
  },

  // ============ 使用限制 ============
  MAX_DAILY_USAGE: {
    message:
      "您已达到每日使用限制。请升级您的计划以继续。",
    code: "MAX_DAILY_USAGE",
  },

  // ============ 网络错误 ============
  ERR_NETWORK: {
    message:
      "发生网络错误。请检查您的网络连接后重试。",
    code: "ERR_NETWORK",
  },

  // ============ 未知错误 ============
  UNKNOWN_ERROR: {
    message:
      "发生未知错误。请稍后重试或联系支持。",
    code: "UNKNOWN_ERROR",
  },
};

export const adBlockerContent: adBlockerContentType = {
  title: "检测到广告拦截器",
  description: "我们注意到您正在使用广告拦截器。请考虑关闭它，或升级到高级版享受无广告体验！",
  reloadPage: "重新加载页面",
  upgradeToPremium: "升级到高级版"
};