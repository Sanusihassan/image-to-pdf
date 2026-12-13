import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ReactCrop, { type Crop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { useDispatch, useSelector } from "react-redux";
import { Crop as CropIcon, Crown, FileScan, RotateCcw, ScanLine, X } from "lucide-react";
import { setField, type ToolState } from "../../src/store";
import type { edit_page } from "../../src/content";
import { getLanguage } from "../../src/language";
import {
  detectBorders,
  detectDocument,
  isFullRect,
  loadImage,
  renderRotated,
  type Pt,
  type Rect,
} from "../../src/cropUtils";

interface CropModalProps {
  imageUrl: string;
  rotation: number;
  fileKey: string;
  /** keys of every croppable image in the list, for "Apply to all" */
  allKeys: string[];
  content: edit_page["cropContent"];
  onClose: () => void;
}

const toPercent = (r: Rect): Crop => ({
  unit: "%",
  x: r.x * 100,
  y: r.y * 100,
  width: r.w * 100,
  height: r.h * 100,
});

const FULL_CROP: Crop = { unit: "%", x: 0, y: 0, width: 100, height: 100 };
const INSET_QUAD: Pt[] = [
  [0.05, 0.05],
  [0.95, 0.05],
  [0.95, 0.95],
  [0.05, 0.95],
];

/** Four draggable corners over the picture, with the outside dimmed */
const QuadEditor: React.FC<{
  src: string;
  alt: string;
  pts: Pt[];
  onChange: (pts: Pt[]) => void;
}> = ({ src, alt, pts, onChange }) => {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);

  const move = (e: React.PointerEvent) => {
    if (drag.current === null || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    const next = pts.map((p, i) => (i === drag.current ? ([x, y] as Pt) : p));
    onChange(next);
  };

  const poly = pts.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <div
      ref={box}
      className="relative inline-block select-none"
      style={{ touchAction: "none" }}
      onPointerMove={move}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{ maxHeight: "62vh", maxWidth: "100%", display: "block" }}
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
      >
        <path
          d={`M0,0H1V1H0Z M${pts.map(([x, y]) => `${x},${y}`).join("L")}Z`}
          fillRule="evenodd"
          fill="rgba(0,0,0,0.45)"
        />
        <polygon
          points={poly}
          fill="none"
          stroke="#3b82f6"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {pts.map(([x, y], i) => (
        <span
          key={i}
          role="slider"
          aria-label={`corner ${i + 1}`}
          aria-valuenow={Math.round(x * 100)}
          className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-white bg-blue-500 shadow"
          style={{ left: `${x * 100}%`, top: `${y * 100}%`, touchAction: "none" }}
          onPointerDown={(e) => {
            e.preventDefault();
            drag.current = i;
            box.current?.setPointerCapture(e.pointerId);
          }}
        />
      ))}
    </div>
  );
};

export const CropModal: React.FC<CropModalProps> = ({
  imageUrl,
  rotation,
  fileKey,
  allKeys,
  content,
  onClose,
}) => {
  const dispatch = useDispatch();
  const crops = useSelector((s: { tool: ToolState }) => s.tool.crops);
  const quads = useSelector((s: { tool: ToolState }) => s.tool.quads);
  const isSubscribed = useSelector(
    (s: { tool: ToolState }) => s.tool.subscriptionStatus
  );
  const existing = crops.find((c) => c.k === fileKey);
  const existingQuad = quads.find((q) => q.k === fileKey);

  const [viewUrl, setViewUrl] = useState("");
  const [crop, setCrop] = useState<Crop>(existing ? toPercent(existing) : FULL_CROP);
  const [mode, setMode] = useState<"rect" | "quad">(existingQuad ? "quad" : "rect");
  const [quad, setQuad] = useState<Pt[]>(existingQuad ? existingQuad.pts : INSET_QUAD);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  // an upsell line under the tools: plans for free users, a recharge for subscribers out of AI tokens
  const [upsell, setUpsell] = useState("");
  const [upsellRecharge, setUpsellRecharge] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lang = getLanguage();

  // the image as it will be placed on the page (rotation applied)
  useEffect(() => {
    let alive = true;
    loadImage(imageUrl).then((img) => {
      if (!alive) return;
      const canvas = renderRotated(img, rotation);
      canvasRef.current = canvas;
      setViewUrl(canvas.toDataURL("image/png"));
    });
    return () => {
      alive = false;
    };
  }, [imageUrl, rotation]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const currentRect = (): Rect => {
    const c = crop.unit === "%" ? crop : FULL_CROP;
    const clamp = (v: number) => Math.min(1, Math.max(0, v / 100));
    return { x: clamp(c.x), y: clamp(c.y), w: clamp(c.width), h: clamp(c.height) };
  };

  const save = (keys: string[]) => {
    const restCrops = crops.filter((c) => !keys.includes(c.k));
    const restQuads = quads.filter((q) => !keys.includes(q.k));
    if (mode === "quad") {
      dispatch(
        setField({ crops: restCrops, quads: [...restQuads, { k: fileKey, pts: quad }] })
      );
    } else {
      const r = currentRect();
      const next =
        isFullRect(r) || r.w < 0.01 || r.h < 0.01
          ? restCrops
          : [...restCrops, ...keys.map((k) => ({ k, ...r }))];
      dispatch(setField({ crops: next, quads: restQuads }));
    }
    onClose();
  };

  const trim = () => {
    if (!canvasRef.current) return;
    const r = detectBorders(canvasRef.current);
    if (r) {
      setCrop(toPercent(r));
      setNote("");
    } else {
      setNote(content.no_border);
    }
  };

  const detect = useCallback(async () => {
    if (!isSubscribed) {
      setUpsell(content.detect_premium);
      setUpsellRecharge(false);
      return;
    }
    if (!canvasRef.current || busy) return;
    setBusy(true);
    setNote(content.detecting);
    const res = await detectDocument(canvasRef.current);
    setBusy(false);
    if ("error" in res) {
      if (res.error === "PREMIUM_REQUIRED") {
        setNote("");
        setUpsell(content.detect_premium);
        setUpsellRecharge(false);
      } else if (res.error === "INSUFFICIENT_TOKENS") {
        setNote("");
        const short = Math.max(1, (res.required || 0) - (res.available || 0));
        setUpsell(content.no_tokens.replace("{n}", short.toLocaleString()));
        setUpsellRecharge(true);
      } else {
        setNote(content.detect_failed);
      }
      return;
    }
    setMode("quad");
    setQuad(res.found ? res.corners : INSET_QUAD);
    const used = res.tokensCharged
      ? content.tokens_used.replace("{n}", res.tokensCharged.toLocaleString())
      : "";
    setNote([res.found ? "" : content.not_found, used].filter(Boolean).join(" "));
  }, [isSubscribed, busy, content]);

  const applyAll = () => {
    if (isSubscribed) save(allKeys);
    else {
      setUpsell(content.premium_hint);
      setUpsellRecharge(false);
    }
  };

  const btn =
    "inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60";
  const plain = `${btn} border-gray-300 text-gray-700 hover:bg-gray-50`;

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-3 sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={content.title}
        className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          <h2 className="text-base font-semibold text-gray-800">{content.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.cancel}
            className="rounded-md p-1 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex min-h-[200px] flex-1 items-center justify-center overflow-auto bg-gray-100 p-3">
          {!viewUrl ? (
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
          ) : mode === "quad" ? (
            <QuadEditor src={viewUrl} alt={content.title} pts={quad} onChange={setQuad} />
          ) : (
            <ReactCrop
              crop={crop}
              onChange={(_, percent) => {
                setCrop(percent);
                setNote("");
              }}
              minWidth={16}
              minHeight={16}
              ruleOfThirds
            >
              <img
                src={viewUrl}
                alt={content.title}
                draggable={false}
                style={{ maxHeight: "62vh", maxWidth: "100%", display: "block" }}
              />
            </ReactCrop>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-gray-200 px-4 pt-3">
          <button type="button" onClick={detect} disabled={busy} className={plain}>
            {busy ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
            ) : (
              <FileScan size={16} />
            )}
            {content.detect}
            {!isSubscribed && <Crown size={14} className="text-amber-500" />}
          </button>
          {mode === "quad" ? (
            <button type="button" onClick={() => { setMode("rect"); setNote(""); }} className={plain}>
              <CropIcon size={16} />
              {content.rect_mode}
            </button>
          ) : (
            <>
              <button type="button" onClick={trim} className={plain}>
                <ScanLine size={16} />
                {content.trim}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCrop(FULL_CROP);
                  setNote("");
                }}
                className={plain}
              >
                <RotateCcw size={16} />
                {content.reset}
              </button>
            </>
          )}
          {note && <span className="text-sm text-gray-500">{note}</span>}
        </div>

        {upsell && (
          <div className="mx-4 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
            <span>{upsell}</span>
            <a
              href={`${lang && lang !== "en" ? `/${lang}` : ""}${upsellRecharge ? "/recharge/ai-tokens" : "/pricing/"}`}
              className="font-semibold underline"
            >
              {upsellRecharge ? content.recharge_link : content.view_plans}
            </a>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2 px-4 py-3">
          <button type="button" onClick={onClose} className={plain}>
            {content.cancel}
          </button>
          {allKeys.length > 1 && mode === "rect" && (
            <button
              type="button"
              onClick={applyAll}
              className={`${btn} border-[#273c75] text-[#273c75] hover:bg-[#273c75]/5`}
            >
              {!isSubscribed && <Crown size={16} className="text-amber-500" />}
              {content.apply_all}
            </button>
          )}
          <button
            type="button"
            onClick={() => save([fileKey])}
            className={`${btn} border-[#273c75] bg-[#273c75] text-white hover:bg-[#1f3060]`}
          >
            {content.apply}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
