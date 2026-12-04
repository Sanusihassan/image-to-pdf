import { useEffect, useMemo, useState } from "react";
import { type Action, type Dispatch } from "@reduxjs/toolkit";
import type { errors as _, Paths } from "./content";
import { resetErrorMessage, setField } from "./store";
import type {
  PDFDocumentProxy,
  PDFPageProxy,
  PageViewport,
  RenderTask,
} from "pdfjs-dist";
import { toast, type Id } from "react-toastify";

import Cookies from "js-cookie";
import type { Accept } from "react-dropzone";
import { renderQueue } from "./RenderQueue";

// pdf.js is large, so it loads on demand (and is preloaded while the page is idle)
// instead of shipping with the tool's first bundle. It runs in a real worker,
// shared by all documents, so rendering stays off the main thread.
let pdfjsPromise: Promise<typeof import("pdfjs-dist")> | null = null;
export function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist").then((lib) => {
      const workerUrl = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url);
      lib.GlobalWorkerOptions.workerSrc = workerUrl.toString();
      // One long-lived worker, handed to every getDocument() call. pdf.js never
      // destroys a worker it was given. With GlobalWorkerOptions.workerPort it
      // shares one internally and destroy() on any document tears it down, so a
      // getDocument() made meanwhile throws ("the worker is being destroyed"),
      // which the tools report as a corrupt file.
      let worker: InstanceType<typeof lib.PDFWorker> | undefined;
      try {
        // pdf.js 4.x types declare `port` as null, but it takes a Worker
        const port = new Worker(workerUrl, { type: "module" }) as any;
        worker = new lib.PDFWorker({ port });
      } catch {
        // falls back to one worker per document (workerSrc)
      }
      const getDocument = ((src: Parameters<typeof lib.getDocument>[0]) => {
        if (!worker || !src) return lib.getDocument(src);
        const params =
          typeof src === "string" || src instanceof URL
            ? { url: src }
            : src instanceof ArrayBuffer || ArrayBuffer.isView(src)
              ? { data: src }
              : src;
        return lib.getDocument({ ...params, worker });
      }) as typeof lib.getDocument;
      return { ...lib, getDocument };
    });
  }
  return pdfjsPromise;
}

export function preloadPdfjs() {
  const run = () => void loadPdfjs();
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2000);
}

export function useLoadedImage(src: string): HTMLImageElement | null {
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setLoadedImage(img);
  }, [src]);

  return loadedImage;
}
export function useRotatedImage(imageUrl: string): string | null {
  const image = useLoadedImage(imageUrl);

  return useMemo(() => {
    if (!image) return null;

    const canvas = document.createElement("canvas");
    canvas.width = image.height;
    canvas.height = image.width;
    const ctx = canvas.getContext("2d")!;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((90 * Math.PI) / 180);
    ctx.drawImage(image, -image.width / 2, -image.height / 2);
    return canvas.toDataURL();
  }, [image]);
}

const DEFAULT_PDF_IMAGE = "/images/corrupted.png";
function emptyPDFHandler(dispatch: Dispatch<Action>, errors: _) {
  dispatch(setField({ errorMessage: errors.EMPTY_FILE.message }));
  dispatch(setField({ errorCode: "ERR_EMPTY_FILE" }));
  return DEFAULT_PDF_IMAGE;
}

export const getFileDetailsTooltipContent = async (
  file: File,
  pages: string,
  page: string,
  lang: string,
  dispatch: Dispatch<Action>,
  errors: _
): Promise<string> => {
  const sizeInBytes = file.size;
  let size: string = "";
  let isoCode = lang === "fr" ? "fr-FR" : lang == "" ? "en" : lang;
  size = new Intl.NumberFormat(isoCode, {
    notation: "compact",
    style: "unit",
    unit: "byte",
    unitDisplay: "narrow",
  }).format(sizeInBytes);
  let tooltipContent = "<bdi>" + size;
  if (file.size === 0) {
    emptyPDFHandler(dispatch, errors);
    throw Error("ERROR: FILE_SIZE_ZERO");
  } else {
    if (
      file.type !== "image/png" &&
      file.type !== "image/jpeg" &&
      file.type !== "application/pdf"
    ) {
      return tooltipContent;
    }
    try {
      if (file.type === "image/jpeg" || file.type === "image/png") {
        const image = new Image();
        image.src = URL.createObjectURL(file);
        await new Promise<void>((resolve) => {
          image.onload = () => {
            tooltipContent += `</bdi> - <bdi>${image.width} x ${image.height}</bdi>`;
            resolve();
          };
        });
      } else if (file.type === "application/pdf") {
        const pdfjs = await loadPdfjs();
        const url = URL.createObjectURL(file);
        const pdf = await pdfjs.getDocument(url).promise;

        const pageCount = pdf.numPages || 0;
        if (pageCount === 2 && lang === "ar") {
          tooltipContent += " - صفحتين</bdi>";
        } else {
          tooltipContent += ` - ${lang === "ar" && pageCount === 1 ? "" : pageCount + " "
            }${pageCount > 1 ? pages : page}</bdi>`;
        }
        URL.revokeObjectURL(url);
        if (!file.size) {
          emptyPDFHandler(dispatch, errors);
        }
      }
    } catch (e) {
      if (!file.size) {
        emptyPDFHandler(dispatch, errors);
      }
    }
  }

  return tooltipContent;
};

export const getPlaceHoderImageUrl = (extension: string) => {
  switch (extension) {
    case ".docx":
      return "/images/word.png";
    case ".html":
      return "/images/html.png";
    case ".pptx":
      return "/images/powerpoint.png";
    case ".xlsx":
      return "/images/excel.png";
    default:
      return "images/pdf.png";
  }
};

interface PDFFile extends Blob {
  name: string;
}

export async function calculatePages(file: PDFFile): Promise<number> {
  const pdfjs = await loadPdfjs();
  const data = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data }).promise;
  try {
    return pdf.numPages;
  } finally {
    void pdf.destroy();
  }
}

// Conservative caps. Chrome allows more; Safari/iOS allows much less.
const MAX_CANVAS_SIDE = 8192;
const MAX_CANVAS_AREA = 16_777_216; // 4096 x 4096

function fitScale(
  baseWidth: number,
  baseHeight: number,
  requestedScale: number,
  maxDimension?: number
): number {
  let scale = requestedScale;

  if (maxDimension) {
    const longest = Math.max(baseWidth, baseHeight) * scale;
    if (longest > maxDimension) scale *= maxDimension / longest;
  }

  const side = Math.max(baseWidth, baseHeight) * scale;
  if (side > MAX_CANVAS_SIDE) scale *= MAX_CANVAS_SIDE / side;

  const area = baseWidth * scale * (baseHeight * scale);
  if (area > MAX_CANVAS_AREA) scale *= Math.sqrt(MAX_CANVAS_AREA / area);

  return scale;
}

async function renderPageToDataUrl(
  page: PDFPageProxy,
  requestedScale: number,
  maxDimension?: number
): Promise<string> {
  const base = page.getViewport({ scale: 1 });
  const scale = fitScale(base.width, base.height, requestedScale, maxDimension);

  const viewport: PageViewport = page.getViewport({ scale });
  const width = Math.max(1, Math.ceil(viewport.width));
  const height = Math.max(1, Math.ceil(viewport.height));

  const draw = async (
    canvas: OffscreenCanvas | HTMLCanvasElement
  ): Promise<string> => {
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas context not available.");

    const renderTask: RenderTask = page.render({
      canvasContext: context as any,
      viewport,
    });
    await renderTask.promise;

    if (canvas instanceof OffscreenCanvas) {
      const blob = await canvas.convertToBlob({ type: "image/png" });
      return blobToDataURL(blob);
    }

    const dataUrl = canvas.toDataURL();
    canvas.width = 0;
    canvas.height = 0;
    return dataUrl;
  };

  if (typeof OffscreenCanvas !== "undefined") {
    try {
      return await draw(new OffscreenCanvas(width, height));
    } catch (error) {
      // Allocation can fail without reporting zeroed dimensions, so this
      // must catch, not just null-check. Fall through to the DOM canvas.
      console.warn("OffscreenCanvas render failed, retrying on DOM canvas:", error);
    }
  }

  return draw(document.createElement("canvas"));
}

// Helper function for OffscreenCanvas
function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
export async function getFirstPageAsImage(
  file: File,
  dispatch: Dispatch<Action>,
  errors: _,
  password?: string
): Promise<string> {
  return renderQueue.add(async () => {
    const fileUrl = URL.createObjectURL(file);

    if (!file.size) {
      URL.revokeObjectURL(fileUrl);
      return emptyPDFHandler(dispatch, errors);
    }

    let pdf: PDFDocumentProxy | null = null;
    const pdfjs = await loadPdfjs();

    try {
      const loadingTask = pdfjs.getDocument({
        url: fileUrl,
        password: password || undefined,
      });

      // Only supply the password here. If we don't call updatePassword,
      // loadingTask.promise rejects with a PasswordException the catch handles.
      loadingTask.onPassword = (
        updatePassword: (arg0: string) => void,
        reason: number
      ) => {
        if (reason === pdfjs.PasswordResponses.NEED_PASSWORD && password) {
          updatePassword(password);
        }
      };

      dispatch(setField({ errorCode: null, errorMessage: "" }));

      pdf = await loadingTask.promise;
      const page = await pdf.getPage(1);

      const dataUrl = await renderPageToDataUrl(page, 0.95, 1200);

      page.cleanup();
      return dataUrl;
    } catch (error: any) {
      // Identify password errors by NAME, never by numeric code — pdf.js
      // codes (1, 2) collide with DOMException legacy codes
      // (IndexSizeError = 1, NotSupportedError = 9, InvalidStateError = 11).
      if (error?.name === "PasswordException") {
        const key =
          error.code === pdfjs.PasswordResponses.INCORRECT_PASSWORD
            ? "INCORRECT_PASSWORD"
            : "PASSWORD_REQUIRED";

        dispatch(setField({ errorCode: key, errorMessage: errors[key].message }));
        toast.error(errors[key].message);
        return "/images/locked.png";
      }

      console.error("getFirstPageAsImage failed:", error?.name, error?.code, error);
      dispatch(
        setField({
          errorCode: "FILE_CORRUPT",
          errorMessage: errors.FILE_CORRUPT.message,
        })
      );
      return DEFAULT_PDF_IMAGE;
    } finally {
      await pdf?.destroy();
      URL.revokeObjectURL(fileUrl);
    }
  });
}

export async function getNthPageAsImage(
  file: File,
  dispatch: Dispatch<Action>,
  errors: _,
  pageNumber: number,
  password?: string
): Promise<string> {
  return renderQueue.add(async () => {
    const fileUrl = URL.createObjectURL(file);

    if (!file.size) {
      URL.revokeObjectURL(fileUrl);
      return emptyPDFHandler(dispatch, errors);
    }

    let pdf: PDFDocumentProxy | null = null;
    const pdfjs = await loadPdfjs();

    try {
      const loadingTask = pdfjs.getDocument({
        url: fileUrl,
        password: password || undefined,
      });

      loadingTask.onPassword = (
        updatePassword: (arg0: string) => void,
        reason: number
      ) => {
        if (reason === pdfjs.PasswordResponses.NEED_PASSWORD && password) {
          updatePassword(password);
        }
      };

      pdf = await loadingTask.promise;

      if (pageNumber < 1 || pageNumber > pdf.numPages) {
        throw new Error(`Page ${pageNumber} out of range (1-${pdf.numPages}).`);
      }

      const page = await pdf.getPage(pageNumber);
      const dataUrl = await renderPageToDataUrl(page, 1, 2400);

      page.cleanup();
      return dataUrl;
    } catch (error: any) {
      if (error?.name === "PasswordException") {
        const key =
          error.code === pdfjs.PasswordResponses.INCORRECT_PASSWORD
            ? "INCORRECT_PASSWORD"
            : "PASSWORD_REQUIRED";

        dispatch(setField({ errorCode: key, errorMessage: errors[key].message }));
        return "/images/locked.png";
      }

      console.error("getNthPageAsImage failed:", error?.name, error?.code, error);
      return DEFAULT_PDF_IMAGE;
    } finally {
      await pdf?.destroy();
      URL.revokeObjectURL(fileUrl);
    }
  });
}

/**
 * Sanitizes a string to be a valid key for both JavaScript objects and Python dictionaries.
 * Produces a Linux filename-friendly string using built-in functions.
 * Ensures consistent behavior across JS and Python.
 *
 * @param input - The string to sanitize
 * @returns A sanitized key safe for both JS and Python
 */
export function sanitizeKey(input: string | number | null | undefined): string {
  // Handle null, undefined, or empty input
  if (input == null || input === "") {
    return "key_empty";
  }

  // Convert to string
  let key = String(input);

  // Normalize unicode by removing diacritics
  key = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Replace any non-alphanumeric or underscore characters with underscore
  key = key.replace(/[^a-zA-Z0-9_]/g, "_");

  // Remove consecutive underscores
  while (key.includes("__")) {
    key = key.replace(/__/g, "_");
  }

  // Trim leading and trailing underscores
  key = key.replace(/^_+|_+$/g, "");

  // Ensure it doesn't start with a digit
  if (/^\d/.test(key)) {
    key = "key_" + key;
  }

  // Ensure it starts with a valid character (letter or underscore)
  if (key.length > 0 && !/^[a-zA-Z_]/.test(key)) {
    key = "key_" + key;
  }

  // Handle empty result after sanitization
  if (key === "" || key === "_") {
    return "key_sanitized";
  }

  return key;
}
export const ACCEPTED = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".tiff",
  ".tif",
  ".bmp",
  ".svg",
  ".webp",
  ".heif",
  ".heic",
  ".pdf",
] as const;

export const SUPPORTED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/tiff",
  "image/bmp",
  "image/svg+xml",
  "image/webp",
  "image/heif",
  "image/heic",
  "application/pdf",
];



// ============ ACCEPTED FILES BY PATH ============
const PATH_ACCEPTED_FILES: Record<Paths, Accept> = {
  // Image to PDF - accept specific image types
  "jpg-to-pdf": { "image/jpeg": [".jpg", ".jpeg"] },
  "png-to-pdf": { "image/png": [".png"] },
  "gif-to-pdf": { "image/gif": [".gif"] },
  "tiff-to-pdf": { "image/tiff": [".tiff", ".tif"] },
  "bmp-to-pdf": { "image/bmp": [".bmp"] },
  "webp-to-pdf": { "image/webp": [".webp"] },
  "svg-to-pdf": { "image/svg+xml": [".svg"] },
  "heif-heic-to-pdf": { "image/heif": [".heif", ".heic"] },

  // Generic image to PDF - accept all image types
  "image-to-pdf": {
    "image/jpeg": [".jpg", ".jpeg"],
    "image/png": [".png"],
    "image/gif": [".gif"],
    "image/tiff": [".tiff", ".tif"],
    "image/bmp": [".bmp"],
    "image/webp": [".webp"],
    "image/svg+xml": [".svg"],
    "image/heif": [".heif", ".heic"],
  },

  // PDF to Image - accept PDF only
  "pdf-to-jpg": { "application/pdf": [".pdf"] },
  "pdf-to-png": { "application/pdf": [".pdf"] },
  "pdf-to-gif": { "application/pdf": [".pdf"] },
  "pdf-to-tiff": { "application/pdf": [".pdf"] },
  "pdf-to-bmp": { "application/pdf": [".pdf"] },
  "pdf-to-webp": { "application/pdf": [".pdf"] },
  "pdf-to-svg": { "application/pdf": [".pdf"] },
  "pdf-to-heif-heic": { "application/pdf": [".pdf"] },

  // Generic PDF to image - accept PDF only
  "pdf-to-image": { "application/pdf": [".pdf"] },
};

// ============ HELPER FUNCTIONS ============

/**
 * Get the Accept object for react-dropzone based on the path
 */
export const getAcceptFromPath = (path: Paths): Accept => {
  return PATH_ACCEPTED_FILES[path];
};

/**
 * Get array of MIME types for validation based on the path
 */
export const getMimeTypesFromPath = (path: Paths): string[] => {
  const accept = PATH_ACCEPTED_FILES[path];
  return Object.keys(accept);
};

/**
 * Get the primary MIME type for a path (useful for single-type validation)
 */
export const getPrimaryMimeType = (path: Paths): string => {
  return getMimeTypesFromPath(path)[0];
};

/**
 * Check if a path accepts PDF files
 */
export const acceptsPdf = (path: Paths): boolean => {
  return path.startsWith("pdf-to-");
};

/**
 * Check if a path accepts image files
 */
export const acceptsImages = (path: Paths): boolean => {
  return path.endsWith("-to-pdf");
};

export const filterNewFiles = (
  acceptedFiles: File[],
  existingFiles: File[],
  allowedExtensions?: readonly string[]
): File[] => {
  return acceptedFiles.filter((newFile) => {
    const isDuplicate = existingFiles.some(
      (existingFile) =>
        existingFile.name === newFile.name &&
        existingFile.size === newFile.size
    );

    const hasCorrectExtension = allowedExtensions
      ? allowedExtensions.some((ext) =>
        newFile.name.toLowerCase().endsWith(ext)
      )
      : true;

    return !isDuplicate && hasCorrectExtension;
  });
};


/**
 * Safely unpacks an ArrayBuffer into a typed object
 * @param buffer - The ArrayBuffer to unpack
 * @param encoding - Character encoding (default: 'utf-8')
 * @returns The parsed JSON object or null if parsing fails
 */
export function unpackArrayBuffer<T = any>(
  buffer: ArrayBuffer,
  encoding: string = "utf-8"
): T | null {
  try {
    const decoder = new TextDecoder(encoding);
    const jsonString = decoder.decode(buffer);
    return JSON.parse(jsonString) as T;
  } catch (error) {
    console.error("Failed to unpack ArrayBuffer:", error);
    return null;
  }
}

/**
 * Increases the daily site usage count by a given amount (default = 1).
 * Uses the same "dailySiteUsage" cookie structure as canUseSiteToday().
 *
 * @param amount - How much to increase today's usage by (default 1)
 * @returns The updated usage count for today
 */
export const increaseDailySiteUsage = (amount: number = 1): number => {
  const today = new Date().toISOString().split("T")[0];

  // Read existing usage object
  const usageData = JSON.parse(Cookies.get("dailySiteUsage") || "{}") as Record<
    string,
    number
  >;

  // Increment today's count
  usageData[today] = (usageData[today] || 0) + amount;

  // Save updated usage
  Cookies.set("dailySiteUsage", JSON.stringify(usageData), {
    expires: 1, // expires in 1 day
    path: "/",
  });

  return usageData[today];
};

type FileValidationError =
  | "NO_FILES_SELECTED"
  | "FILE_CORRUPT"
  | "EMPTY_FILE"
  | "NOT_SUPPORTED_TYPE"
  | "UNKNOWN_ERROR";

/**
 * Perform generic file validations.
 */
export function genericFileValidation(
  file: File | null,
  contentType: string | string[]
): FileValidationError | null {
  if (file === null) {
    return "NO_FILES_SELECTED";
  }

  try {
    if (!file.name) {
      return "FILE_CORRUPT";
    }

    // Check if file is empty
    if (file.size === 0) {
      return "EMPTY_FILE";
    }

    // Normalize content_type to array
    const allowedTypes =
      typeof contentType === "string" ? [contentType] : contentType;

    if (!file.type || !allowedTypes.includes(file.type)) {
      return "NOT_SUPPORTED_TYPE";
    }
  } catch {
    return "UNKNOWN_ERROR";
  }

  return null;
}

export const validateFiles = (
  filesToValidate: File[],
  dispatch: Dispatch<Action>,
  errors: _,
  mimetype: string | string[]
): { isValid: boolean } => {
  const errorCode =
    filesToValidate
      .map((file) => genericFileValidation(file, mimetype))
      .find((result) => result !== null) || null;
  let tid: Id = "";
  if (errorCode) {
    dispatch(setField({ errorCode }));
    let errMsg = "";

    if (errorCode === "EMPTY_FILE") {
      errMsg = errors.EMPTY_FILE.message;
    } else if (errorCode === "FILE_CORRUPT") {
      errMsg = errors.FILE_CORRUPT.message;
    } else if (errorCode === "NO_FILES_SELECTED") {
      errMsg = errors.NO_FILES_SELECTED.message;
    } else if (errorCode === "NOT_SUPPORTED_TYPE") {
      errMsg = errors.NOT_SUPPORTED_TYPE.message;
    } else if (errorCode === "UNKNOWN_ERROR") {
      errMsg = errors.UNKNOWN_ERROR.message;
    }

    dispatch(setField({
      errorMessage: errMsg
    }));

    tid = toast(errMsg);

    return { isValid: false };
  }
  if (filesToValidate.length) {
    dispatch(setField({ showTool: false }));
    dispatch(resetErrorMessage());
    toast.dismiss(tid);
    return { isValid: true };
  }

  return { isValid: false };
};

export function shortenFileName(name: string, maxLength = 20) {
  if (name.length <= maxLength) return name;

  const dotIndex = name.lastIndexOf(".");
  const ext = dotIndex !== -1 ? name.slice(dotIndex) : "";
  const base = dotIndex !== -1 ? name.slice(0, dotIndex) : name;

  const shortenedBase =
    base.length > maxLength
      ? base.slice(0, maxLength / 2) + "..." + base.slice(-maxLength / 2)
      : base;

  return shortenedBase + ext;
}
