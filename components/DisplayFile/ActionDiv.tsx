import { RefreshIcon, TrashIcon } from "@heroicons/react/solid";
import { Crop, Eye, EyeOff, LockKeyholeOpen } from "lucide-react";
import type { errors as _ } from "../../src/content";

import { useDispatch, useSelector } from "react-redux";
import { useFileStore } from "../../src/file-store";
import { sanitizeKey } from "../../src/utils";
import { cropKey, rotatePts90, rotateRect90 } from "../../src/cropUtils";
import { setField, type ToolState } from "../../src/store";
import type { SetStateAction, Dispatch } from "react";
import { useState } from "react";

export type ActionProps = {
  extension: string;
  fileName: string;
  setPassword?: Dispatch<SetStateAction<string>>;
  needsPassword?: boolean;
  /** shown for images that can be cropped */
  onCrop?: () => void;
  cropLabel?: string;
  cropped?: boolean;
};

export const ActionDiv = ({
  extension,
  fileName,
  setPassword,
  needsPassword,
  onCrop,
  cropLabel,
  cropped,
}: ActionProps) => {
  const { files, setFiles } = useFileStore();
  const dispatch = useDispatch();
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const rotations = useSelector(
    (state: { tool: ToolState }) => state.tool.rotations
  );
  const crops = useSelector((state: { tool: ToolState }) => state.tool.crops);
  const quads = useSelector((state: { tool: ToolState }) => state.tool.quads);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    const newFiles = files.filter((file) => file.name !== fileName);
    setFiles(newFiles);
    const ck = cropKey(fileName, sanitizeKey);
    if (crops.some((c) => c.k === ck) || quads.some((q) => q.k === ck)) {
      dispatch(
        setField({
          crops: crops.filter((c) => c.k !== ck),
          quads: quads.filter((q) => q.k !== ck),
        })
      );
    }
  };

  const handleRotate = () => {
    const k = sanitizeKey(fileName.split(".")[0]);
    const existingRotation =
      rotations && k ? rotations.find((r) => r.k === k) : null;
    const newRotation = existingRotation ? existingRotation.r + 90 : 90;

    dispatch(
      setField({
        rotations: [
          ...rotations.filter((r) => r.k !== k),
          { k, r: newRotation % 360 },
        ],
      })
    );
    // keep the crop on the same part of the picture
    const ck = cropKey(fileName, sanitizeKey);
    const crop = crops.find((c) => c.k === ck);
    if (crop) {
      dispatch(
        setField({
          crops: [
            ...crops.filter((c) => c.k !== ck),
            { k: ck, ...rotateRect90(crop) },
          ],
        })
      );
    }
    const quad = quads.find((q) => q.k === ck);
    if (quad) {
      dispatch(
        setField({
          quads: [
            ...quads.filter((q) => q.k !== ck),
            { k: ck, pts: rotatePts90(quad.pts) },
          ],
        })
      );
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (setPassword && passwordInput.trim()) {
      setPassword(passwordInput);
    }
  };

  const togglePasswordVisibility = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // Prevent form submission
    setShowPassword((prev) => !prev);
  };

  return (
    // action-div
    <>
      <div
        className={`action-div d-flex ${
          extension === ".html"
            ? "justify-content-end"
            : "justify-content-between"
        }`}
      >
        <button className="btn btn-light" onClick={(e) => handleClick(e)}>
          <TrashIcon className="icon hero-icon" />
        </button>
        {onCrop && (
          <button
            className={`btn btn-light${cropped ? " active" : ""}`}
            onClick={onCrop}
            aria-label={cropLabel}
            title={cropLabel}
            aria-pressed={cropped}
          >
            <Crop className="hero-icon" size={18} />
          </button>
        )}
        <button className="btn btn-light" onClick={handleRotate}>
          <RefreshIcon className="hero-icon" />
        </button>
      </div>
      {needsPassword ? (
        <form>
          <div className="password-input-row mt-5">
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoFocus
              />
              <button
                type="button"
                className="show-password"
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              <button
                type="submit"
                className="submit-btn"
                disabled={!passwordInput.trim()}
                onClick={handlePasswordSubmit}
              >
                <LockKeyholeOpen size={16} />
              </button>
            </div>
          </div>
        </form>
      ) : null}
    </>
  );
};
