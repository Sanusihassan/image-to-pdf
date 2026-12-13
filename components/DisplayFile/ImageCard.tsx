import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ActionDiv } from "./ActionDiv";
import { Tooltip } from "react-tooltip";
import { useDispatch, useSelector } from "react-redux";
import {
  getFileDetailsTooltipContent,
  sanitizeKey,
  shortenFileName,
} from "../../src/utils";
import { Loader } from "./Loader";
import type { edit_page, errors } from "../../src/content";
import { useFileStore } from "../../src/file-store";
import { CropModal } from "./CropModal";
import {
  CROPPABLE,
  cropCanvas,
  cropKey,
  loadImage,
  renderRotated,
  warpQuad,
} from "../../src/cropUtils";
import type { ToolState, ImageToPDFSettings } from "../../src/store";

interface ImageCardProps {
  index: number;
  provided: any;
  extension: string;
  errors: errors;
  file: File;
  fileDetailProps: [string, string, string];
  loader_text: string;
  cropContent?: edit_page["cropContent"];
}

// Margin values in pixels for preview
const MARGIN_VALUES: Record<ImageToPDFSettings["margins"], number> = {
  none: 0,
  small: 6,
  medium: 12,
  large: 20,
};

// Page aspect ratios (height/width for portrait mode)
const PAGE_ASPECT_RATIOS: Record<string, number> = {
  a0paper: 1189 / 841,
  a1paper: 841 / 594,
  a2paper: 594 / 420,
  a3paper: 420 / 297,
  a4paper: 297 / 210,
  a5paper: 210 / 148,
  a6paper: 148 / 105,
  b0paper: 1414 / 1000,
  b1paper: 1000 / 707,
  b2paper: 707 / 500,
  b3paper: 500 / 353,
  b4paper: 353 / 250,
  b5paper: 250 / 176,
  letterpaper: 279 / 216,
  legalpaper: 356 / 216,
  tabloidpaper: 432 / 279,
};

const ImageCard: React.FC<ImageCardProps> = ({
  index,
  provided,
  extension,
  errors,
  file,
  fileDetailProps,
  loader_text,
  cropContent,
}) => {
  const [showLoader, setShowLoader] = useState(true);
  const [showImg, setShowImg] = useState(false);
  // width / height of the loaded image, for the "Same as image" page size
  const [imgRatio, setImgRatio] = useState<number | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [tooltipSize, setToolTipSize] = useState("");
  const dispatch = useDispatch();

  const settings = useSelector(
    (state: { tool: ToolState }) => state.tool.imageToPDFSettings
  );

  const processFile = useCallback(async () => {
    if (extension) {
      try {
        setShowLoader(true);
        const reader = new FileReader();
        reader.onload = function (event: ProgressEvent<FileReader>) {
          const url = (event.target as FileReader).result as string;
          setImageUrl(url);
        };
        reader.readAsDataURL(file);
      } catch (error) {
        console.error("Error processing files:", error);
      } finally {
        setShowLoader(false);
      }
    }
  }, [extension, file]);

  useEffect(() => {
    let isSubscribed = true;
    getFileDetailsTooltipContent(
      file,
      ...fileDetailProps,
      dispatch,
      errors
    ).then((size) => {
      if (isSubscribed) setToolTipSize(size);
    });
    processFile();
    return () => {
      isSubscribed = false;
    };
  }, [file, fileDetailProps, dispatch, errors, processFile]);

  const sanitizedKey = useMemo(
    () => (file.name ? sanitizeKey(file.name.split(".")[0]) : null),
    [file.name]
  );

  const rotation = useSelector((state: { tool: ToolState }) => {
    if (!sanitizedKey) return null;
    return state.tool.rotations?.find((r) => r.k === sanitizedKey) || null;
  });

  // ---- crop ----
  const { files } = useFileStore();
  const canCrop = !!cropContent && CROPPABLE.test(file.name);
  const ownCropKey = useMemo(() => cropKey(file.name, sanitizeKey), [file.name]);
  const crop = useSelector((state: { tool: ToolState }) =>
    state.tool.crops?.find((c) => c.k === ownCropKey) || null
  );
  const quad = useSelector((state: { tool: ToolState }) =>
    state.tool.quads?.find((q) => q.k === ownCropKey) || null
  );
  const allCropKeys = useMemo(
    () => files.filter((f) => CROPPABLE.test(f.name)).map((f) => cropKey(f.name, sanitizeKey)),
    [files]
  );
  const [cropOpen, setCropOpen] = useState(false);
  // a small image of the cropped (and rotated) picture for the card
  const [croppedUrl, setCroppedUrl] = useState("");
  const [croppedRatio, setCroppedRatio] = useState<number | null>(null);
  useEffect(() => {
    if ((!crop && !quad) || !imageUrl) {
      setCroppedUrl("");
      setCroppedRatio(null);
      return;
    }
    let alive = true;
    loadImage(imageUrl).then((img) => {
      if (!alive) return;
      const view = renderRotated(img, rotation?.r || 0, 800);
      const out = quad ? warpQuad(view, quad.pts, 500) : cropCanvas(view, crop!);
      setCroppedRatio(out.width / out.height);
      setCroppedUrl(out.toDataURL("image/jpeg", 0.85));
    });
    return () => {
      alive = false;
    };
  }, [crop, quad, imageUrl, rotation]);

  // Calculate page preview styles based on settings
  const pagePreview = useMemo(() => {
    if (!settings) {
      return {
        aspectRatio: 297 / 210, // Default A4 portrait
        margin: 6,
        isLandscape: false,
        sizeLabel: "A4",
      };
    }

    const margin = MARGIN_VALUES[settings.margins];

    // "Same as image": the page has the (rotated) image's own shape
    if (settings.pageSize === "fit") {
      const turned = rotation?.r === 90 || rotation?.r === 270;
      const ratio = croppedRatio
        ? croppedRatio
        : imgRatio
          ? turned ? 1 / imgRatio : imgRatio
          : 210 / 297;
      return { aspectRatio: ratio, margin, isLandscape: ratio > 1, sizeLabel: "" };
    }

    // PAGE_ASPECT_RATIOS are height / width; CSS aspect-ratio is width / height
    const baseRatio =
      PAGE_ASPECT_RATIOS[settings.pageSize] || PAGE_ASPECT_RATIOS.a4paper;
    const isLandscape = settings.pageOrientation === "landscape";
    const aspectRatio = isLandscape ? baseRatio : 1 / baseRatio;
    const sizeLabel = settings.pageSize.replace("paper", "").toUpperCase();

    return { aspectRatio, margin, isLandscape, sizeLabel };
  }, [settings, imgRatio, rotation, croppedRatio]);

  const imageTransform = useMemo(() => {
    if (!rotation) return undefined;
    const scale = rotation.r === 90 || rotation.r === 270 ? 0.75 : 1;
    return `rotate(${rotation.r}deg) scale(${scale})`;
  }, [rotation]);

  return (
    <div
      className="drag-element-img"
      data-tooltip-id={`image_tooltip_${index}`}
      data-tooltip-html={tooltipSize}
      data-tooltip-place="top"
      {...provided.dragHandleProps}
    >
      <ActionDiv
        extension={extension}
        fileName={file.name}
        onCrop={canCrop ? () => setCropOpen(true) : undefined}
        cropLabel={cropContent?.crop}
        cropped={!!crop || !!quad}
      />
      {cropOpen && cropContent && (
        <CropModal
          imageUrl={imageUrl}
          rotation={rotation?.r || 0}
          fileKey={ownCropKey}
          allKeys={allCropKeys}
          content={cropContent}
          onClose={() => setCropOpen(false)}
        />
      )}

      {showLoader && <Loader loader_text={loader_text} />}

      <bdi>
        <Tooltip id={`image_tooltip_${index}`} />
      </bdi>

      {/* Page Preview Wrapper - maintains card flow in grid */}
      <div className="page-preview-wrapper">
        {/* Page Preview - shows orientation & aspect ratio */}
        <div
          className="page-preview"
          style={{
            aspectRatio: pagePreview.aspectRatio,
            padding: pagePreview.margin,
          }}
        >
          {/* Margin indicator lines */}
          {pagePreview.margin > 0 && (
            <div
              className="margin-indicator"
              style={{
                inset: pagePreview.margin,
              }}
            />
          )}

          {/* Image container */}
          <div className="image-container">
            <img
              className={`preview-image ${showImg ? "loaded" : ""}`}
              src={croppedUrl || imageUrl}
              alt={`Selected file ${index}`}
              draggable={false}
              style={{ transform: croppedUrl ? undefined : imageTransform }}
              onError={() => setShowImg(false)}
              onLoad={(e) => {
                const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                if (w && h && !croppedUrl) setImgRatio(w / h);
                setShowLoader(false);
                setShowImg(true);
              }}
            />
          </div>

          {/* Page fold decoration */}
          <div className="page-fold" />
        </div>
      </div>

      {/* Settings indicator */}
      <div className="settings-indicator">
        {pagePreview.sizeLabel && <span className="size-label">{pagePreview.sizeLabel}</span>}
        <span className="orientation-icon">
          {pagePreview.isLandscape ? "⇔" : "⇕"}
        </span>
      </div>

      <p className="file-name">{shortenFileName(file.name)}</p>
    </div>
  );
};

export default ImageCard;
