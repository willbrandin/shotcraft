"use client";

import { useMemo } from "react";
import { EditorState } from "@/lib/types";
import { GRADIENTS, gradientToCss } from "@/lib/gradients";

interface CanvasProps {
  state: EditorState;
}

function WindowFrame({ type, width }: { type: "browser" | "macos"; width: string }) {
  return (
    <div
      className="flex items-center h-10 px-4 shrink-0"
      style={{
        width,
        backgroundColor: type === "browser" ? "#2b2b2b" : "#3a3a3c",
        borderRadius: "inherit",
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
      }}
    >
      <div className="flex gap-2">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
      </div>
      {type === "browser" && (
        <div className="mx-auto px-6 py-1 rounded-full bg-[#1a1a1a] text-[#888] text-xs">
          shotcraft.app
        </div>
      )}
    </div>
  );
}

export default function Canvas({ state }: CanvasProps) {
  const bg = useMemo(() => {
    if (state.customBg) return state.customBg;
    return gradientToCss(GRADIENTS[state.gradientIndex]);
  }, [state.customBg, state.gradientIndex]);

  if (!state.image) return null;

  return (
    <div
      className="inline-flex flex-col items-center transition-all duration-200"
      style={{
        background: bg,
        padding: state.padding,
      }}
    >
      <div
        className="overflow-hidden flex flex-col"
        style={{
          borderRadius: state.borderRadius,
          boxShadow: state.shadow
            ? "0 25px 60px -12px rgba(0, 0, 0, 0.5), 0 12px 24px -8px rgba(0, 0, 0, 0.3)"
            : "none",
        }}
      >
        {state.frame !== "none" && (
          <WindowFrame type={state.frame} width="100%" />
        )}
        <img
          src={state.image}
          alt="Screenshot"
          className="block max-w-full"
          style={{
            borderRadius:
              state.frame !== "none"
                ? "0"
                : undefined,
          }}
          draggable={false}
        />
      </div>
    </div>
  );
}
