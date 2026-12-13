import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ReactCrop, { type Crop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { useDispatch, useSelector } from "react-redux";
import { Crown, RotateCcw, ScanLine, X } from "lucide-react";
import { setField, type ToolState } from "../../src/store";
import type { edit_page } from "../../src/content";
import { getLanguage } from "../../src/language";
import {
  detectBorders,
  isFullRect,
  loadImage,
  renderRotated,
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
  const isSubscribed = useSelector(
    (s: { tool: ToolState }) => s.tool.subscriptionStatus
  );
  const existing = crops.find((c) => c.k === fileKey);

  const [viewUrl, setViewUrl] = useState("");
  const [crop, setCrop] = useState<Crop>(existing ? toPercent(existing) : FULL_CROP);
  const [note, setNote] = useState("");
  const [showUpsell, setShowUpsell] = useState(false);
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
    const r = currentRect();
    const rest = crops.filter((c) => !keys.includes(c.k));
    const next =
      isFullRect(r) || r.w < 0.01 || r.h < 0.01
        ? rest
        : [...rest, ...keys.map((k) => ({ k, ...r }))];
    dispatch(setField({ crops: next }));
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

  const applyAll = () => {
    if (isSubscribed) save(allKeys);
    else setShowUpsell(true);
  };

  const btn =
    "inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors";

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
          {viewUrl ? (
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
          ) : (
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-gray-200 px-4 pt-3">
          <button
            type="button"
            onClick={trim}
            className={`${btn} border-gray-300 text-gray-700 hover:bg-gray-50`}
          >
            <ScanLine size={16} />
            {content.trim}
          </button>
          <button
            type="button"
            onClick={() => {
              setCrop(FULL_CROP);
              setNote("");
            }}
            className={`${btn} border-gray-300 text-gray-700 hover:bg-gray-50`}
          >
            <RotateCcw size={16} />
            {content.reset}
          </button>
          {note && <span className="text-sm text-gray-500">{note}</span>}
        </div>

        {showUpsell && (
          <div className="mx-4 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
            <span>{content.premium_hint}</span>
            <a
              href={`${lang && lang !== "en" ? `/${lang}` : ""}/pricing/`}
              className="font-semibold underline"
            >
              {content.view_plans}
            </a>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2 px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className={`${btn} border-gray-300 text-gray-700 hover:bg-gray-50`}
          >
            {content.cancel}
          </button>
          {allKeys.length > 1 && (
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
