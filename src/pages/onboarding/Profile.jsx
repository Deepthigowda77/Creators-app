import { useRef, useState } from "react";
import { AlertTriangle, ImageIcon, Plus, User, X } from "lucide-react";
import AuthShell from "../../components/AuthShell";
import { Button, ErrorText, Modal, TextField, cx } from "../../components/ui";
import { MOCK } from "../../lib/validators";

const MAX_MB = 5;

export default function Profile({ onSuccess, onClose }) {
  const fileRef = useRef();
  const [photo, setPhoto] = useState(null); // cropped data URL
  const [raw, setRaw] = useState(null); // uploaded image awaiting crop
  const [photoError, setPhotoError] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [username, setUsername] = useState("");
  const [userError, setUserError] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const pick = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (!["image/png", "image/jpeg"].includes(f.type))
      return setPhotoError("Unsupported file. Please use a PNG or JPG image.");
    if (f.size > MAX_MB * 1024 * 1024)
      return setPhotoError(
        `This file is too large. Please use a PNG or JPG under ${MAX_MB}MB.`,
      );
    setPhotoError("");
    setRaw(URL.createObjectURL(f));
  };

  const submit = () => {
    if (!photo) return setPhotoError("A profile photo is required.");
    if (MOCK.takenUsernames.includes(username.toLowerCase())) {
      setUserError("This username is already taken.");
      setSuggestions([
        `${username}.${last.toLowerCase() || "x"}`,
        `${username}_k`,
        `its${username}`,
      ]);
      return;
    }
    onSuccess({ first, last, username, photo });
  };

  const ready = first && last && username;

  return (
    <>
      <AuthShell width="max-w-[340px]" onClose={raw ? undefined : onClose}>
        <div className="relative">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute -right-2 -top-2 rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
            >
              <X size={16} />
            </button>
          )}

          <h2 className="text-center text-xl font-bold">
            Complete your profile
          </h2>
          <p className="mb-5 mt-2 text-center text-xs text-zinc-500">
            This is how fans will see you.
          </p>

          <div className="flex flex-col items-center">
            <button
              onClick={() => fileRef.current.click()}
              className={cx(
                "relative h-[54px] w-[54px] rounded-full bg-zinc-200",
                photoError && "ring-1 ring-danger",
              )}
            >
              {photo ? (
                <img
                  src={photo}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <User className="mx-auto text-zinc-500" size={22} />
              )}
              {!photo && (
                <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-white">
                  <Plus size={10} />
                </span>
              )}
            </button>
            {photo && (
              <button
                onClick={() => fileRef.current.click()}
                className="mt-1.5 text-[10px] underline"
              >
                Replace Photo
              </button>
            )}
            {photoError && (
              <p className="mt-2 flex items-center gap-1 text-[10px] text-danger">
                <AlertTriangle size={10} />
                {photoError}
              </p>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              hidden
              onChange={pick}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <TextField
              label="First Name"
              placeholder="First name"
              value={first}
              onChange={(e) => setFirst(e.target.value)}
            />
            <TextField
              label="Last Name"
              placeholder="Last name"
              value={last}
              onChange={(e) => setLast(e.target.value)}
            />
          </div>
          <TextField
            className="mt-3"
            label="Username"
            placeholder="Choose a username"
            value={username}
            error={userError}
            onChange={(e) => {
              setUsername(e.target.value.replace(/\s/g, ""));
              setUserError("");
              setSuggestions([]);
            }}
          />
          {suggestions.length > 0 && (
            <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-zinc-500">
              Try:
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setUsername(s);
                    setUserError("");
                    setSuggestions([]);
                  }}
                  className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <p className="my-3 text-center text-[10px] text-zinc-500">
            creators.app/{username || "username"}
          </p>
          <Button
            variant={photo ? "brand" : "dark"}
            className="w-full"
            disabled={!ready}
            onClick={submit}
          >
            Continue
          </Button>
        </div>
      </AuthShell>

      {raw && (
        <CropModal
          src={raw}
          onCancel={() => setRaw(null)}
          onSave={(d) => {
            setPhoto(d);
            setRaw(null);
          }}
        />
      )}
    </>
  );
}

function CropModal({ src, onCancel, onSave }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [state, setState] = useState("idle"); // idle | saving | failed
  const [imgMeta, setImgMeta] = useState(null);

  const boxRef = useRef(null);
  const dragRef = useRef(null);

  const CROP_SIZE = 160; // matches h-40 w-40 (10rem = 160px)
  const OUT_SIZE = 300;

  // Compute rendered "cover" dimensions inside the container at zoom = 1
  const getCoverSize = (boxW, boxH, natW, natH) => {
    const scale = Math.max(boxW / natW, boxH / natH);
    return {
      w: natW * scale,
      h: natH * scale,
      scale,
    };
  };

  // Clamp pan so the circle stays covered by the image
  const clampPan = (nextPan, nextZoom = zoom, meta = imgMeta) => {
    if (!meta || !boxRef.current) return nextPan;
    const rect = boxRef.current.getBoundingClientRect();
    const { w, h } = getCoverSize(rect.width, rect.height, meta.w, meta.h);

    const renderedW = w * nextZoom;
    const renderedH = h * nextZoom;

    const maxX = Math.max(0, (renderedW - CROP_SIZE) / 2);
    const maxY = Math.max(0, (renderedH - CROP_SIZE) / 2);

    return {
      x: Math.max(-maxX, Math.min(maxX, nextPan.x)),
      y: Math.max(-maxY, Math.min(maxY, nextPan.y)),
    };
  };

  const handleImgLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
    setImgMeta({ w, h });
    setPan({ x: 0, y: 0 });
  };

  const handleZoomChange = (nextZoom) => {
    setZoom(nextZoom);
    setPan((prev) => clampPan(prev, nextZoom));
  };

  const onPointerDown = (e) => {
    if (state === "saving") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX - pan.x,
      startY: e.clientY - pan.y,
    };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const rawPan = {
      x: e.clientX - dragRef.current.startX,
      y: e.clientY - dragRef.current.startY,
    };
    setPan(clampPan(rawPan));
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const save = async () => {
    setState("saving");
    await new Promise((r) => setTimeout(r, 400)); // simulated upload
    if (!navigator.onLine) {
      setState("failed");
      return;
    }

    const boxEl = boxRef.current;
    if (!boxEl || !imgMeta) {
      setState("failed");
      return;
    }

    const img = new Image();
    img.onload = () => {
      const rect = boxEl.getBoundingClientRect();
      const { w: baseW, h: baseH } = getCoverSize(
        rect.width,
        rect.height,
        img.naturalWidth,
        img.naturalHeight,
      );

      const dispW = baseW * zoom;
      const dispH = baseH * zoom;

      // Center of the image inside the container is (rect.width/2 + pan.x, rect.height/2 + pan.y)
      const imgLeft = rect.width / 2 + pan.x - dispW / 2;
      const imgTop = rect.height / 2 + pan.y - dispH / 2;

      // Crop box is centered in the container with width & height = CROP_SIZE
      const cropLeftInBox = (rect.width - CROP_SIZE) / 2;
      const cropTopInBox = (rect.height - CROP_SIZE) / 2;

      // Convert crop box coordinates from container px -> natural image px
      const scaleToNatural = img.naturalWidth / dispW;
      const sx = (cropLeftInBox - imgLeft) * scaleToNatural;
      const sy = (cropTopInBox - imgTop) * scaleToNatural;
      const sSize = CROP_SIZE * scaleToNatural;

      const canvas = document.createElement("canvas");
      canvas.width = OUT_SIZE;
      canvas.height = OUT_SIZE;
      const ctx = canvas.getContext("2d");

      ctx.drawImage(img, sx, sy, sSize, sSize, 0, 0, OUT_SIZE, OUT_SIZE);
      onSave(canvas.toDataURL("image/jpeg", 0.9));
    };
    img.onerror = () => setState("failed");
    img.src = src;
  };

  if (state === "failed") {
    return (
      <Modal width="max-w-[300px]">
        <h3 className="text-center text-sm font-semibold">Upload failed</h3>
        <p className="mb-3 text-center text-[10px] text-zinc-500">
          Check your connection and try again.
        </p>
        <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg bg-sand text-[10px] text-zinc-600">
          <AlertTriangle size={16} /> Upload failed
        </div>
        <div className="mt-4 flex items-center justify-between">
          <Button variant="plain" className="text-xs" onClick={onCancel}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={save}>
            Try Again
          </Button>
        </div>
      </Modal>
    );
  }

  const metaScale =
    imgMeta && boxRef.current
      ? getCoverSize(
          boxRef.current.getBoundingClientRect().width,
          boxRef.current.getBoundingClientRect().height,
          imgMeta.w,
          imgMeta.h,
        ).scale
      : 1;

  return (
    <Modal width="max-w-[340px]">
      <h3 className="text-center text-base font-bold">Crop your photo</h3>
      <p className="mb-3 mt-2 text-center text-[10px] text-zinc-500">
        Drag to position and use the slider to zoom. Best at 300 × 300px or
        larger.
      </p>

      <div
        ref={boxRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative h-56 cursor-grab select-none overflow-hidden rounded-lg bg-zinc-900/5 active:cursor-grabbing touch-none"
      >
        {imgMeta && (
          <img
            src={src}
            alt="Crop preview"
            draggable={false}
            onLoad={handleImgLoad}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: `${imgMeta.w * metaScale}px`,
              height: `${imgMeta.h * metaScale}px`,
              maxWidth: "none",
              transform: `translate(-50%, -50%) translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: "center center",
            }}
          />
        )}
        {!imgMeta && (
          <img
            src={src}
            alt="Loading crop preview"
            onLoad={handleImgLoad}
            className="h-full w-full object-cover opacity-0"
          />
        )}

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_999px_rgba(0,0,0,0.45)]" />
      </div>

      <div className="my-4 flex items-center gap-2 text-zinc-400">
        <ImageIcon size={12} />
        <input
          type="range"
          min="1"
          max="3"
          step="0.01"
          value={zoom}
          onChange={(e) => handleZoomChange(+e.target.value)}
          className="flex-1 accent-ink"
        />
        <ImageIcon size={16} />
      </div>

      <div className="flex items-center justify-between gap-3">
        <Button variant="plain" className="text-xs" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          className="flex-1"
          disabled={state === "saving" || !imgMeta}
          onClick={save}
        >
          {state === "saving" ? "Saving…" : "Save Photo"}
        </Button>
      </div>
    </Modal>
  );
}