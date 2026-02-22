"use client";

import { useCallback, useRef, useState } from "react";

interface DropZoneProps {
  onImage: (dataUrl: string) => void;
}

export default function DropZone({ onImage }: DropZoneProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) onImage(e.target.result as string);
      };
      reader.readAsDataURL(file);
    },
    [onImage]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const onDragLeave = useCallback(() => setDragging(false), []);

  const onClick = useCallback(() => inputRef.current?.click(), []);

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center gap-4
        w-full max-w-lg mx-auto aspect-[4/3] sm:aspect-video
        rounded-2xl border-2 border-dashed cursor-pointer
        transition-all duration-200
        ${
          dragging
            ? "border-violet-400 bg-violet-500/10 scale-[1.02]"
            : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
        }
      `}
    >
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/40">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      </div>
      <div className="text-center">
        <p className="text-white/60 text-sm font-medium">
          <span className="hidden sm:inline">Drop a screenshot here</span>
          <span className="sm:hidden">Tap to upload a screenshot</span>
        </p>
        <p className="text-white/30 text-xs mt-1">
          <span className="hidden sm:inline">or click to browse · </span>PNG, JPG, WEBP
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={onChange}
        className="hidden"
      />
    </div>
  );
}
