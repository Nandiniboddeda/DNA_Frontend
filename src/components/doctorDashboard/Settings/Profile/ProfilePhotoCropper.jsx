import { useState, useRef, useCallback } from "react";
import ReactCrop, { centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

function centerAspectCrop(mediaWidth, mediaHeight) {
  return centerCrop(
    makeAspectCrop({ unit: "%", width: 80 }, 1, mediaWidth, mediaHeight),
    mediaWidth,
    mediaHeight
  );
}

export function dataURLtoBlob(dataURL) {
  const [header, data] = dataURL.split(",");
  const mime = header.match(/:(.*?);/)[1];
  const binary = atob(data);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

export default function ProfilePhotoCropper({ onCropComplete }) {
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [phase, setPhase] = useState("upload"); // "upload" | "crop" | "done"

  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageSrc(e.target.result);
      setCrop(undefined);
      setCompletedCrop(null);
      setPhase("crop");
    };
    reader.readAsDataURL(file);
  };

  const onInputChange = (e) => handleFile(e.target.files[0]);

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const onImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    setCrop(centerAspectCrop(naturalWidth, naturalHeight));
  };

  const handleCrop = useCallback(() => {
    const image = imgRef.current;
    const canvas = canvasRef.current;
    if (!image || !completedCrop?.width || !canvas) return;

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const OUTPUT = 400;
    canvas.width = OUTPUT;
    canvas.height = OUTPUT;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";

    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      OUTPUT,
      OUTPUT
    );

    const url = canvas.toDataURL("image/jpeg", 0.92);
    setPreviewUrl(url);
    setPhase("done");
    if (onCropComplete) onCropComplete(url, dataURLtoBlob(url));
  }, [completedCrop, onCropComplete]);

  const handleReCrop = () => setPhase("crop");
  const handleReUpload = () => {
    setImageSrc(null);
    setPreviewUrl(null);
    setCrop(undefined);
    setCompletedCrop(null);
    setPhase("upload");
  };

  return (
    <>
      <style>{`
        .ppc-wrapper {
          font-family: 'Segoe UI', sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 28px 24px;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 32px rgba(0,0,0,0.09);
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* ── Upload ── */
        .ppc-dropzone {
          width: 100%;
          min-height: 240px;
          border: 2px dashed #e0e0e0;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          gap: 10px;
          padding: 32px 20px;
          box-sizing: border-box;
        }
        .ppc-dropzone:hover {
          border-color: #c0001a;
          background: #fff8f8;
        }
        .ppc-upload-title {
          margin: 0;
          font-weight: 700;
          font-size: 1.05rem;
          color: #1a1a1a;
        }
        .ppc-upload-sub {
          margin: 0;
          font-size: 0.82rem;
          color: #aaa;
        }
        .ppc-upload-badge {
          margin-top: 4px;
          padding: 4px 12px;
          background: #f5f5f5;
          border-radius: 20px;
          font-size: 0.72rem;
          color: #888;
          font-weight: 600;
          letter-spacing: 0.08em;
        }

        /* ── Crop phase ── */
        .ppc-crop-phase {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          width: 100%;
        }
        .ppc-hint {
          margin: 0;
          font-size: 0.78rem;
          color: #bbb;
          letter-spacing: 0.04em;
          text-align: center;
        }

        /*
          KEY FIX: The wrapper is light grey so there's no black.
          ReactCrop and its img are constrained to not overflow.
        */
        .ppc-crop-area {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          background: #f0f0f0;
          border-radius: 10px;
          overflow: hidden;
          box-sizing: border-box;
        }

        /* Force ReactCrop container to stay within width */
        .ppc-crop-area .ReactCrop {
          max-width: 100% !important;
          display: block;
        }

        /* The actual img inside ReactCrop must not overflow */
        .ppc-crop-area .ReactCrop img {
          max-width: 100% !important;
          max-height: 400px;
          width: auto !important;
          height: auto !important;
          display: block;
          object-fit: contain;
        }

        /* ── Buttons ── */
        .ppc-btn-row {
          display: flex;
          gap: 10px;
          margin-top: 4px;
          flex-wrap: wrap;
          justify-content: center;
          width: 100%;
        }
        .ppc-btn-primary {
          padding: 11px 32px;
          background: #c0001a;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: background 0.2s, opacity 0.2s;
          flex: 1;
          max-width: 200px;
        }
        .ppc-btn-primary:hover:not(:disabled) { background: #a30016; }
        .ppc-btn-primary:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .ppc-btn-secondary {
          padding: 11px 24px;
          background: transparent;
          color: #555;
          border: 1.5px solid #ddd;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
          flex: 1;
          max-width: 200px;
        }
        .ppc-btn-secondary:hover { border-color: #c0001a; color: #c0001a; }

        /* ── Done phase ── */
        .ppc-done-phase {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          width: 100%;
        }
        .ppc-preview-ring {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          padding: 4px;
          background: linear-gradient(135deg, #c0001a, #4e0000);
          box-shadow: 0 4px 24px rgba(192,0,26,0.25);
          flex-shrink: 0;
          box-sizing: border-box;
        }
        .ppc-preview-img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          display: block;
        }
        .ppc-done-title {
          margin: 0;
          font-weight: 700;
          font-size: 1.05rem;
          color: #1a1a1a;
        }
        .ppc-done-sub {
          margin: 0;
          font-size: 0.82rem;
          color: #aaa;
        }

        /* ── Mobile ── */
        @media (max-width: 480px) {
          .ppc-wrapper {
            padding: 16px 12px;
            border-radius: 12px;
            max-width: 100%;
          }
          .ppc-crop-area .ReactCrop img {
            max-height: 280px;
          }
          .ppc-preview-ring {
            width: 110px;
            height: 110px;
          }
          .ppc-btn-primary,
          .ppc-btn-secondary {
            padding: 10px 16px;
            font-size: 0.85rem;
          }
        }
      `}</style>

      <div className="ppc-wrapper">
        <canvas ref={canvasRef} style={{ display: "none" }} />

        {/* ── UPLOAD ── */}
        {phase === "upload" && (
          <label
            className="ppc-dropzone"
            style={{
              borderColor: isDragging ? "#c0001a" : undefined,
              background: isDragging ? "#fff5f5" : undefined,
            }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
          >
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={onInputChange}
            />
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#c0001a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              <polyline points="16 3 19 6 16 9" />
              <line x1="19" y1="6" x2="12" y2="6" />
            </svg>
            <p className="ppc-upload-title">Upload Profile Photo</p>
            <p className="ppc-upload-sub">Drag & drop or click to browse</p>
            <span className="ppc-upload-badge">JPG · PNG · WEBP</span>
          </label>
        )}

        {/* ── CROP ── */}
        {phase === "crop" && imageSrc && (
          <div className="ppc-crop-phase">
            <p className="ppc-hint">Drag the handles to adjust · Square crop locked</p>

            <div className="ppc-crop-area">
              <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={9/16}
                keepSelection
              >
                <img
                  ref={imgRef}
                  src={imageSrc}
                  alt="crop source"
                  onLoad={onImageLoad}
                />
              </ReactCrop>
            </div>

            <div className="ppc-btn-row">
              <button className="ppc-btn-secondary" onClick={handleReUpload}>
                Change Photo
              </button>
              <button
                className="ppc-btn-primary"
                onClick={handleCrop}
                disabled={!completedCrop?.width}
              >
                Crop & Save
              </button>
            </div>
          </div>
        )}

        {/* ── DONE ── */}
        {phase === "done" && previewUrl && (
          <div className="ppc-done-phase">
            <div className="ppc-preview-ring">
              <img src={previewUrl} alt="profile" className="ppc-preview-img" />
            </div>
            <p className="ppc-done-title">Profile Photo Ready</p>
            <p className="ppc-done-sub">Square crop · 400 × 400 px</p>
            <div className="ppc-btn-row">
              <button className="ppc-btn-secondary" onClick={handleReCrop}>Re-crop</button>
              <button className="ppc-btn-secondary" onClick={handleReUpload}>New Photo</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
