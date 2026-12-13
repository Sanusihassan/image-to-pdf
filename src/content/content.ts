export type toType = "/jpg-to-pdf" |
  "/svg-to-pdf" |
  "/png-to-pdf" |
  "/gif-to-pdf" |
  "/tiff-to-pdf" |
  "/bmp-to-pdf" |
  "/webp-to-pdf" |
  "/heif-heic-to-pdf" |
  "/pdf-to-jpg" |
  "/pdf-to-svg" |
  "/pdf-to-png" |
  "/pdf-to-gif" |
  "/pdf-to-tiff" |
  "/pdf-to-bmp" |
  "/pdf-to-webp" |
  "/pdf-to-heif-heic" | "/image-to-pdf" | "/pdf-to-image";
export type ToolType = {
  title: string;
  seoTitle: string;
  description: string;
  color: string;
  type: string;
  to: toType;
  keywords: string;
  features: {
    title: string;
    description: string;
  }[]
};

type Tool = {
  JPG_to_PDF: ToolType;
  PNG_to_PDF: ToolType;
  GIF_to_PDF: ToolType;
  TIFF_to_PDF: ToolType;
  BMP_to_PDF: ToolType;
  SVG_to_PDF: ToolType;
  WebP_to_PDF: ToolType;
  HEIF_to_PDF: ToolType;
  PDF_to_JPG: ToolType;
  PDF_to_PNG: ToolType;
  PDF_to_GIF: ToolType;
  PDF_to_TIFF: ToolType;
  PDF_to_BMP: ToolType;
  PDF_to_SVG: ToolType;
  PDF_to_WebP: ToolType;
  PDF_to_HEIF: ToolType;
  Image_to_PDF: ToolType;
  PDF_to_Image: ToolType;
};

// please give me hindi version of this:
export const tool: Tool = {
  JPG_to_PDF: {
    title: "JPG to PDF",
    seoTitle: "Convert JPG to PDF Online - Free Converter",
    description: "Convert JPG to PDF online for free. Crop images, trim borders, fit each page to the image and merge several files into one PDF. No sign-up.",
    color: "#f1c40f",
    type: ".jpg",
    to: "/jpg-to-pdf",
    keywords: "Convert JPG to PDF, JPG to PDF converter, JPG to PDF online, free JPG to PDF, JPG image to PDF, convert images to PDF",
    features: [
      {
        title: "Guaranteed protection for files",
        description: "Our TLS encryption ensures constant security for your JPEGs. Your files are inaccessible to anyone, and we automatically delete them from our servers after conversion for added peace of mind."
      },
      {
        title: "Fast and simple tool to convert JPG to PDF",
        description: "Simply drag and drop your file into the designated area above to quickly convert it from JPG to PDF. Additionally, you can customize settings such as margin, orientation, and size."
      },
      {
        title: "High-quality conversion",
        description: "PDFEquips allows users to transform images into high-quality PDF files with its advanced conversion technologies. It maintains 100% of the original quality."
      }
    ]
  },
  PNG_to_PDF: {
    title: "PNG to PDF",
    seoTitle: "PNG to PDF Converter - Convert PNG to PDF Online Free",
    description: "Convert PNG to PDF online for free. Crop images, trim borders, fit each page to the image and merge several files into one PDF. No sign-up.",
    color: "#3498db",
    type: ".png",
    to: "/png-to-pdf",
    keywords: "Convert PNG to PDF, PNG to PDF converter, PNG to PDF online, free PNG to PDF, PNG image to PDF, convert images to PDF",
    features: [
      {
        title: "We prioritize your privacy",
        description: "No one sees your files but you—as it should be. PDFEquips Uses TLS encryption for security in all file transfers. All files are processed automatically."
      },
      {
        title: "Keep the original resolution for PNG files",
        description: "You can convert PNG images to PDF files, effectively reducing the size of the PNG images. With the advanced PDF conversion technologies from PDFEquips, the original resolution of the PNG images is preserved, ensuring no loss of quality at all."
      },
      {
        title: "Conversion without the need for software",
        description: "To convert your PNG to PDF, you don't need any software. With PDFEquips, the conversion happens in the cloud for quick service from any device. Just upload, convert, sit back and relax."
      }
    ]
  },
  GIF_to_PDF: {
    title: "GIF to PDF",
    seoTitle: "GIF to PDF Converter - Convert GIF to PDF Online Free",
    description: "Convert GIF to PDF online for free. Combine one or more GIF images into a single PDF, reorder them, and set page size, orientation and margins. No sign-up.",
    color: "#636e72",
    type: ".gif",
    to: "/gif-to-pdf",
    keywords: "Convert GIF to PDF, GIF to PDF converter, GIF to PDF online, free GIF to PDF, GIF image to PDF, convert images to PDF",
    features: [
      {
        title: "Fast GIF to PDF Converter",
        description: "With this useful tool, transforming a GIF image into a PDF document only takes a few seconds. Simply upload your animated GIF image, customize the output settings, and save your file. It's fast, convenient, and completely free."
      },
      {
        title: "No need to log in",
        description: "Access our platform without login complications. We respect your time and privacy by providing seamless conversion services at your fingertips."
      },
      {
        title: "Conversion without the need for software",
        description: "To convert your GIF to PDF, you don't need any software. With PDFEquips, the conversion happens in the cloud for quick service from any device. Just upload, convert, sit back, and relax."
      }
    ]
  },
  TIFF_to_PDF: {
    title: "TIFF to PDF",
    seoTitle: "TIFF to PDF Converter - Convert TIFF to PDF Online Free",
    description: "Convert TIFF to PDF online for free. Combine one or more TIFF images into a single PDF and set the page size, orientation and margins. No sign-up.",
    color: "#e45453",
    type: ".tiff",
    to: "/tiff-to-pdf",
    keywords: "Convert TIFF to PDF, TIFF to PDF converter, TIFF to PDF online, free TIFF to PDF, TIFF image to PDF, convert images to PDF",
    features: [
      {
        title: "Fast TIFF to PDF Converter",
        description: "Convert your TIFF images into PDF documents quickly and efficiently. Our tool ensures a seamless conversion process in just a few clicks."
      },
      {
        title: "No Login Required",
        description: "Access our platform hassle-free without the need for any login credentials. Enjoy instant TIFF to PDF conversion services without any login complications."
      },
      {
        title: "Robust Cloud-Based Conversion",
        description: "Experience robust cloud-based TIFF to PDF conversion for rapid service from any device. Simply upload your TIFF files, convert, and download your PDF documents effortlessly."
      }
    ]
  },
  BMP_to_PDF: {
    title: "BMP to PDF",
    seoTitle: "BMP to PDF Converter - Convert BMP to PDF Online Free",
    description: "Convert BMP to PDF online for free. Crop images, trim borders, fit each page to the image and merge several files into one PDF. No sign-up.",
    color: "#573b26",
    type: ".bmp",
    to: "/bmp-to-pdf",
    keywords: "Convert BMP to PDF, BMP to PDF converter, BMP to PDF online, free BMP to PDF, BMP image to PDF, convert images to PDF",
    features: [
      {
        title: "Fast Conversion",
        description: "Quickly convert BMP images to PDF documents with our fast conversion process. Get your PDF files ready in seconds."
      },
      {
        title: "Robust Engine",
        description: "Experience a robust conversion engine that ensures accurate and reliable BMP to PDF conversion every time, maintaining quality and integrity."
      },
      {
        title: "Secure Processing",
        description: "Our converter prioritizes security, ensuring all BMP to PDF conversions are processed securely. Your files are protected throughout the process."
      }
    ]
  },
  SVG_to_PDF: {
    title: "SVG to PDF",
    seoTitle: "SVG to PDF Converter - Convert SVG to PDF Online Free",
    description: "Convert SVG to PDF online for free. Combine one or more SVG images into a single PDF and set the page size, orientation and margins. No sign-up.",
    color: "#ffb338",
    type: ".svg",
    to: "/svg-to-pdf",
    keywords: "Convert SVG to PDF, SVG to PDF converter, SVG to PDF online, free SVG to PDF, SVG image to PDF, convert images to PDF",
    features: [
      {
        title: "Reorder SVGs",
        description: "Easily reorder SVG images before conversion to customize the sequence in your PDF document."
      },
      {
        title: "Fast Conversion",
        description: "Quickly convert SVG images to PDF documents with our fast conversion process. Get your PDF files ready in seconds."
      },
      {
        title: "Robust Engine",
        description: "Experience a robust conversion engine that ensures accurate and reliable SVG to PDF conversion every time, maintaining quality and integrity."
      }
    ]
  },
  WebP_to_PDF: {
    title: "WebP to PDF",
    seoTitle: "WebP to PDF Converter - Convert WebP to PDF Online Free",
    description: "Convert WebP to PDF online for free. Crop images, trim borders, fit each page to the image and merge several files into one PDF. No sign-up.",
    color: "#6fc21f",
    type: ".webp",
    to: "/webp-to-pdf",
    keywords: "Convert WebP to PDF, WebP to PDF converter, WebP to PDF online, free WebP to PDF, WebP image to PDF, convert images to PDF",
    features: [
      {
        title: "High-Quality Conversion",
        description: "Experience high-quality conversion of WebP images to PDF documents, preserving image resolution and clarity."
      },
      {
        title: "Easily Arrange Pages",
        description: "Arrange the order of pages in your PDF document with ease, ensuring the desired sequence for your converted WebP images."
      },
      {
        title: "Multi-Image Support",
        description: "Convert multiple WebP images into a single PDF document, allowing for easy organization and sharing of images."
      }
    ]
  },
  HEIF_to_PDF: {
    title: "HEIF/HEIC to PDF",
    seoTitle: "Convert HEIF to PDF Online - Free Converter",
    description: "Convert HEIF/HEIC image files to PDF documents",
    color: "#c376b8",
    type: ".heif, .heic",
    to: "/heif-heic-to-pdf",
    keywords: "Convert HEIF to PDF, HEIF to PDF converter, HEIF to PDF online, free HEIF to PDF, HEIF image to PDF, convert images to PDF, Convert HEIC to PDF, HEIC to PDF converter, HEIC to PDF online, free HEIC to PDF, HEIC image to PDF",
    features: [
      {
        title: "High-Quality Conversion",
        description: "Convert HEIF/HEIC images to PDF documents with high quality, ensuring optimal image clarity and resolution."
      },
      {
        title: "Batch Conversion",
        description: "Efficiently convert multiple HEIF/HEIC images into a single PDF document in one go, saving time and effort for bulk conversions."
      },
      {
        title: "Cross-Platform Compatibility",
        description: "Access our converter from any device or platform to convert HEIF/HEIC images to PDF format seamlessly."
      }
    ]
  },
  PDF_to_JPG: {
    title: "PDF to JPG",
    seoTitle: "PDF to JPG Converter - Convert PDF to JPEG Free Online",
    description: "Convert PDF to JPG online for free. Turn every page into a high-quality JPEG (72 to 600 DPI) or extract the images inside your PDF. No sign-up needed.",
    color: "#f1c40f",
    type: ".pdf",
    to: "/pdf-to-jpg",
    keywords: "Convert PDF to JPG, PDF to JPG converter, PDF to JPG online, free PDF to JPG, PDF document to JPG, convert PDF to image",
    features: [
      {
        title: "Fast and simple tool to convert PDF to JPG",
        description: "Drag and drop your PDF into the area above to convert it to JPG. Turn every page into its own JPEG image, or extract only the images embedded in the PDF, and pick the quality you need, from 72 DPI for the web to 600 DPI for print."
      },
      {
        title: "Guaranteed protection for files",
        description: "Our TLS encryption ensures constant security for your PDFs. Your files are inaccessible to anyone, and we automatically delete them from our servers after conversion for added peace of mind."
      },
      {
        title: "High-quality conversion",
        description: "PDFEquips allows users to transform PDFs into high-quality JPG files with its advanced conversion technologies. It maintains 100% of the original quality."
      }
    ]
  },
  PDF_to_PNG: {
    title: "PDF to PNG",
    seoTitle: "PDF to PNG Converter - Convert PDF to PNG Online Free",
    description: "Convert PDF to PNG online for free. Turn every page into a high-quality PNG image (72 to 600 DPI) or extract the images inside your PDF. No sign-up.",
    color: "#3498db",
    type: ".pdf",
    to: "/pdf-to-png",
    keywords: "Convert PDF to PNG, PDF to PNG converter, PDF to PNG online, free PDF to PNG, PDF document to PNG, convert PDF to image",
    features: [
      {
        title: "User-Friendly Interface",
        description: "Our PDF-to-PNG converter boasts an intuitive and easy-to-use interface, making the conversion process seamless for users of all skill levels."
      },
      {
        title: "Retain Image Quality",
        description: "Enjoy high-resolution PNG images without any loss in quality. Our converter preserves the original quality of your PDF images during the conversion process."
      },
      {
        title: "Batch Conversion",
        description: "Efficiently convert multiple PDF pages or documents into PNG images in one go. Save time and effort with our streamlined batch conversion feature."
      }
    ]
  },
  PDF_to_GIF: {
    title: "PDF to GIF",
    seoTitle: "Convert PDF to GIF - Free Online Tool",
    description: "Convert PDF files to GIF image files",
    color: "#636e72",
    type: ".pdf",
    to: "/pdf-to-gif",
    keywords: "Convert PDF to GIF, PDF to GIF converter, PDF to GIF online, free PDF to GIF, PDF document to GIF, convert PDF to image",
    features: [
      {
        title: "Image Extraction",
        description: "Extract images from PDF documents and convert them to GIF format, preserving image quality and transparency."
      },
      {
        title: "Customizable Output",
        description: "Customize the output settings for your GIF images, including resolution, frame rate, and color palette, to suit your needs."
      },
      {
        title: "Multi-Page Support",
        description: "Convert multi-page PDF documents into a series of GIF images, maintaining the sequence and order of pages for each GIF."
      }
    ]
  },
  PDF_to_TIFF: {
    title: "PDF to TIFF",
    seoTitle: "Convert PDF to TIFF - Free Online Tool",
    description: "Convert PDF files to TIFF image files",
    color: "#e45453",
    type: ".pdf",
    to: "/pdf-to-tiff",
    keywords: "Convert PDF to TIFF, PDF to TIFF converter, PDF to TIFF online, free PDF to TIFF, PDF document to TIFF, convert PDF to image",
    features: [
      {
        title: "Robust Cloud-Based Conversion",
        description: "Experience robust cloud-based PDF to TIFF conversion for rapid service from any device. Simply upload your PDF documents, convert, and download your TIFF images effortlessly."
      },
      {
        title: "No Login Required",
        description: "Access our platform hassle-free without the need for any login credentials. Enjoy instant PDF to TIFF conversion services without any login complications."
      },
      {
        title: "Fast PDF to TIFF Converter",
        description: "Convert your PDF documents into TIFF images quickly and efficiently. Our tool ensures a seamless conversion process in just a few clicks."
      }
    ]
  },
  PDF_to_BMP: {
    title: "PDF to BMP",
    seoTitle: "Convert PDF to BMP - Free Online Tool",
    description: "Convert PDF files to BMP image files",
    color: "#573b26",
    type: ".pdf",
    to: "/pdf-to-bmp",
    keywords: "Convert PDF to BMP, PDF to BMP converter, PDF to BMP online, free PDF to BMP, PDF document to BMP, convert PDF to image",
    features: [
      {
        title: "Secure Processing",
        description: "Our converter prioritizes security, ensuring all PDF to BMP conversions are processed securely. Your files are protected throughout the process."
      },
      {
        title: "Robust Engine",
        description: "Experience a robust conversion engine that ensures accurate and reliable PDF to BMP conversion every time, maintaining quality and integrity."
      },
      {
        title: "Fast Conversion",
        description: "Quickly convert PDF documents to BMP images with our fast conversion process. Get your BMP files ready in seconds."
      }
    ]
  },
  PDF_to_SVG: {
    title: "PDF to SVG",
    seoTitle: "PDF to SVG Converter - Convert PDF to SVG Online Free",
    description: "Convert PDF to SVG online for free. Turn every page of your PDF into an SVG file that scales to any size. No sign-up needed.",
    color: "#ffb338",
    type: ".pdf",
    to: "/pdf-to-svg",
    keywords: "Convert PDF to SVG, PDF to SVG converter, PDF to SVG online, free PDF to SVG, PDF document to SVG, convert PDF to vector image",
    features: [
      {
        title: "Vector Graphics Conversion",
        description: "Convert PDF vector graphics to SVG format for scalable and high-quality images that can be resized without loss of quality."
      },
      {
        title: "Preserve Text and Graphics",
        description: "Maintain the original text and graphics from your PDF files during the conversion process to ensure accuracy and fidelity."
      },
      {
        title: "Multi-Page Support",
        description: "Convert multi-page PDF documents into multiple SVG files, maintaining the sequence and order of pages for each SVG image."
      }
    ]
  },
  PDF_to_WebP: {
    title: "PDF to WebP",
    seoTitle: "Convert PDF to WebP - Free Online Tool",
    description: "Convert PDF files to WebP image files",
    color: "#6fc21f",
    type: ".pdf",
    to: "/pdf-to-webp",
    keywords: "Convert PDF to WebP, PDF to WebP converter, PDF to WebP online, free PDF to WebP, PDF document to WebP, convert PDF to image",
    features: [
      {
        title: "Image Extraction",
        description: "Extract images from PDF documents and convert them to WebP format, preserving image quality and transparency."
      },
      {
        title: "High-Quality Conversion",
        description: "Experience high-quality conversion of PDF documents to WebP images, ensuring optimal image clarity and resolution."
      },
      {
        title: "Batch Conversion",
        description: "Convert multiple pages or documents from PDF to WebP format in one go, saving time and effort for bulk conversions."
      }
    ]
  },
  PDF_to_HEIF: {
    title: "PDF to HEIF/HEIC",
    seoTitle: "PDF to HEIC Converter - Convert PDF to HEIC/HEIF Online Free",
    description: "Convert PDF to HEIC online for free. Turn every page into a HEIC/HEIF image (72 to 600 DPI) or extract the images inside your PDF. No sign-up.",
    color: "#c376b8",
    type: ".pdf",
    to: "/pdf-to-heif-heic",
    keywords: "Convert PDF to HEIF, PDF to HEIF converter, PDF to HEIF online, free PDF to HEIF, PDF document to HEIF, convert PDF to image, Convert PDF to HEIC, PDF to HEIC converter, PDF to HEIC online, free PDF to HEIC, PDF document to HEIC",
    features: [
      {
        title: "Image Extraction",
        description: "Extract images from PDF documents and convert them to HEIF/HEIC format, preserving image quality and transparency."
      },
      {
        title: "High-Quality Conversion",
        description: "Experience high-quality conversion of PDF files to HEIF/HEIC images, ensuring optimal image clarity and resolution."
      },
      {
        title: "Multiple Format Support",
        description: "Convert your PDF files to HEIF/HEIC format along with other image formats to suit your preferences."
      }
    ]
  },
  Image_to_PDF: {
    title: "Image to PDF",
    seoTitle: "Image to PDF Converter - Convert Photos to PDF Online Free",
    description: "Convert images and photos to PDF online for free. Crop, trim borders, straighten document photos and fit each page to the image. No sign-up.",
    color: "#3498db",
    type: "image",
    to: "/image-to-pdf",
    keywords: "Convert images to PDF, Image to PDF converter, Image to PDF online, free Image to PDF, JPG to PDF, PNG to PDF, BMP to PDF, TIFF to PDF, GIF to PDF, SVG to PDF, WebP to PDF, HEIF to PDF",
    features: [
      {
        title: "Guaranteed protection for files",
        description: "Our TLS encryption ensures constant security for your images. Your files are inaccessible to anyone, and we automatically delete them from our servers after conversion for added peace of mind."
      },
      {
        title: "Fast and simple tool to convert images to PDF",
        description: "Simply drag and drop your file into the designated area above to quickly convert it from various image formats to PDF. Additionally, you can customize settings such as margin, orientation, and size."
      },
      {
        title: "High-quality conversion",
        description: "PDFEquips allows users to transform images into high-quality PDF files with its advanced conversion technologies. It maintains 100% of the original quality."
      }
    ]
  },
  PDF_to_Image: {
    title: "PDF to Image",
    seoTitle: "Convert PDF to Images - Free Online Tool",
    description: "Convert PDF documents to image files (JPG, PNG, BMP, TIFF, GIF, SVG, WebP, HEIF)",
    color: "#e74c3c",
    type: ".pdf",
    to: "/pdf-to-image",
    keywords: "Convert PDF to images, PDF to Image converter, PDF to Image online, free PDF to Image, PDF document to image, PDF to JPG, PDF to PNG, PDF to BMP, PDF to TIFF, PDF to GIF, PDF to SVG, PDF to WebP, PDF to HEIF",
    features: [
      {
        title: "Guaranteed protection for files",
        description: "Our TLS encryption ensures constant security for your PDFs. Your files are inaccessible to anyone, and we automatically delete them from our servers after conversion for added peace of mind."
      },
      {
        title: "Fast and simple tool to convert PDF to images",
        description: "Simply drag and drop your PDF file into the designated area above to quickly convert it to various image formats. Additionally, you can choose the desired image format and quality settings."
      },
      {
        title: "High-quality conversion",
        description: "PDFEquips allows users to transform PDF documents into high-quality image files with its advanced conversion technologies. It maintains 100% of the original quality."
      }
    ]
  }
}
export const tools = {
  select: "Select",
  or_drop: "or drop files here",
  files: "files",
  drop_files: "Drag files here",
};

export const edit_page = {
  edit_page_titles: {
    jpg_to_pdf: "JPG to PDF options",
    png_to_pdf: "PNG to PDF options",
    gif_to_pdf: "GIF to PDF options",
    tiff_to_pdf: "TIFF to PDF options",
    bmp_to_pdf: "BMP to PDF options",
    svg_to_pdf: "SVG to PDF options",
    webp_to_pdf: "WebP to PDF options",
    heif_heic_to_pdf: "HEIF/HEIC to PDF options",
    pdf_to_jpg: "PDF to JPG options",
    pdf_to_svg: "PDF to SVG options",
    pdf_to_png: "PDF to PNG options",
    pdf_to_gif: "PDF to GIF options",
    pdf_to_tiff: "PDF to TIFF options",
    pdf_to_bmp: "PDF to BMP options",
    pdf_to_webp: "PDF to WebP options",
    pdf_to_heif_heic: "PDF to HEIF/HEIC options",
    image_to_pdf: "IMAGE to PDF options",
    pdf_to_image: "PDF to IMAGE options"
  },
  loader_text: "Please wait...",
  add_more_button: "Add more files",
  action_buttons: {
    jpg_to_pdf: "Convert to PDF",
    png_to_pdf: "Convert to PDF",
    gif_to_pdf: "Convert to PDF",
    tiff_to_pdf: "Convert to PDF",
    bmp_to_pdf: "Convert to PDF",
    svg_to_pdf: "Convert to PDF",
    webp_to_pdf: "Convert to PDF",
    heif_heic_to_pdf: "Convert to PDF",
    pdf_to_jpg: "Convert to JPG",
    pdf_to_svg: "Convert to SVG",
    pdf_to_png: "Convert to PNG",
    pdf_to_gif: "Convert to GIF",
    pdf_to_tiff: "Convert to TIFF",
    pdf_to_bmp: "Convert to BMP",
    pdf_to_webp: "Convert to WebP",
    pdf_to_heif_heic: "Convert to HEIF/HEIC",
    image_to_pdf: "Convert to PDF",
    pdf_to_image: "Convert to IMAGE"
  },
  pages: "pages",
  page: "page",
  options_content: {
    image_to_pdf: {
      info: "Select from the dropdown the image format you want to convert to:",
      placeholder: "Select image format..."
    }
  },
  cta: "View Plans",
  cropContent: {
    crop: "Crop",
    title: "Crop image",
    trim: "Trim borders",
    reset: "Reset",
    cancel: "Cancel",
    apply: "Apply",
    apply_all: "Apply to all images",
    premium_hint: "Applying one crop to all images is a premium feature.",
    no_border: "No borders found to trim.",
    view_plans: "View plans",
    detect: "Auto-detect document",
    detecting: "Detecting...",
    not_found: "No page found. Drag the corners onto the page.",
    detect_premium: "Automatic document detection is a premium feature.",
    detect_failed: "Detection failed. Please try again.",
    rect_mode: "Rectangle crop",
    no_tokens: "Not enough AI tokens: you need about {n} more.",
    recharge_link: "Recharge AI tokens",
    tokens_used: "{n} AI tokens used.",
  },
  imageToPDFOptionsContent: {
    page_orientation: "Page Orientation",
    portrait: "Portrait",
    landscape: "Landscape",
    page_size: "Page Size",
    page_size_fit: "Same as image",
    page_size_fit_hint: "Each page takes the size of its image, so there's no white space around it.",
    margins: "Margins",
    margins_none: "None",
    margins_small: "Small",
    margins_medium: "Medium",
    margins_large: "Large",
    merge_all: "Merge all images into one PDF file",
  },
  pdfToImageOptionsContent: {
    conversion_mode: "Conversion Mode",
    mode_page_title: "Page to {format}",
    mode_page_description: "Every page of this PDF will be converted into a {format} file. {count} {format} will be created.",
    mode_page_description_generic: "Every page of this PDF will be converted into a {format} file.",
    mode_extract_title: "Extract Images",
    mode_extract_description: "All embedded images inside the PDF will be extracted as {format} images.",
    image_quality: "Image Quality",
    quality_low: "Low (72 DPI)",
    quality_medium: "Medium (150 DPI)",
    quality_high: "High (300 DPI)",
    quality_very_high: "Very High (600 DPI)",
    quality_low_hint: "Smaller file size, suitable for web viewing.",
    quality_medium_hint: "Balanced quality and file size. Recommended for most uses.",
    quality_high_hint: "High quality, suitable for printing.",
    quality_very_high_hint: "Maximum quality, largest file size. Best for professional printing.",
  },
  pdfToGifContent: {
    // Dimensions
    dimensions: "Dimensions",
    width: "Width",
    height: "Height",
    width_placeholder: "Auto",
    height_placeholder: "Auto",
    // Fit mode
    fit_mode: "Resize Mode",
    fit_max: "Max",
    fit_max_description:
      "Resizes the image to fit within the specified dimensions without increasing size if smaller.",
    fit_crop: "Crop",
    fit_crop_description:
      "Resizes the image to fill the dimensions and crops any excess.",
    fit_scale: "Scale",
    fit_scale_description:
      "Enforces exact dimensions by scaling the image.",
    // Pages
    pages: "Pages",
    pages_placeholder: "All pages",
    pages_hint: "e.g., 1-3 or 1,2,3",
    // Strip
    strip_metadata: "Strip metadata",
  },
  pdfToGifFileCard: {
    loading: "Loading pages...",
    page: "Page",
    delay: "Delay",
    delay_seconds: "s",
    enable_page: "Enable page",
    disable_page: "Disable page",
    remove_file: "Remove file",
    drag_to_reorder: "Drag to reorder",
    all_pages_disabled_warning:
      "All pages are disabled. Enable at least one page to create a GIF.",
    settings: "Settings",
    hide_settings: "Hide settings",
    select_file: "Select file to edit",
    files_count: "files",
    optionsContent: {
      dimensions: "Dimensions",
      width: "Width",
      height: "Height",
      width_placeholder: "Auto",
      height_placeholder: "Auto",
      fit_mode: "Fit Mode",
      fit_max: "Max (Preserve Aspect)",
      fit_max_description:
        "Scales to fit within dimensions while preserving aspect ratio.",
      fit_crop: "Crop (Fill & Clip)",
      fit_crop_description:
        "Fills dimensions and crops excess to maintain aspect ratio.",
      fit_scale: "Scale (Stretch)",
      fit_scale_description: "Stretches to exact dimensions, may distort image.",
      strip_metadata: "Strip metadata",
    }
  },
  fileNameInput: {
    label: "Output File Name (Optional)",
    placeholder: "Enter file name",
    helperText: "This will be the name of the document that gets downloaded.",
  }
}

export const downloadFile = {
  titles: {
    "jpg-to-pdf": [
      "JPG files have been converted to PDF!",
      "JPG file has been converted to PDF!",
    ],
    "svg-to-pdf": [
      "SVG files have been converted to PDF!",
      "SVG file has been converted to PDF!",
    ],
    "png-to-pdf": [
      "PNG files have been converted to PDF!",
      "PNG file has been converted to PDF!",
    ],
    "gif-to-pdf": [
      "GIF files have been converted to PDF!",
      "GIF file has been converted to PDF!",
    ],
    "tiff-to-pdf": [
      "TIFF files have been converted to PDF!",
      "TIFF file has been converted to PDF!",
    ],
    "bmp-to-pdf": [
      "BMP files have been converted to PDF!",
      "BMP file has been converted to PDF!",
    ],
    "webp-to-pdf": [
      "WEBP files have been converted to PDF!",
      "WEBP file has been converted to PDF!",
    ],
    "heif-heic-to-pdf": [
      "HEIF/HEIC files have been converted to PDF!",
      "HEIF/HEIC file has been converted to PDF!",
    ],
    "pdf-to-jpg": [
      "PDF files have been converted to JPG!",
      "PDF file has been converted to JPG!",
    ],
    "pdf-to-svg": [
      "PDF files have been converted to SVG!",
      "PDF file has been converted to SVG!",
    ],
    "pdf-to-png": [
      "PDF files have been converted to PNG!",
      "PDF file has been converted to PNG!",
    ],
    "pdf-to-gif": [
      "PDF files have been converted to GIF!",
      "PDF file has been converted to GIF!",
    ],
    "pdf-to-tiff": [
      "PDF files have been converted to TIFF!",
      "PDF file has been converted to TIFF!",
    ],
    "pdf-to-bmp": [
      "PDF files have been converted to BMP!",
      "PDF file has been converted to BMP!",
    ],
    "pdf-to-webp": [
      "PDF files have been converted to WEBP!",
      "PDF file has been converted to WEBP!",
    ],
    "pdf-to-heif-heic": [
      "PDF files have been converted to HEIF/HEIC!",
      "PDF file has been converted to HEIF/HEIC!",
    ],
    "image-to-pdf": [
      "Image files have been converted to PDF!",
      "Image file has been converted to PDF!",
    ],
    "pdf-to-image": [
      "PDF files have been converted to images!",
      "PDF file has been converted to an image!",
    ],
  },

  btnText: {
    "jpg-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "svg-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "png-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "gif-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "tiff-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "bmp-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "webp-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "heif-heic-to-pdf": [
      "Download Converted PDF files",
      "Download Converted PDF file",
    ],
    "pdf-to-jpg": [
      "Download Converted JPG files",
      "Download Converted JPG file",
    ],
    "pdf-to-svg": [
      "Download Converted SVG files",
      "Download Converted SVG file",
    ],
    "pdf-to-png": [
      "Download Converted PNG files",
      "Download Converted PNG file",
    ],
    "pdf-to-gif": [
      "Download Converted GIF files",
      "Download Converted GIF file",
    ],
    "pdf-to-tiff": [
      "Download Converted TIFF files",
      "Download Converted TIFF file",
    ],
    "pdf-to-bmp": [
      "Download Converted BMP files",
      "Download Converted BMP file",
    ],
    "pdf-to-webp": [
      "Download Converted WEBP files",
      "Download Converted WEBP file",
    ],
    "pdf-to-heif-heic": [
      "Download Converted HEIF/HEIC files",
      "Download Converted HEIF/HEIC file",
    ],
    "image-to-pdf": [
      "Download converted PDF files",
      "Download converted PDF file",
    ],
    "pdf-to-image": [
      "Download converted image files",
      "Download converted image file",
    ],
  },

  backTo: {
    "jpg-to-pdf": "Back To JPG to PDF",
    "svg-to-pdf": "Back To SVG to PDF",
    "png-to-pdf": "Back To PNG to PDF",
    "gif-to-pdf": "Back To GIF to PDF",
    "tiff-to-pdf": "Back To TIFF to PDF",
    "bmp-to-pdf": "Back To BMP to PDF",
    "webp-to-pdf": "Back To WEBP to PDF",
    "heif-heic-to-pdf": "Back To HEIF/HEIC to PDF",
    "pdf-to-jpg": "Back To PDF to JPG",
    "pdf-to-svg": "Back To PDF to SVG",
    "pdf-to-png": "Back To PDF to PNG",
    "pdf-to-gif": "Back To PDF to GIF",
    "pdf-to-tiff": "Back To PDF to TIFF",
    "pdf-to-bmp": "Back To PDF to BMP",
    "pdf-to-webp": "Back To PDF to WEBP",
    "pdf-to-heif-heic": "Back To PDF to HEIF/HEIC",
    "image-to-pdf": "Back To IMAGE to PDF",
    "pdf-to-image": "Back To PDF to IMAGE",
  },
  trustpilotCTA: {
    prompt: "Happy with the result?",
    cta: "Rate us",
    conjunction: "on",
    platformName: "Trustpilot",
    href: "https://www.trustpilot.com/review/pdfequips.com",
  },
  shareOverlayExtra: {
    copiedText: "Copied",
    copy_link: "Copy Link",
  },
  shareOverlay: {
    "jpg-to-pdf": {
      modalTitles: ["Share the love!", "Tell your friends!", "Help us grow!"],
      modalDescription:
        "Photos scattered across separate JPG files, combined into one document worth sending. Pass it on.",
      shareText:
        "Combines one or more JPG images into a single PDF document, in the order they were added.",
      url: "https://www.pdfequips.com/jpg-to-pdf",
    },
    "svg-to-pdf": {
      modalTitles: ["Spread the word!", "Your voice counts!", "Join the movement!"],
      modalDescription:
        "Vector graphics turned into a PDF that opens the same way on any device, no viewer required.",
      shareText:
        "Converts an SVG vector graphic into a PDF, preserving its shapes and paths.",
      url: "https://www.pdfequips.com/svg-to-pdf",
    },
    "png-to-pdf": {
      modalTitles: ["Let others know!", "Be part of our community!", "Share the excitement!"],
      modalDescription:
        "PNG screenshots and graphics turned into a proper document, ready to send or print.",
      shareText:
        "Converts PNG images into a PDF document, filling transparent areas with a solid background.",
      url: "https://www.pdfequips.com/png-to-pdf",
    },
    "gif-to-pdf": {
      modalTitles: ["Your support matters!", "Help us reach more people!", "Support us by sharing!"],
      modalDescription:
        "A quick way to get a GIF into a document you can actually print or file away.",
      shareText:
        "Converts a GIF image into a PDF document; for animated GIFs, a single frame is used.",
      url: "https://www.pdfequips.com/gif-to-pdf",
    },
    "tiff-to-pdf": {
      modalTitles: ["Together we can make an impact!", "Make a difference — share it!", "Let's make this go viral!"],
      modalDescription:
        "Scanned TIFF pages turned into one shareable PDF, multi-page files included.",
      shareText:
        "Converts TIFF images into a PDF document, including multi-page TIFF files.",
      url: "https://www.pdfequips.com/tiff-to-pdf",
    },
    "bmp-to-pdf": {
      modalTitles: ["Help us make a change!", "Tell your friends!", "Share the love!"],
      modalDescription:
        "An old-format BMP file, turned into something you can send without a second thought.",
      shareText:
        "Converts BMP images into a PDF document.",
      url: "https://www.pdfequips.com/bmp-to-pdf",
    },
    "webp-to-pdf": {
      modalTitles: ["Spread the word!", "Your voice counts!", "Help us grow!"],
      modalDescription:
        "WebP images, the format most browsers save by default, converted into a document anyone can open.",
      shareText:
        "Converts WebP images into a PDF document.",
      url: "https://www.pdfequips.com/webp-to-pdf",
    },
    "heif-heic-to-pdf": {
      modalTitles: ["Be part of our community!", "Join the movement!", "Let others know!"],
      modalDescription:
        "iPhone photos in HEIF/HEIC format, turned into a PDF that opens anywhere, no conversion app needed first.",
      shareText:
        "Converts HEIF/HEIC photos, the format used by many iPhones, into a PDF document.",
      url: "https://www.pdfequips.com/heif-heic-to-pdf",
    },
    "pdf-to-jpg": {
      modalTitles: ["Share the excitement!", "Your support matters!", "Help us reach more people!"],
      modalDescription:
        "Every page of a PDF, out as its own JPG image — handy for previews, thumbnails, or sharing a single page.",
      shareText:
        "Converts each page of a PDF into a separate JPG image.",
      url: "https://www.pdfequips.com/pdf-to-jpg",
    },
    "pdf-to-svg": {
      modalTitles: ["Support us by sharing!", "Together we can make an impact!", "Tell your friends!"],
      modalDescription:
        "PDF pages rebuilt as scalable vector graphics, useful for design tools that need SVG input.",
      shareText:
        "Converts each page of a PDF into a scalable SVG vector image.",
      url: "https://www.pdfequips.com/pdf-to-svg",
    },
    "pdf-to-png": {
      modalTitles: ["Make a difference — share it!", "Spread the word!", "Be part of our community!"],
      modalDescription:
        "PDF pages exported as PNGs, with transparency support intact where the source allows it.",
      shareText:
        "Converts each page of a PDF into a separate PNG image.",
      url: "https://www.pdfequips.com/pdf-to-png",
    },
    "pdf-to-gif": {
      modalTitles: ["Let's make this go viral!", "Your voice counts!", "Share the love!"],
      modalDescription:
        "PDF pages turned into individual GIF images, one per page.",
      shareText:
        "Converts each page of a PDF into a separate GIF image.",
      url: "https://www.pdfequips.com/pdf-to-gif",
    },
    "pdf-to-tiff": {
      modalTitles: ["Help us make a change!", "Let others know!", "Join the movement!"],
      modalDescription:
        "A PDF exported to TIFF, the format most scanning and print workflows expect.",
      shareText:
        "Converts a PDF into a TIFF file, combining its pages into one or more image frames.",
      url: "https://www.pdfequips.com/pdf-to-tiff",
    },
    "pdf-to-bmp": {
      modalTitles: ["Tell your friends!", "Your support matters!", "Help us grow!"],
      modalDescription:
        "PDF pages exported to plain BMP images, one file per page.",
      shareText:
        "Converts each page of a PDF into a separate BMP image.",
      url: "https://www.pdfequips.com/pdf-to-bmp",
    },
    "pdf-to-webp": {
      modalTitles: ["Share the excitement!", "Spread the word!", "Support us by sharing!"],
      modalDescription:
        "PDF pages exported as WebP images — smaller files, same content.",
      shareText:
        "Converts each page of a PDF into a separate WebP image.",
      url: "https://www.pdfequips.com/pdf-to-webp",
    },
    "pdf-to-heif-heic": {
      // Output extension is ambiguous between .heif and .heic — see the note
      // on the OUTPUT_EXTENSIONS entry below. Wording here stays neutral.
      modalTitles: ["Be part of our community!", "Together we can make an impact!", "Help us reach more people!"],
      modalDescription:
        "PDF pages exported into the HEIF/HEIC format used by many iPhones, ready to drop straight into Photos.",
      shareText:
        "Converts each page of a PDF into a HEIF/HEIC image, the format used by many iPhones.",
      url: "https://www.pdfequips.com/pdf-to-heif-heic",
    },
    "image-to-pdf": {
      modalTitles: ["Your voice counts!", "Let's make this go viral!", "Make a difference — share it!"],
      modalDescription:
        "Any mix of image formats, combined into one PDF — no need to convert each one separately first.",
      shareText:
        "Combines one or more images, in common formats like JPG and PNG, into a single PDF document.",
      url: "https://www.pdfequips.com/image-to-pdf",
    },
    "pdf-to-image": {
      // Output format here is inherently variable (JPG, PNG, etc. depending on
      // what the tool lets the user pick), so shareText stays generic rather
      // than naming one format.
      modalTitles: ["Share the love!", "Join the movement!", "Let others know!"],
      modalDescription:
        "Every page of a PDF, exported as its own image file — pick the format that fits what you need it for.",
      shareText:
        "Converts each page of a PDF into a separate image file.",
      url: "https://www.pdfequips.com/pdf-to-image",
    },
  },
  premiumToast: {
    variants: [
      {
        message: "Want better results? Try Premium for superior formatting & accuracy!",
        actionButton: "Try Premium",
      },
      {
        message: "Prefer an ad-free experience? Premium removes ads entirely.",
        actionButton: "Go Premium",
      },
    ],
  },
};

export const footer = {
  brand: "PDFEquips",
  terms: "terms",
  conditions: "conditions",
  privacy_policy: "privacy policy",
};
// errors.ts
// Location: src/content/errors.ts
/**
 * Error definitions that sync with backend API error codes.
 * Each error has a user-friendly message and a code that matches the backend.
 */

export const errors = {
  // ============ FILE ERRORS ============
  EMPTY_FILE: {
    message: "The file is empty. Please choose a valid file.",
    code: "EMPTY_FILE",
  },
  FILE_TOO_LARGE: {
    message:
      "The file is too large. Please choose a smaller file, or use our compress-pdf tool to reduce the file size.",
    code: "FILE_TOO_LARGE",
  },
  FILE_CORRUPT: {
    message:
      "The file is corrupt and cannot be processed. Please choose a valid file.",
    code: "FILE_CORRUPT",
  },
  FILE_NOT_FOUND: {
    message: "The requested file was not found. Please try uploading again.",
    code: "FILE_NOT_FOUND",
  },
  NO_FILES_PROVIDED: {
    message: "No files were provided. Please select at least one file.",
    code: "NO_FILES_PROVIDED",
  },
  NO_FILES_SELECTED: {
    message: "No files selected. Please select at least one file.",
    code: "NO_FILES_SELECTED",
  },
  NOT_SUPPORTED_TYPE: {
    message: "This file type is not supported. Please choose a valid file format.",
    code: "NOT_SUPPORTED_TYPE",
  },

  // ============ UPLOAD LIMITS ============
  MAX_FILES_EXCEEDED: {
    message:
      "You have exceeded the maximum number of files allowed. Please delete some files and try again.",
    code: "MAX_FILES_EXCEEDED",
  },
  ERR_UPLOAD_COUNT: {
    message: "You have exceeded the maximum number of files allowed.",
    code: "ERR_UPLOAD_COUNT",
  },
  MAX_PAGES_EXCEEDED: {
    message: "The PDF exceeds the maximum page limit. Upgrade your plan for higher limits.",
    code: "MAX_PAGES_EXCEEDED",
  },
  MAX_IMAGES_EXCEEDED: {
    message:
      "You can convert up to 15 images at once. Upgrade your plan to convert more images.",
    code: "MAX_IMAGES_EXCEEDED",
  },
  IMAGE_TOO_LARGE: {
    message:
      "One or more images exceed the size limit. Upgrade your plan to upload larger images.",
    code: "IMAGE_TOO_LARGE",
  },
  TOTAL_SIZE_EXCEEDED: {
    message:
      "The total upload size exceeds the allowed limit. Upgrade your plan for higher limits.",
    code: "TOTAL_SIZE_EXCEEDED",
  },
  TOO_MANY_FRAMES: {
    message: "Too many frames for GIF animation. Please reduce the number of enabled pages.",
    code: "TOO_MANY_FRAMES",
  },

  // ============ PDF ERRORS ============
  PASSWORD_REQUIRED: {
    message: "This PDF is password protected. Please enter the password.",
    code: "PASSWORD_REQUIRED",
  },
  INCORRECT_PASSWORD: {
    message: "The password you entered is incorrect.",
    code: "INCORRECT_PASSWORD",
  },
  MISSING_FONTS: {
    message:
      "The file contains missing fonts and cannot be processed. Please ensure all fonts are embedded in the PDF.",
    code: "MISSING_FONTS",
  },
  INVALID_IMAGE_DATA: {
    message:
      "The file contains invalid image data. Please ensure all images are properly formatted.",
    code: "INVALID_IMAGE_DATA",
  },
  SECURITY_RISK: {
    message:
      "The file contains a security risk and cannot be processed. Please choose a valid file.",
    code: "SECURITY_RISK",
  },

  // ============ FORMAT/OPTIONS ERRORS ============
  FORMAT_REQUIRED: {
    message: "Please select an output format.",
    code: "FORMAT_REQUIRED",
  },
  INVALID_FORMAT: {
    message: "The selected format is not supported.",
    code: "INVALID_FORMAT",
  },
  INVALID_INPUT: {
    message: "Invalid input provided. Please check your settings and try again.",
    code: "INVALID_INPUT",
  },
  INVALID_MODE: {
    message: "Invalid conversion mode selected.",
    code: "INVALID_MODE",
  },
  INVALID_QUALITY: {
    message: "Invalid quality setting. Please select a valid quality option.",
    code: "INVALID_QUALITY",
  },
  INVALID_FIT_MODE: {
    message: "Invalid fit mode. Please select max, crop, or scale.",
    code: "INVALID_FIT_MODE",
  },
  INVALID_DIMENSION: {
    message: "Invalid dimension value. Width and height must be positive numbers.",
    code: "INVALID_DIMENSION",
  },
  DIMENSION_TOO_LARGE: {
    message: "Dimension too large. Maximum allowed is 4096 pixels.",
    code: "DIMENSION_TOO_LARGE",
  },
  INVALID_PAGE_NUMBER: {
    message: "Invalid page number. Page numbers must be positive integers.",
    code: "INVALID_PAGE_NUMBER",
  },
  INVALID_DELAY: {
    message: "Invalid delay value. Delay must be at least 0.1 seconds.",
    code: "INVALID_DELAY",
  },
  DELAY_TOO_LONG: {
    message: "Delay too long. Maximum delay is 60 seconds per frame.",
    code: "DELAY_TOO_LONG",
  },

  // ============ CONVERSION ERRORS ============
  CONVERSION_ERROR: {
    message: "An error occurred during conversion. Please try again.",
    code: "CONVERSION_ERROR",
  },
  INTERNAL_ERROR: {
    message: "An internal server error occurred. Please try again later.",
    code: "INTERNAL_ERROR",
  },
  PERMISSION_ERROR: {
    message: "Permission denied. Please check file permissions and try again.",
    code: "PERMISSION_ERROR",
  },

  // ============ USAGE LIMITS ============
  MAX_DAILY_USAGE: {
    message:
      "You've reached your daily usage limit. Please upgrade your plan to continue.",
    code: "MAX_DAILY_USAGE",
  },

  // ============ NETWORK ERRORS ============
  ERR_NETWORK: {
    message:
      "A network error occurred. Please check your internet connection and try again.",
    code: "ERR_NETWORK",
  },

  // ============ FALLBACK ============
  UNKNOWN_ERROR: {
    message:
      "An unknown error occurred. Please try again later or contact support.",
    code: "UNKNOWN_ERROR",
  },
};

export type ErrorCode = keyof typeof errors;
export type ErrorsType = typeof errors;
export const adBlockerContent = {
  title: "Ad Blocker Detected",
  description: "We noticed you're using an ad blocker. Please consider disabling it or upgrade to premium for an ad-free experience!",
  reloadPage: "Reload Page",
  upgradeToPremium: "Upgrade to Premium"
}
export type adBlockerContentType = typeof adBlockerContent;