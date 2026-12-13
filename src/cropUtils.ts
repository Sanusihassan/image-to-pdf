// Canvas helpers for cropping images before they become PDF pages.
// Crop rects are fractions (0-1) of the image as the user sees it,
// i.e. after the card's rotation has been applied.

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const FULL_RECT: Rect = { x: 0, y: 0, w: 1, h: 1 };

/** File types the crop tool can edit (the browser can show them and the server re-encodes them) */
export const CROPPABLE = /\.(jpe?g|png|bmp|webp)$/i;

export function isFullRect(r: Rect | null | undefined): boolean {
  return !r || (r.x <= 0.001 && r.y <= 0.001 && r.w >= 0.999 && r.h >= 0.999);
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Draws the image turned clockwise by `rotation` degrees, scaled so its longer side is at most maxSide */
export function renderRotated(
  img: HTMLImageElement,
  rotation: number,
  maxSide = 1600
): HTMLCanvasElement {
  const r = ((rotation % 360) + 360) % 360;
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const turned = r === 90 || r === 270;
  const canvas = document.createElement("canvas");
  canvas.width = turned ? h : w;
  canvas.height = turned ? w : h;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((r * Math.PI) / 180);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  return canvas;
}

export function cropCanvas(src: HTMLCanvasElement, r: Rect): HTMLCanvasElement {
  const sx = Math.round(r.x * src.width);
  const sy = Math.round(r.y * src.height);
  const sw = Math.max(1, Math.round(r.w * src.width));
  const sh = Math.max(1, Math.round(r.h * src.height));
  const out = document.createElement("canvas");
  out.width = sw;
  out.height = sh;
  out.getContext("2d")!.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);
  return out;
}

/** The same region after the image is turned a further 90° clockwise */
export function rotateRect90(r: Rect): Rect {
  return { x: 1 - (r.y + r.h), y: r.x, w: r.h, h: r.w };
}

/**
 * Finds plain borders (white margins, black bars, transparent edges) around
 * the picture: the rows/columns at each edge that are (almost) all the
 * colour of the corners. Returns null when there is nothing to trim.
 */
export function detectBorders(source: HTMLCanvasElement): Rect | null {
  const scale = Math.min(1, 600 / Math.max(source.width, source.height));
  const W = Math.max(1, Math.round(source.width * scale));
  const H = Math.max(1, Math.round(source.height * scale));
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(source, 0, 0, W, H);
  const d = ctx.getImageData(0, 0, W, H).data;

  const px = (x: number, y: number) => (y * W + x) * 4;
  const corners = [px(0, 0), px(W - 1, 0), px(0, H - 1), px(W - 1, H - 1)];
  const same = (a: number, b: number) =>
    (d[a + 3] < 16 && d[b + 3] < 16) ||
    (Math.abs(d[a] - d[b]) <= 28 &&
      Math.abs(d[a + 1] - d[b + 1]) <= 28 &&
      Math.abs(d[a + 2] - d[b + 2]) <= 28 &&
      Math.abs(d[a + 3] - d[b + 3]) <= 28);
  // background = the corner colour shared by most corners
  let bg = corners[0];
  let best = -1;
  for (const a of corners) {
    const n = corners.filter((b) => same(a, b)).length;
    if (n > best) {
      best = n;
      bg = a;
    }
  }

  // a line is border when at most 1% of its pixels differ from the background
  const rowIsBorder = (y: number, x0: number, x1: number) => {
    let off = 0;
    const limit = Math.max(1, (x1 - x0) * 0.01);
    for (let x = x0; x < x1; x++) if (!same(px(x, y), bg) && ++off > limit) return false;
    return true;
  };
  const colIsBorder = (x: number, y0: number, y1: number) => {
    let off = 0;
    const limit = Math.max(1, (y1 - y0) * 0.01);
    for (let y = y0; y < y1; y++) if (!same(px(x, y), bg) && ++off > limit) return false;
    return true;
  };

  let top = 0;
  while (top < H && rowIsBorder(top, 0, W)) top++;
  let bottom = H;
  while (bottom > top && rowIsBorder(bottom - 1, 0, W)) bottom--;
  if (bottom - top < 2) return null;
  let left = 0;
  while (left < W && colIsBorder(left, top, bottom)) left++;
  let right = W;
  while (right > left && colIsBorder(right - 1, top, bottom)) right--;
  if (right - left < 2) return null;

  const rect = { x: left / W, y: top / H, w: (right - left) / W, h: (bottom - top) / H };
  if (rect.w < 0.05 || rect.h < 0.05 || isFullRect(rect) || rect.w * rect.h > 0.995) return null;
  return rect;
}

/** Key the server can match: the sanitised name without its last extension (as the API saves uploads) */
export function cropKey(fileName: string, sanitize: (s: string) => string): string {
  return sanitize(fileName.replace(/\.[^.]*$/, ""));
}

export type Pt = [number, number];

/** The same corners after the image is turned a further 90° clockwise */
export function rotatePts90(pts: Pt[]): Pt[] {
  return pts.map(([x, y]) => [1 - y, x] as Pt).map((_, i, a) => a[(i + 3) % 4]);
}

/** Solves the homography that maps the unit square's corners onto quad (tl, tr, br, bl) */
function homography(src: Pt[], dst: Pt[]): number[] {
  const A: number[][] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  }
  // Gaussian elimination on the 8x9 augmented matrix
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k];
    }
  }
  return [...A.map((row, i) => row[8] / A[i][i]), 1];
}

/** Straightens the quad (fractions of src) into an upright picture, longest side at most maxSide */
export function warpQuad(src: HTMLCanvasElement, quad: Pt[], maxSide = 500): HTMLCanvasElement {
  const P = quad.map(([x, y]) => [x * (src.width - 1), y * (src.height - 1)] as Pt);
  const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const w0 = Math.max(dist(P[0], P[1]), dist(P[3], P[2]));
  const h0 = Math.max(dist(P[0], P[3]), dist(P[1], P[2]));
  const s = Math.min(1, maxSide / Math.max(w0, h0, 1));
  const W = Math.max(2, Math.round(w0 * s));
  const H = Math.max(2, Math.round(h0 * s));
  const m = homography([[0, 0], [1, 0], [1, 1], [0, 1]], P);
  const sctx = src.getContext("2d", { willReadFrequently: true })!;
  const sd = sctx.getImageData(0, 0, src.width, src.height).data;
  const out = document.createElement("canvas");
  out.width = W;
  out.height = H;
  const octx = out.getContext("2d")!;
  const img = octx.createImageData(W, H);
  const od = img.data;
  for (let j = 0; j < H; j++) {
    const v = j / (H - 1);
    for (let i = 0; i < W; i++) {
      const u = i / (W - 1);
      const z = m[6] * u + m[7] * v + m[8];
      const x = Math.min(src.width - 1, Math.max(0, Math.round((m[0] * u + m[1] * v + m[2]) / z)));
      const y = Math.min(src.height - 1, Math.max(0, Math.round((m[3] * u + m[4] * v + m[5]) / z)));
      const si = (y * src.width + x) * 4;
      const oi = (j * W + i) * 4;
      od[oi] = sd[si];
      od[oi + 1] = sd[si + 1];
      od[oi + 2] = sd[si + 2];
      od[oi + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  return out;
}

/** Asks the API for the page's corners in the given (already rotated) picture. Premium only. */
export async function detectDocument(
  canvas: HTMLCanvasElement
): Promise<
  | { found: boolean; corners: Pt[]; tokensCharged?: number }
  | { error: string; required?: number; available?: number }
> {
  const scale = Math.min(1, 1200 / Math.max(canvas.width, canvas.height));
  const small = document.createElement("canvas");
  small.width = Math.round(canvas.width * scale);
  small.height = Math.round(canvas.height * scale);
  small.getContext("2d")!.drawImage(canvas, 0, 0, small.width, small.height);
  const blob: Blob | null = await new Promise((r) => small.toBlob(r, "image/jpeg", 0.9));
  if (!blob) return { error: "INVALID_IMAGE" };
  const form = new FormData();
  form.append("image", blob, "page.jpg");
  const url =
    process.env.NODE_ENV === "development"
      ? "http://localhost:8000/api/detect-document"
      : "/api/detect-document";
  try {
    const res = await fetch(url, { method: "POST", body: form, credentials: "include" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok)
      return { error: data.errcode || String(res.status), required: data.required, available: data.available };
    return { found: !!data.found, corners: data.corners, tokensCharged: data._usage?.tokensCharged };
  } catch {
    return { error: "NETWORK" };
  }
}
