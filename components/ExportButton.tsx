"use client";

import { useState, useCallback } from "react";
import { EditorState } from "@/lib/types";
import { GRADIENTS } from "@/lib/gradients";
import { exportCanvas, downloadBlob, copyToClipboard } from "@/lib/export";

interface ExportButtonProps {
  state: EditorState;
}

export default function ExportButton({ state }: ExportButtonProps) {
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);

  const doExport = useCallback(
    async (mode: "download" | "copy") => {
      if (!state.image) return;
      setExporting(true);
      try {
        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = reject;
          img.src = state.image!;
        });

        const blob = await exportCanvas({
          image: img,
          gradient: state.customBg ? null : GRADIENTS[state.gradientIndex],
          customBg: state.customBg,
          padding: state.padding,
          borderRadius: state.borderRadius,
          shadow: state.shadow,
          frame: state.frame,
          scale: 2,
        });

        if (mode === "download") {
          downloadBlob(blob, "shotcraft-export.png");
        } else {
          const ok = await copyToClipboard(blob);
          if (ok) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }
        }
      } finally {
        setExporting(false);
      }
    },
    [state]
  );

  if (!state.image) return null;

  return (
    <div className="flex gap-2">
      <button
        onClick={() => doExport("download")}
        disabled={exporting}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-sm font-semibold transition-all disabled:opacity-50 shadow-lg shadow-violet-500/25"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        {exporting ? "Exporting…" : "Download PNG"}
      </button>
      <button
        onClick={() => doExport("copy")}
        disabled={exporting}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-sm font-medium transition-all disabled:opacity-50 border border-white/10"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {copied ? (
            <polyline points="20 6 9 17 4 12"/>
          ) : (
            <>
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </>
          )}
        </svg>
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}
