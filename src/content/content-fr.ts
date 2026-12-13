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
    title: "Convertir JPG en PDF",
    seoTitle: "Convertir JPG en PDF - Convertisseur gratuit",
    description: "Convertissez JPG en PDF gratuitement : rognez les images, supprimez les bordures, ajustez chaque page à l'image et fusionnez vos fichiers.",
    color: "#f1c40f",
    type: ".jpg",
    to: "/jpg-to-pdf",
    keywords: "JPG en PDF, convertir JPG en PDF, convertisseur gratuit de JPG en PDF",
    features: [
      {
        title: "Protection garantie des fichiers",
        description: "Notre cryptage TLS assure une sécurité constante pour vos JPEG. Vos fichiers sont inaccessibles à quiconque, et nous les supprimons automatiquement de nos serveurs après conversion pour une tranquillité d'esprit accrue."
      },
      {
        title: "Outil rapide et simple pour convertir JPG en PDF",
        description: "Il vous suffit de glisser-déposer votre fichier dans la zone désignée ci-dessus pour le convertir rapidement de JPG en PDF. De plus, vous pouvez personnaliser les paramètres tels que la marge, l'orientation et la taille."
      },
      {
        title: "Conversion de haute qualité",
        description: "PDFEquips permet aux utilisateurs de transformer des images en fichiers PDF de haute qualité grâce à ses technologies de conversion avancées. Il maintient 100% de la qualité originale."
      }
    ]
  },
  PNG_to_PDF: {
    title: "PNG en PDF",
    seoTitle: "Convertir PNG en PDF - Convertisseur gratuit",
    description: "Convertissez PNG en PDF gratuitement : rognez les images, supprimez les bordures, ajustez chaque page à l'image et fusionnez vos fichiers.",
    color: "#3498db",
    type: ".png",
    to: "/png-to-pdf",
    keywords: "PNG en PDF, convertir PNG en PDF, convertisseur gratuit de PNG en PDF",
    features: [
      {
        title: "Nous priorisons votre confidentialité",
        description: "Personne ne voit vos fichiers sauf vous, comme il se doit. PDFEquips utilise le cryptage TLS pour sécuriser tous les transferts de fichiers. Tous les fichiers sont traités automatiquement."
      },
      {
        title: "Conservez la résolution originale des fichiers PNG",
        description: "Vous pouvez convertir des images PNG en fichiers PDF, réduisant efficacement la taille des images PNG. Avec les technologies avancées de conversion PDF de PDFEquips, la résolution originale des images PNG est préservée, garantissant aucune perte de qualité."
      },
      {
        title: "Conversion sans besoin de logiciel",
        description: "Pour convertir votre PNG en PDF, vous n'avez besoin d'aucun logiciel. Avec PDFEquips, la conversion se fait dans le cloud pour un service rapide depuis n'importe quel appareil. Il suffit de télécharger, de convertir, de s'asseoir et de se détendre."
      }
    ]
  },
  GIF_to_PDF: {
    title: "GIF en PDF",
    seoTitle: "Convertir GIF en PDF - Convertisseur gratuit",
    description: "Convertir des fichiers d'image GIF en documents PDF",
    color: "#636e72",
    type: ".gif",
    to: "/gif-to-pdf",
    keywords: "GIF en PDF, convertir GIF en PDF, convertisseur gratuit de GIF en PDF",
    features: [
      {
        title: "Convertisseur rapide de GIF en PDF",
        description: "Avec cet outil utile, transformer une image GIF en un document PDF ne prend que quelques secondes. Téléchargez simplement votre image GIF animée, personnalisez les paramètres de sortie et enregistrez votre fichier. C'est rapide, pratique et entièrement gratuit."
      },
      {
        title: "Pas besoin de se connecter",
        description: "Accédez à notre plateforme sans les complications de connexion. Nous respectons votre temps et votre confidentialité en fournissant des services de conversion sans faille à portée de main."
      },
      {
        title: "Conversion sans besoin de logiciel",
        description: "Pour convertir votre GIF en PDF, vous n'avez besoin d'aucun logiciel. Avec PDFEquips, la conversion se fait dans le cloud pour un service rapide depuis n'importe quel appareil. Il suffit de télécharger, de convertir, de s'asseoir et de se détendre."
      }
    ]
  },
  TIFF_to_PDF: {
    title: "TIFF en PDF",
    seoTitle: "Convertir TIFF en PDF - Convertisseur gratuit",
    description: "Convertir des fichiers d'image TIFF en documents PDF",
    color: "#e45453",
    type: ".tiff",
    to: "/tiff-to-pdf",
    keywords: "TIFF en PDF, convertir TIFF en PDF, convertisseur gratuit de TIFF en PDF",
    features: [
      {
        title: "Convertisseur rapide de TIFF en PDF",
        description: "Convertissez vos images TIFF en documents PDF rapidement et efficacement. Notre outil assure un processus de conversion sans faille en quelques clics."
      },
      {
        title: "Aucun identifiant requis",
        description: "Accédez à notre plateforme sans tracas, sans besoin de fournir des identifiants. Profitez des services de conversion TIFF en PDF instantanés sans complications de connexion."
      },
      {
        title: "Conversion robuste basée sur le cloud",
        description: "Profitez d'une conversion robuste de TIFF en PDF basée sur le cloud pour un service rapide depuis n'importe quel appareil. Téléchargez simplement vos fichiers TIFF, convertissez et téléchargez vos documents PDF en toute simplicité."
      }
    ]
  },
  BMP_to_PDF: {
    title: "BMP en PDF",
    seoTitle: "Convertir BMP en PDF - Convertisseur gratuit",
    description: "Convertissez BMP en PDF gratuitement : rognez les images, supprimez les bordures, ajustez chaque page à l'image et fusionnez vos fichiers.",
    color: "#573b26",
    type: ".bmp",
    to: "/bmp-to-pdf",
    keywords: "BMP en PDF, convertir BMP en PDF, convertisseur gratuit de BMP en PDF",
    features: [
      {
        title: "Conversion rapide",
        description: "Convertissez rapidement les images BMP en documents PDF avec notre processus de conversion rapide. Obtenez vos fichiers PDF en quelques secondes."
      },
      {
        title: "Moteur robuste",
        description: "Profitez d'un moteur de conversion robuste qui garantit une conversion BMP en PDF précise et fiable à chaque fois, en maintenant la qualité et l'intégrité."
      },
      {
        title: "Traitement sécurisé",
        description: "Notre convertisseur priorise la sécurité, garantissant que toutes les conversions BMP en PDF sont traitées en toute sécurité. Vos fichiers sont protégés tout au long du processus."
      }
    ]
  },
  SVG_to_PDF: {
    title: "SVG en PDF",
    seoTitle: "Convertir SVG en PDF - Convertisseur gratuit",
    description: "Convertir des fichiers d'image SVG en documents PDF",
    color: "#ffb338",
    type: ".svg",
    to: "/svg-to-pdf",
    keywords: "SVG en PDF, convertir SVG en PDF, convertisseur gratuit de SVG en PDF",
    features: [
      {
        title: "Réorganisez les SVG",
        description: "Réorganisez facilement les images SVG avant la conversion pour personnaliser la séquence dans votre document PDF."
      },
      {
        title: "Conversion rapide",
        description: "Convertissez rapidement les images SVG en documents PDF avec notre processus de conversion rapide. Obtenez vos fichiers PDF en quelques secondes."
      },
      {
        title: "Moteur robuste",
        description: "Profitez d'un moteur de conversion robuste qui garantit une conversion SVG en PDF précise et fiable à chaque fois, en maintenant la qualité et l'intégrité."
      }
    ]
  },
  WebP_to_PDF: {
    title: "WebP en PDF",
    seoTitle: "Convertir WebP en PDF - Convertisseur gratuit",
    description: "Convertissez WebP en PDF gratuitement : rognez les images, supprimez les bordures, ajustez chaque page à l'image et fusionnez vos fichiers.",
    color: "#6fc21f",
    type: ".webp",
    to: "/webp-to-pdf",
    keywords: "WebP en PDF, convertir WebP en PDF, convertisseur gratuit de WebP en PDF",
    features: [
      {
        title: "Conversion de haute qualité",
        description: "Profitez d'une conversion de haute qualité des images WebP en documents PDF, préservant la résolution et la clarté des images."
      },
      {
        title: "Agencement facile des pages",
        description: "Disposez facilement les pages dans votre document PDF, garantissant la séquence souhaitée pour vos images WebP converties."
      },
      {
        title: "Prise en charge de plusieurs images",
        description: "Convertissez plusieurs images WebP en un seul document PDF, permettant une organisation et un partage faciles des images."
      }
    ]
  },
  HEIF_to_PDF: {
    title: "HEIF/HEIC en PDF",
    seoTitle: "Convertir HEIF/HEIC en PDF - Convertisseur gratuit",
    description: "Convertir des fichiers d'image HEIF/HEIC en documents PDF",
    color: "#c376b8",
    type: ".heif, .heic",
    to: "/heif-heic-to-pdf",
    keywords: "HEIF en PDF, HEIC en PDF, convertir HEIF en PDF, convertir HEIC en PDF, convertisseur gratuit de HEIF en PDF, convertisseur gratuit de HEIC en PDF",
    features: [
      {
        title: "Conversion de haute qualité",
        description: "Convertissez des images HEIF/HEIC en documents PDF de haute qualité, garantissant une clarté et une résolution d'image optimales."
      },
      {
        title: "Conversion par lots",
        description: "Convertissez efficacement plusieurs images HEIF/HEIC en un seul document PDF en une seule fois, économisant du temps et des efforts pour les conversions en masse."
      },
      {
        title: "Compatibilité multiplateforme",
        description: "Accédez à notre convertisseur depuis n'importe quel appareil ou plateforme pour convertir des images HEIF/HEIC en format PDF sans effort."
      }
    ]
  },
  PDF_to_JPG: {
    title: "Convertir PDF en JPG",
    seoTitle: "Convertir PDF en JPG Gratuit - Convertisseur PDF en JPEG",
    description: "Convertissez un PDF en JPG gratuitement en ligne. Transformez chaque page en image JPEG de haute qualité (72 à 600 DPI) ou extrayez les images du PDF.",
    color: "#f1c40f",
    type: ".pdf",
    to: "/pdf-to-jpg",
    keywords: "PDF en JPG, convertir PDF en JPG, convertisseur gratuit de PDF en JPG",
    features: [
      {
        title: "Outil rapide et simple pour convertir des PDF en JPG",
        description: "Glissez-déposez votre PDF dans la zone ci-dessus pour le convertir en JPG. Transformez chaque page en image JPEG ou extrayez uniquement les images intégrées au PDF, et choisissez la qualité voulue, de 72 DPI pour le web à 600 DPI pour l'impression."
      },
      {
        title: "Protection garantie des fichiers",
        description: "Notre cryptage TLS assure une sécurité constante pour vos PDF. Vos fichiers sont inaccessibles à quiconque, et nous les supprimons automatiquement de nos serveurs après la conversion pour une tranquillité d'esprit supplémentaire."
      },
      {
        title: "Conversion de haute qualité",
        description: "PDFEquips permet aux utilisateurs de transformer des PDF en fichiers JPG de haute qualité avec ses technologies de conversion avancées. Il maintient 100% de la qualité originale."
      }
    ]
  },
  PDF_to_PNG: {
    title: "PDF vers PNG",
    seoTitle: "Convertir PDF en PNG - Convertisseur gratuit",
    description: "Convertir des fichiers PDF en fichiers d'image PNG",
    color: "#3498db",
    type: ".pdf",
    to: "/pdf-to-png",
    keywords: "PDF en PNG, convertir PDF en PNG, convertisseur gratuit de PDF en PNG",
    features: [
      {
        title: "Interface conviviale",
        description: "Notre convertisseur PDF en PNG offre une interface intuitive et facile à utiliser, rendant le processus de conversion fluide pour les utilisateurs de tous niveaux."
      },
      {
        title: "Conserver la qualité de l'image",
        description: "Profitez d'images PNG haute résolution sans aucune perte de qualité. Notre convertisseur préserve la qualité originale de vos images PDF pendant le processus de conversion."
      },
      {
        title: "Conversion par lots",
        description: "Convertissez efficacement plusieurs pages ou documents PDF en images PNG en une seule fois. Gagnez du temps et des efforts avec notre fonctionnalité de conversion par lots simplifiée."
      }
    ]
  },
  PDF_to_GIF: {
    title: "PDF vers GIF",
    seoTitle: "Convertir PDF en GIF - Convertisseur gratuit",
    description: "Convertir des fichiers PDF en fichiers d'image GIF",
    color: "#636e72",
    type: ".pdf",
    to: "/pdf-to-gif",
    keywords: "PDF en GIF, convertir PDF en GIF, convertisseur gratuit de PDF en GIF",
    features: [
      {
        title: "Extraction d'images",
        description: "Extrayez des images des documents PDF et convertissez-les au format GIF, en préservant la qualité et la transparence de l'image."
      },
      {
        title: "Sortie personnalisable",
        description: "Personnalisez les paramètres de sortie de vos images GIF, y compris la résolution, la fréquence d'images et la palette de couleurs, pour répondre à vos besoins."
      },
      {
        title: "Prise en charge des documents multi-pages",
        description: "Convertissez des documents PDF multi-pages en une série d'images GIF, en conservant la séquence et l'ordre des pages pour chaque GIF."
      }
    ]
  },
  PDF_to_TIFF: {
    title: "PDF vers TIFF",
    seoTitle: "Convertir PDF en TIFF - Convertisseur gratuit",
    description: "Convertir des fichiers PDF en fichiers d'image TIFF",
    color: "#e45453",
    type: ".pdf",
    to: "/pdf-to-tiff",
    keywords: "PDF en TIFF, convertir PDF en TIFF, convertisseur gratuit de PDF en TIFF",
    features: [
      {
        title: "Conversion robuste basée sur le cloud",
        description: "Profitez d'une conversion robuste de PDF en TIFF basée sur le cloud pour un service rapide depuis n'importe quel appareil. Téléchargez simplement vos documents PDF, convertissez et téléchargez vos images TIFF sans effort."
      },
      {
        title: "Aucun identifiant requis",
        description: "Accédez à notre plateforme sans tracas, sans besoin de fournir des identifiants. Profitez des services de conversion PDF en TIFF instantanés sans complications de connexion."
      },
      {
        title: "Convertisseur rapide de PDF en TIFF",
        description: "Convertissez vos documents PDF en images TIFF rapidement et efficacement. Notre outil assure un processus de conversion sans faille en quelques clics."
      }
    ]
  },
  PDF_to_BMP: {
    title: "PDF vers BMP",
    seoTitle: "Convertir PDF en BMP - Convertisseur gratuit",
    description: "Convertir des fichiers PDF en fichiers d'image BMP",
    color: "#573b26",
    type: ".pdf",
    to: "/pdf-to-bmp",
    keywords: "PDF en BMP, convertir PDF en BMP, convertisseur gratuit de PDF en BMP",
    features: [
      {
        title: "Traitement sécurisé",
        description: "Notre convertisseur priorise la sécurité, garantissant que toutes les conversions PDF en BMP sont traitées en toute sécurité. Vos fichiers sont protégés tout au long du processus."
      },
      {
        title: "Moteur robuste",
        description: "Profitez d'un moteur de conversion robuste qui garantit une conversion PDF en BMP précise et fiable à chaque fois, en maintenant la qualité et l'intégrité."
      },
      {
        title: "Conversion rapide",
        description: "Convertissez rapidement les documents PDF en images BMP avec notre processus de conversion rapide. Obtenez vos fichiers BMP en quelques secondes."
      }
    ]
  },
  PDF_to_SVG: {
    title: "PDF vers SVG",
    seoTitle: "Convertir PDF en SVG - Convertisseur gratuit",
    description: "Convertir des fichiers PDF en fichiers d'image vectorielle SVG",
    color: "#ffb338",
    type: ".pdf",
    to: "/pdf-to-svg",
    keywords: "PDF en SVG, convertir PDF en SVG, convertisseur gratuit de PDF en SVG",
    features: [
      {
        title: "Conversion de graphiques vectoriels",
        description: "Convertissez des graphiques vectoriels PDF au format SVG pour des images évolutives et de haute qualité qui peuvent être redimensionnées sans perte de qualité."
      },
      {
        title: "Préserver le texte et les graphiques",
        description: "Maintenez le texte et les graphiques originaux de vos fichiers PDF pendant le processus de conversion pour garantir précision et fidélité."
      },
      {
        title: "Prise en charge des documents multi-pages",
        description: "Convertissez des documents PDF multi-pages en plusieurs fichiers SVG, en conservant la séquence et l'ordre des pages pour chaque image SVG."
      }
    ]
  },
  PDF_to_WebP: {
    title: "PDF vers WebP",
    seoTitle: "Convertir PDF en WebP - Convertisseur gratuit",
    description: "Convertir des fichiers PDF en fichiers d'image WebP",
    color: "#6fc21f",
    type: ".pdf",
    to: "/pdf-to-webp",
    keywords: "PDF en WebP, convertir PDF en WebP, convertisseur gratuit de PDF en WebP",
    features: [
      {
        title: "Extraction d'images",
        description: "Extrayez des images des documents PDF et convertissez-les au format WebP, en préservant la qualité et la transparence de l'image."
      },
      {
        title: "Conversion de haute qualité",
        description: "Profitez d'une conversion de haute qualité des documents PDF en images WebP, garantissant une clarté et une résolution d'image optimales."
      },
      {
        title: "Conversion par lots",
        description: "Convertissez plusieurs pages ou documents du format PDF au format WebP en une seule fois, économisant du temps et des efforts pour les conversions en masse."
      }
    ]
  },
  PDF_to_HEIF: {
    title: "PDF vers HEIF/HEIC",
    seoTitle: "Convertir PDF en HEIC en ligne gratuit - PDF en HEIF",
    description: "Convertissez un PDF en HEIC gratuitement en ligne. Transformez chaque page en image HEIC/HEIF ou extrayez les images du PDF, sans inscription.",
    color: "#c376b8",
    type: ".pdf",
    to: "/pdf-to-heif-heic",
    keywords: "PDF en HEIF, PDF en HEIC, convertir PDF en HEIF, convertir PDF en HEIC, convertisseur gratuit de PDF en HEIF, convertisseur gratuit de PDF en HEIC",
    features: [
      {
        title: "Extraction d'images",
        description: "Extrayez des images des documents PDF et convertissez-les au format HEIF/HEIC, en préservant la qualité et la transparence de l'image."
      },
      {
        title: "Conversion de haute qualité",
        description: "Profitez d'une conversion de haute qualité des fichiers PDF en images HEIF/HEIC, garantissant une clarté et une résolution d'image optimales."
      },
      {
        title: "Prise en charge de plusieurs formats",
        description: "Convertissez vos fichiers PDF au format HEIF/HEIC ainsi qu'à d'autres formats d'image pour répondre à vos préférences."
      }
    ]
  },
  Image_to_PDF: {
    title: "Image vers PDF",
    seoTitle: "Convertir des images en PDF - Convertisseur gratuit",
    description: "Convertissez images et photos en PDF gratuitement : rognez, supprimez les bordures, redressez les photos de documents et ajustez les pages.",
    color: "#3498db",
    type: "image",
    to: "/image-to-pdf",
    keywords: "image en PDF, convertir image en PDF, convertisseur gratuit d'image en PDF",
    features: [
      {
        title: "Protection garantie des fichiers",
        description: "Notre chiffrement TLS assure une sécurité constante pour vos images. Vos fichiers sont inaccessibles à quiconque et nous les supprimons automatiquement de nos serveurs après la conversion pour une tranquillité d'esprit accrue."
      },
      {
        title: "Outil rapide et simple pour convertir des images en PDF",
        description: "Il vous suffit de glisser-déposer votre fichier dans la zone désignée ci-dessus pour le convertir rapidement à partir de divers formats d'image en PDF. De plus, vous pouvez personnaliser des paramètres tels que la marge, l'orientation et la taille."
      },
      {
        title: "Conversion de haute qualité",
        description: "PDFEquips permet aux utilisateurs de transformer des images en fichiers PDF de haute qualité grâce à ses technologies avancées de conversion. Il préserve 100% de la qualité originale."
      }
    ]
  },

  PDF_to_Image: {
    title: "PDF vers Image",
    seoTitle: "Convertir des PDF en images - Convertisseur gratuit",
    description: "Convertir des documents PDF en fichiers image (JPG, PNG, BMP, TIFF, GIF, SVG, WebP, HEIF)",
    color: "#e74c3c",
    type: ".pdf",
    to: "/pdf-to-image",
    keywords: "PDF en image, convertir PDF en image, convertisseur gratuit de PDF en image",
    features: [
      {
        title: "Protection garantie des fichiers",
        description: "Notre chiffrement TLS assure une sécurité constante pour vos PDFs. Vos fichiers sont inaccessibles à quiconque et nous les supprimons automatiquement de nos serveurs après la conversion pour une tranquillité d'esprit accrue."
      },
      {
        title: "Outil rapide et simple pour convertir des PDF en images",
        description: "Il vous suffit de glisser-déposer votre fichier PDF dans la zone désignée ci-dessus pour le convertir rapidement en différents formats d'image. De plus, vous pouvez choisir le format d'image désiré et les paramètres de qualité."
      },
      {
        title: "Conversion de haute qualité",
        description: "PDFEquips permet aux utilisateurs de transformer des documents PDF en fichiers image de haute qualité grâce à ses technologies avancées de conversion. Il préserve 100% de la qualité originale."
      }
    ]
  }
}

export const tools: _tools = {
  select: "Sélectionner",
  or_drop: "ou déposer des fichiers ici",
  files: "fichiers",
  drop_files: "Déposez les fichiers ici",
};


export const downloadFile: _downloadFile = {
  titles: {
    "jpg-to-pdf": [
      "Les fichiers JPG ont été convertis en PDF !",
      "Le fichier JPG a été converti en PDF !",
    ],
    "svg-to-pdf": [
      "Les fichiers SVG ont été convertis en PDF !",
      "Le fichier SVG a été converti en PDF !",
    ],
    "png-to-pdf": [
      "Les fichiers PNG ont été convertis en PDF !",
      "Le fichier PNG a été converti en PDF !",
    ],
    "gif-to-pdf": [
      "Les fichiers GIF ont été convertis en PDF !",
      "Le fichier GIF a été converti en PDF !",
    ],
    "tiff-to-pdf": [
      "Les fichiers TIFF ont été convertis en PDF !",
      "Le fichier TIFF a été converti en PDF !",
    ],
    "bmp-to-pdf": [
      "Les fichiers BMP ont été convertis en PDF !",
      "Le fichier BMP a été converti en PDF !",
    ],
    "webp-to-pdf": [
      "Les fichiers WEBP ont été convertis en PDF !",
      "Le fichier WEBP a été converti en PDF !",
    ],
    "heif-heic-to-pdf": [
      "Les fichiers HEIF/HEIC ont été convertis en PDF !",
      "Le fichier HEIF/HEIC a été converti en PDF !",
    ],
    "pdf-to-jpg": [
      "Conversion de fichiers PDF en JPG réussie !",
      "Conversion de fichier PDF en JPG réussie !",
    ],
    "pdf-to-svg": [
      "Les fichiers PDF ont été convertis en SVG !",
      "Le fichier PDF a été converti en SVG !",
    ],
    "pdf-to-png": [
      "Les fichiers PDF ont été convertis en PNG !",
      "Le fichier PDF a été converti en PNG !",
    ],
    "pdf-to-gif": [
      "Les fichiers PDF ont été convertis en GIF !",
      "Le fichier PDF a été converti en GIF !",
    ],
    "pdf-to-tiff": [
      "Les fichiers PDF ont été convertis en TIFF !",
      "Le fichier PDF a été converti en TIFF !",
    ],
    "pdf-to-bmp": [
      "Les fichiers PDF ont été convertis en BMP !",
      "Le fichier PDF a été converti en BMP !",
    ],
    "pdf-to-webp": [
      "Les fichiers PDF ont été convertis en WEBP !",
      "Le fichier PDF a été converti en WEBP !",
    ],
    "pdf-to-heif-heic": [
      "Les fichiers PDF ont été convertis en HEIF/HEIC !",
      "Le fichier PDF a été converti en HEIF/HEIC !",
    ],
    "image-to-pdf": [
      "Les fichiers image ont été convertis en PDF !",
      "Le fichier image a été converti en PDF !",
    ],
    "pdf-to-image": [
      "Les fichiers PDF ont été convertis en images !",
      "Le fichier PDF a été converti en image !",
    ],
  },

  btnText: {
    "jpg-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "svg-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "png-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "gif-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "tiff-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "bmp-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "webp-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "heif-heic-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "pdf-to-jpg": [
      "Télécharger les fichiers JPG convertis",
      "Télécharger le fichier JPG converti",
    ],
    "pdf-to-svg": [
      "Télécharger les fichiers SVG convertis",
      "Télécharger le fichier SVG converti",
    ],
    "pdf-to-png": [
      "Télécharger les fichiers PNG convertis",
      "Télécharger le fichier PNG converti",
    ],
    "pdf-to-gif": [
      "Télécharger les fichiers GIF convertis",
      "Télécharger le fichier GIF converti",
    ],
    "pdf-to-tiff": [
      "Télécharger les fichiers TIFF convertis",
      "Télécharger le fichier TIFF converti",
    ],
    "pdf-to-bmp": [
      "Télécharger les fichiers BMP convertis",
      "Télécharger le fichier BMP converti",
    ],
    "pdf-to-webp": [
      "Télécharger les fichiers WEBP convertis",
      "Télécharger le fichier WEBP converti",
    ],
    "pdf-to-heif-heic": [
      "Télécharger les fichiers HEIF/HEIC convertis",
      "Télécharger le fichier HEIF/HEIC converti",
    ],
    "image-to-pdf": [
      "Télécharger les fichiers PDF convertis",
      "Télécharger le fichier PDF converti",
    ],
    "pdf-to-image": [
      "Télécharger les fichiers image convertis",
      "Télécharger le fichier image converti",
    ],
  },

  backTo: {
    "jpg-to-pdf": "Retour à la conversion JPG vers PDF",
    "svg-to-pdf": "Retour à la conversion SVG vers PDF",
    "png-to-pdf": "Retour à la conversion PNG vers PDF",
    "gif-to-pdf": "Retour à la conversion GIF vers PDF",
    "tiff-to-pdf": "Retour à la conversion TIFF vers PDF",
    "bmp-to-pdf": "Retour à la conversion BMP vers PDF",
    "webp-to-pdf": "Retour à la conversion WEBP vers PDF",
    "heif-heic-to-pdf": "Retour à la conversion HEIF/HEIC vers PDF",
    "pdf-to-jpg": "Retour à PDF vers JPG",
    "pdf-to-svg": "Retour à PDF vers SVG",
    "pdf-to-png": "Retour à PDF vers PNG",
    "pdf-to-gif": "Retour à PDF vers GIF",
    "pdf-to-tiff": "Retour à PDF vers TIFF",
    "pdf-to-bmp": "Retour à PDF vers BMP",
    "pdf-to-webp": "Retour à PDF vers WEBP",
    "pdf-to-heif-heic": "Retour à PDF vers HEIF/HEIC",
    "image-to-pdf": "Retour à IMAGE vers PDF",
    "pdf-to-image": "Retour à PDF vers IMAGE",
  },
  trustpilotCTA: {
    prompt: "Satisfait du résultat ?",
    cta: "Notez-nous",
    conjunction: "sur",
    platformName: "Trustpilot",
    href: "https://www.trustpilot.com/review/pdfequips.com",
  },
  shareOverlayExtra: {
    copiedText: "Copié",
    copy_link: "Copier le lien",
  },
  shareOverlay: {
    "jpg-to-pdf": {
      modalTitles: ["Partagez l'amour !", "Parlez-en à vos amis !", "Aidez-nous à grandir !"],
      modalDescription:
        "Des photos dispersées dans plusieurs fichiers JPG, combinées en un seul document facile à envoyer. Faites passer le mot.",
      shareText:
        "Combine une ou plusieurs images JPG en un seul document PDF, dans l'ordre où elles ont été ajoutées.",
      url: "https://www.pdfequips.com/jpg-to-pdf",
    },
    "svg-to-pdf": {
      modalTitles: ["Passez le mot !", "Votre voix compte !", "Rejoignez le mouvement !"],
      modalDescription:
        "Des graphiques vectoriels transformés en un PDF qui s'ouvre de la même manière sur n'importe quel appareil, sans lecteur requis.",
      shareText:
        "Convertit un graphique vectoriel SVG en PDF, en préservant ses formes et ses tracés.",
      url: "https://www.pdfequips.com/svg-to-pdf",
    },
    "png-to-pdf": {
      modalTitles: ["Faites-le savoir !", "Rejoignez notre communauté !", "Partagez votre enthousiasme !"],
      modalDescription:
        "Des captures d'écran et graphiques PNG transformés en un véritable document, prêt à envoyer ou à imprimer.",
      shareText:
        "Convertit des images PNG en un document PDF, en remplissant les zones transparentes avec un fond uni.",
      url: "https://www.pdfequips.com/png-to-pdf",
    },
    "gif-to-pdf": {
      modalTitles: ["Votre soutien compte !", "Aidez-nous à toucher plus de monde !", "Soutenez-nous en partageant !"],
      modalDescription:
        "Un moyen rapide d'intégrer un GIF dans un document que vous pouvez réellement imprimer ou archiver.",
      shareText:
        "Convertit une image GIF en un document PDF ; pour les GIF animés, une seule image est utilisée.",
      url: "https://www.pdfequips.com/gif-to-pdf",
    },
    "tiff-to-pdf": {
      modalTitles: ["Ensemble, faisons bouger les choses !", "Faites la différence — partagez !", "Faisons le buzz !"],
      modalDescription:
        "Des pages TIFF numérisées transformées en un PDF partageable, y compris les fichiers multipages.",
      shareText:
        "Convertit des images TIFF en un document PDF, y compris les fichiers TIFF multipages.",
      url: "https://www.pdfequips.com/tiff-to-pdf",
    },
    "bmp-to-pdf": {
      modalTitles: ["Aidez-nous à faire bouger les choses !", "Parlez-en à vos amis !", "Partagez l'amour !"],
      modalDescription:
        "Un ancien fichier au format BMP, transformé en quelque chose que vous pouvez envoyer sans hésitation.",
      shareText:
        "Convertit des images BMP en un document PDF.",
      url: "https://www.pdfequips.com/bmp-to-pdf",
    },
    "webp-to-pdf": {
      modalTitles: ["Passez le mot !", "Votre voix compte !", "Aidez-nous à grandir !"],
      modalDescription:
        "Des images WebP, le format enregistré par défaut par la plupart des navigateurs, converties en un document que tout le monde peut ouvrir.",
      shareText:
        "Convertit des images WebP en un document PDF.",
      url: "https://www.pdfequips.com/webp-to-pdf",
    },
    "heif-heic-to-pdf": {
      modalTitles: ["Rejoignez notre communauté !", "Rejoignez le mouvement !", "Faites-le savoir !"],
      modalDescription:
        "Des photos d'iPhone au format HEIF/HEIC, transformées en un PDF qui s'ouvre partout, sans application de conversion préalable.",
      shareText:
        "Convertit les photos HEIF/HEIC, le format utilisé par de nombreux iPhone, en un document PDF.",
      url: "https://www.pdfequips.com/heif-heic-to-pdf",
    },
    "pdf-to-jpg": {
      modalTitles: ["Partagez votre enthousiasme !", "Votre soutien compte !", "Aidez-nous à toucher plus de monde !"],
      modalDescription:
        "Chaque page d'un PDF exportée sous forme d'image JPG distincte — pratique pour les aperçus, les vignettes ou le partage d'une seule page.",
      shareText:
        "Convertit chaque page d'un PDF en une image JPG distincte.",
      url: "https://www.pdfequips.com/pdf-to-jpg",
    },
    "pdf-to-svg": {
      modalTitles: ["Soutenez-nous en partageant !", "Ensemble, faisons bouger les choses !", "Parlez-en à vos amis !"],
      modalDescription:
        "Des pages PDF reconstruites sous forme de graphiques vectoriels vectorisables, utiles pour les outils de conception nécessitant un fichier SVG.",
      shareText:
        "Convertit chaque page d'un PDF en une image vectorielle SVG modifiable.",
      url: "https://www.pdfequips.com/pdf-to-svg",
    },
    "pdf-to-png": {
      modalTitles: ["Faites la différence — partagez !", "Passez le mot !", "Rejoignez notre communauté !"],
      modalDescription:
        "Des pages PDF exportées au format PNG, avec la gestion de la transparence intacte lorsque la source le permet.",
      shareText:
        "Convertit chaque page d'un PDF en une image PNG distincte.",
      url: "https://www.pdfequips.com/pdf-to-png",
    },
    "pdf-to-gif": {
      modalTitles: ["Faisons le buzz !", "Votre voix compte !", "Partagez l'amour !"],
      modalDescription:
        "Des pages PDF transformées en images GIF individuelles, une par page.",
      shareText:
        "Convertit chaque page d'un PDF en une image GIF distincte.",
      url: "https://www.pdfequips.com/pdf-to-gif",
    },
    "pdf-to-tiff": {
      modalTitles: ["Aidez-nous à faire bouger les choses !", "Faites-le savoir !", "Rejoignez le mouvement !"],
      modalDescription:
        "Un PDF exporté au format TIFF, le format attendu par la plupart des processus de numérisation et d'impression.",
      shareText:
        "Convertit un PDF en un fichier TIFF, en combinant ses pages dans une ou plusieurs images.",
      url: "https://www.pdfequips.com/pdf-to-tiff",
    },
    "pdf-to-bmp": {
      modalTitles: ["Parlez-en à vos amis !", "Votre soutien compte !", "Aidez-nous à grandir !"],
      modalDescription:
        "Des pages PDF exportées en images BMP simples, un fichier par page.",
      shareText:
        "Convertit chaque page d'un PDF en une image BMP distincte.",
      url: "https://www.pdfequips.com/pdf-to-bmp",
    },
    "pdf-to-webp": {
      modalTitles: ["Partagez votre enthousiasme !", "Passez le mot !", "Soutenez-nous en partageant !"],
      modalDescription:
        "Des pages PDF exportées sous forme d'images WebP — des fichiers plus légers avec le même contenu.",
      shareText:
        "Convertit chaque page d'un PDF en une image WebP distincte.",
      url: "https://www.pdfequips.com/pdf-to-webp",
    },
    "pdf-to-heif-heic": {
      modalTitles: ["Rejoignez notre communauté !", "Ensemble, faisons bouger les choses !", "Aidez-nous à toucher plus de monde !"],
      modalDescription:
        "Des pages PDF exportées au format HEIF/HEIC utilisé par de nombreux iPhone, prêtes à être glissées dans Photos.",
      shareText:
        "Convertit chaque page d'un PDF en une image HEIF/HEIC, le format utilisé par de nombreux iPhone.",
      url: "https://www.pdfequips.com/pdf-to-heif-heic",
    },
    "image-to-pdf": {
      modalTitles: ["Votre voix compte !", "Faisons le buzz !", "Faites la différence — partagez !"],
      modalDescription:
        "N'importe quel mélange de formats d'images, combiné en un seul PDF — pas besoin de les convertir séparément auparavant.",
      shareText:
        "Combine une ou plusieurs images, dans des formats courants comme JPG et PNG, en un seul document PDF.",
      url: "https://www.pdfequips.com/image-to-pdf",
    },
    "pdf-to-image": {
      modalTitles: ["Partagez l'amour !", "Rejoignez le mouvement !", "Faites-le savoir !"],
      modalDescription:
        "Chaque page d'un PDF exportée dans son propre fichier image — choisissez le format qui convient à vos besoins.",
      shareText:
        "Convertit chaque page d'un PDF en un fichier image distinct.",
      url: "https://www.pdfequips.com/pdf-to-image",
    },
  },
  premiumToast: {
    variants: [
      {
        message: "Vous voulez de meilleurs résultats ? Essayez Premium pour un formatage et une précision supérieurs !",
        actionButton: "Essayer Premium",
      },
      {
        message: "Vous préférez une expérience sans publicité ? Premium supprime entièrement les publicités.",
        actionButton: "Passer à Premium",
      },
    ],
  },
};




export const edit_page: _edit_page = {
  edit_page_titles: {
    jpg_to_pdf: "Options de conversion JPG vers PDF",
    png_to_pdf: "Options de conversion PNG vers PDF",
    gif_to_pdf: "Options de conversion GIF vers PDF",
    tiff_to_pdf: "Options de conversion TIFF vers PDF",
    bmp_to_pdf: "Options de conversion BMP vers PDF",
    svg_to_pdf: "Options de conversion SVG vers PDF",
    webp_to_pdf: "Options de conversion WebP vers PDF",
    heif_heic_to_pdf: "Options de conversion HEIF/HEIC vers PDF",
    pdf_to_jpg: "Options de conversion de PDF en JPG",
    pdf_to_svg: "Options de conversion de PDF en SVG",
    pdf_to_png: "Options de conversion de PDF en PNG",
    pdf_to_gif: "Options de conversion de PDF en GIF",
    pdf_to_tiff: "Options de conversion de PDF en TIFF",
    pdf_to_bmp: "Options de conversion de PDF en BMP",
    pdf_to_webp: "Options de conversion de PDF en WebP",
    pdf_to_heif_heic: "Options de conversion de PDF en HEIF/HEIC",
    image_to_pdf: "Options de conversion d'IMAGE en PDF",
    pdf_to_image: "Options de conversion de PDF en IMAGE",
  },
  loader_text: "Veuillez patienter...",
  add_more_button: "Ajouter plus de fichiers",
  action_buttons: {
    jpg_to_pdf: "Convertir en PDF",
    png_to_pdf: "Convertir en PDF",
    gif_to_pdf: "Convertir en PDF",
    tiff_to_pdf: "Convertir en PDF",
    bmp_to_pdf: "Convertir en PDF",
    svg_to_pdf: "Convertir en PDF",
    webp_to_pdf: "Convertir en PDF",
    heif_heic_to_pdf: "Convertir en PDF",
    pdf_to_jpg: "Convertir en JPG",
    pdf_to_svg: "Convertir en SVG",
    pdf_to_png: "Convertir en PNG",
    pdf_to_gif: "Convertir en GIF",
    pdf_to_tiff: "Convertir en TIFF",
    pdf_to_bmp: "Convertir en BMP",
    pdf_to_webp: "Convertir en WebP",
    pdf_to_heif_heic: "Convertir en HEIF/HEIC",
    image_to_pdf: "Convertir en PDF",
    pdf_to_image: "Convertir en IMAGE",
  },
  pages: "pages",
  page: "page",
  options_content: {
    image_to_pdf: {
      info: "Sélectionnez dans le menu déroulant le format d'image auquel vous souhaitez convertir :",
      placeholder: "Sélectionnez le format d'image..."
    }
  },
  cta: "Voir les offres",
  cropContent: {
    crop: "Rogner",
    title: "Rogner l'image",
    trim: "Supprimer les bordures",
    reset: "Réinitialiser",
    cancel: "Annuler",
    apply: "Appliquer",
    apply_all: "Appliquer à toutes les images",
    premium_hint: "Appliquer un même recadrage à toutes les images est une fonction premium.",
    no_border: "Aucune bordure à supprimer.",
    view_plans: "Voir les offres",
    detect: "Détecter le document",
    detecting: "Détection...",
    not_found: "Aucune page trouvée. Faites glisser les coins sur la page.",
    detect_premium: "La détection automatique des documents est une fonction premium.",
    detect_failed: "La détection a échoué. Veuillez réessayer.",
    rect_mode: "Rognage rectangulaire",
    no_tokens: "Jetons IA insuffisants : il vous en faut environ {n} de plus.",
    recharge_link: "Recharger les jetons IA",
    tokens_used: "{n} jetons IA utilisés.",
  },
  imageToPDFOptionsContent: {
    page_orientation: "Orientation de la page",
    portrait: "Portrait",
    landscape: "Paysage",
    page_size: "Taille de la page",
    page_size_fit: "Identique à l'image",
    page_size_fit_hint: "Chaque page prend la taille de son image, sans espace blanc autour.",
    margins: "Marges",
    margins_none: "Aucune",
    margins_small: "Petite",
    margins_medium: "Moyenne",
    margins_large: "Grande",
    merge_all: "Fusionner toutes les images en un seul fichier PDF",
  },
  pdfToImageOptionsContent: {
    conversion_mode: "Mode de conversion",
    mode_page_title: "Page en {format}",
    mode_page_description: "Chaque page de ce PDF sera convertie en fichier {format}. {count} {format} seront créés.",
    mode_page_description_generic: "Chaque page de ce PDF sera convertie en fichier {format}.",
    mode_extract_title: "Extraire les images",
    mode_extract_description: "Toutes les images intégrées dans le PDF seront extraites en images {format}.",
    image_quality: "Qualité d'image",
    quality_low: "Basse (72 DPI)",
    quality_medium: "Moyenne (150 DPI)",
    quality_high: "Haute (300 DPI)",
    quality_very_high: "Très haute (600 DPI)",
    quality_low_hint: "Taille de fichier réduite, adapté à l'affichage web.",
    quality_medium_hint: "Équilibre entre qualité et taille. Recommandé pour la plupart des usages.",
    quality_high_hint: "Haute qualité, adapté à l'impression.",
    quality_very_high_hint: "Qualité maximale, taille de fichier la plus grande. Idéal pour l'impression professionnelle.",
  },
  pdfToGifContent: {
    dimensions: "Dimensions",
    width: "Largeur",
    height: "Hauteur",
    width_placeholder: "Auto",
    height_placeholder: "Auto",
    fit_mode: "Mode de redimensionnement",
    fit_max: "Maximum",
    fit_max_description:
      "Redimensionne l'image pour tenir dans les dimensions sans augmenter la taille si elle est plus petite.",
    fit_crop: "Rogner",
    fit_crop_description:
      "Redimensionne l'image pour remplir les dimensions et rogne l'excès.",
    fit_scale: "Échelle",
    fit_scale_description:
      "Applique les dimensions exactes en mettant l'image à l'échelle.",
    pages: "Pages",
    pages_placeholder: "Toutes les pages",
    pages_hint: "ex., 1-3 ou 1,2,3",
    strip_metadata: "Supprimer les métadonnées",
  },
  pdfToGifFileCard: {
    loading: "Chargement des pages...",
    page: "Page",
    delay: "Délai",
    delay_seconds: "s",
    enable_page: "Activer la page",
    disable_page: "Désactiver la page",
    remove_file: "Supprimer le fichier",
    drag_to_reorder: "Glisser pour réorganiser",
    all_pages_disabled_warning:
      "Toutes les pages sont désactivées. Activez au moins une page pour créer un GIF.",
    settings: "Paramètres",
    hide_settings: "Masquer les paramètres",
    select_file: "Sélectionner le fichier à modifier",
    files_count: "fichiers",
    optionsContent: {
      dimensions: "Dimensions",
      width: "Largeur",
      height: "Hauteur",
      width_placeholder: "Auto",
      height_placeholder: "Auto",
      fit_mode: "Mode d'ajustement",
      fit_max: "Maximum (Conserver les proportions)",
      fit_max_description:
        "Redimensionne pour s'adapter aux dimensions tout en conservant les proportions.",
      fit_crop: "Rogner (Remplir et couper)",
      fit_crop_description:
        "Remplit les dimensions et rogne l'excédent pour conserver les proportions.",
      fit_scale: "Étirer (Déformer)",
      fit_scale_description:
        "Étire aux dimensions exactes, peut déformer l'image.",
      strip_metadata: "Supprimer les métadonnées",
    }
  },
  fileNameInput: {
    label: "Nom du fichier de sortie (facultatif)",
    placeholder: "Saisir le nom du fichier",
    helperText: "Ce sera le nom du document qui sera téléchargé.",
  },
};



export const footer: _footer = {
  brand: "PDFEquips",
  terms: "conditions",
  conditions: "conditions d'utilisation",
  privacy_policy: "politique de confidentialité",
};

// errors.fr.ts
// Location: src/content/fr/errors.ts
/**
 * French translation of error messages.
 */

export const errors = {
  // ============ ERREURS DE FICHIER ============
  EMPTY_FILE: {
    message: "Le fichier est vide. Veuillez choisir un fichier valide.",
    code: "EMPTY_FILE",
  },
  FILE_TOO_LARGE: {
    message:
      "Le fichier est trop volumineux. Veuillez choisir un fichier plus petit ou utiliser notre outil de compression PDF pour réduire la taille.",
    code: "FILE_TOO_LARGE",
  },
  FILE_CORRUPT: {
    message:
      "Le fichier est corrompu et ne peut pas être traité. Veuillez choisir un fichier valide.",
    code: "FILE_CORRUPT",
  },
  FILE_NOT_FOUND: {
    message: "Le fichier demandé n'a pas été trouvé. Veuillez réessayer de le télécharger.",
    code: "FILE_NOT_FOUND",
  },
  NO_FILES_PROVIDED: {
    message: "Aucun fichier n'a été fourni. Veuillez sélectionner au moins un fichier.",
    code: "NO_FILES_PROVIDED",
  },
  NO_FILES_SELECTED: {
    message: "Aucun fichier sélectionné. Veuillez sélectionner au moins un fichier.",
    code: "NO_FILES_SELECTED",
  },
  NOT_SUPPORTED_TYPE: {
    message: "Ce type de fichier n'est pas pris en charge. Veuillez choisir un format de fichier valide.",
    code: "NOT_SUPPORTED_TYPE",
  },

  // ============ LIMITES DE TÉLÉCHARGEMENT ============
  MAX_FILES_EXCEEDED: {
    message:
      "Vous avez dépassé le nombre maximum de fichiers autorisés. Veuillez supprimer certains fichiers et réessayer.",
    code: "MAX_FILES_EXCEEDED",
  },
  ERR_UPLOAD_COUNT: {
    message: "Vous avez dépassé le nombre maximum de fichiers autorisés.",
    code: "ERR_UPLOAD_COUNT",
  },
  MAX_PAGES_EXCEEDED: {
    message: "Le PDF dépasse la limite maximale de pages. Mettez à niveau votre plan pour des limites plus élevées.",
    code: "MAX_PAGES_EXCEEDED",
  },
  MAX_IMAGES_EXCEEDED: {
    message:
      "Vous pouvez convertir jusqu'à 15 images à la fois. Mettez à niveau votre plan pour convertir plus d'images.",
    code: "MAX_IMAGES_EXCEEDED",
  },
  IMAGE_TOO_LARGE: {
    message:
      "Une ou plusieurs images dépassent la limite de taille. Mettez à niveau votre plan pour télécharger des images plus grandes.",
    code: "IMAGE_TOO_LARGE",
  },
  TOTAL_SIZE_EXCEEDED: {
    message:
      "La taille totale du téléchargement dépasse la limite autorisée. Mettez à niveau votre plan pour des limites plus élevées.",
    code: "TOTAL_SIZE_EXCEEDED",
  },
  TOO_MANY_FRAMES: {
    message: "Trop d'images pour l'animation GIF. Veuillez réduire le nombre de pages activées.",
    code: "TOO_MANY_FRAMES",
  },

  // ============ ERREURS PDF ============
  PASSWORD_REQUIRED: {
    message: "Ce PDF est protégé par mot de passe. Veuillez entrer le mot de passe.",
    code: "PASSWORD_REQUIRED",
  },
  INCORRECT_PASSWORD: {
    message: "Le mot de passe que vous avez entré est incorrect.",
    code: "INCORRECT_PASSWORD",
  },
  MISSING_FONTS: {
    message:
      "Le fichier contient des polices manquantes et ne peut pas être traité. Veuillez vous assurer que toutes les polices sont intégrées dans le PDF.",
    code: "MISSING_FONTS",
  },
  INVALID_IMAGE_DATA: {
    message:
      "Le fichier contient des données d'image invalides. Veuillez vous assurer que toutes les images sont correctement formatées.",
    code: "INVALID_IMAGE_DATA",
  },
  SECURITY_RISK: {
    message:
      "Le fichier contient un risque de sécurité et ne peut pas être traité. Veuillez choisir un fichier valide.",
    code: "SECURITY_RISK",
  },

  // ============ ERREURS DE FORMAT/OPTIONS ============
  FORMAT_REQUIRED: {
    message: "Veuillez sélectionner un format de sortie.",
    code: "FORMAT_REQUIRED",
  },
  INVALID_FORMAT: {
    message: "Le format sélectionné n'est pas pris en charge.",
    code: "INVALID_FORMAT",
  },
  INVALID_INPUT: {
    message: "Entrée invalide fournie. Veuillez vérifier vos paramètres et réessayer.",
    code: "INVALID_INPUT",
  },
  INVALID_MODE: {
    message: "Mode de conversion sélectionné invalide.",
    code: "INVALID_MODE",
  },
  INVALID_QUALITY: {
    message: "Paramètre de qualité invalide. Veuillez sélectionner une option de qualité valide.",
    code: "INVALID_QUALITY",
  },
  INVALID_FIT_MODE: {
    message: "Mode d'ajustement invalide. Veuillez sélectionner max, crop ou scale.",
    code: "INVALID_FIT_MODE",
  },
  INVALID_DIMENSION: {
    message: "Valeur de dimension invalide. La largeur et la hauteur doivent être des nombres positifs.",
    code: "INVALID_DIMENSION",
  },
  DIMENSION_TOO_LARGE: {
    message: "Dimension trop grande. Le maximum autorisé est de 4096 pixels.",
    code: "DIMENSION_TOO_LARGE",
  },
  INVALID_PAGE_NUMBER: {
    message: "Numéro de page invalide. Les numéros de page doivent être des entiers positifs.",
    code: "INVALID_PAGE_NUMBER",
  },
  INVALID_DELAY: {
    message: "Valeur de délai invalide. Le délai doit être d'au moins 0,1 seconde.",
    code: "INVALID_DELAY",
  },
  DELAY_TOO_LONG: {
    message: "Délai trop long. Le délai maximum est de 60 secondes par image.",
    code: "DELAY_TOO_LONG",
  },

  // ============ ERREURS DE CONVERSION ============
  CONVERSION_ERROR: {
    message: "Une erreur s'est produite lors de la conversion. Veuillez réessayer.",
    code: "CONVERSION_ERROR",
  },
  INTERNAL_ERROR: {
    message: "Une erreur interne du serveur s'est produite. Veuillez réessayer plus tard.",
    code: "INTERNAL_ERROR",
  },
  PERMISSION_ERROR: {
    message: "Permission refusée. Veuillez vérifier les permissions du fichier et réessayer.",
    code: "PERMISSION_ERROR",
  },

  // ============ LIMITES D'UTILISATION ============
  MAX_DAILY_USAGE: {
    message:
      "Vous avez atteint votre limite d'utilisation quotidienne. Veuillez mettre à niveau votre plan pour continuer.",
    code: "MAX_DAILY_USAGE",
  },

  // ============ ERREURS RÉSEAU ============
  ERR_NETWORK: {
    message:
      "Une erreur réseau s'est produite. Veuillez vérifier votre connexion Internet et réessayer.",
    code: "ERR_NETWORK",
  },

  // ============ ERREUR INCONNUE ============
  UNKNOWN_ERROR: {
    message:
      "Une erreur inconnue s'est produite. Veuillez réessayer plus tard ou contacter le support.",
    code: "UNKNOWN_ERROR",
  },
};

export const adBlockerContent: adBlockerContentType = {
  title: "Bloqueur de publicités détecté",
  description: "Nous avons remarqué que vous utilisez un bloqueur de publicités. Désactivez-le ou passez à premium pour une expérience sans pubs !",
  reloadPage: "Recharger la page",
  upgradeToPremium: "Passer à Premium"
};