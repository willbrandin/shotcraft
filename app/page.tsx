"use client";

import { useState, useCallback } from "react";
import { EditorState } from "@/lib/types";
import Header from "@/components/Header";
import Controls from "@/components/Controls";
import Canvas from "@/components/Canvas";
import DropZone from "@/components/DropZone";
import ExportButton from "@/components/ExportButton";

const DEFAULT_STATE: EditorState = {
  image: null,
  gradientIndex: 2, // Purple Haze
  customBg: null,
  padding: 64,
  borderRadius: 12,
  shadow: true,
  frame: "macos",
  scale: 1,
};

export default function Home() {
  const [state, setState] = useState<EditorState>(DEFAULT_STATE);

  const updateState = useCallback((patch: Partial<EditorState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleImage = useCallback(
    (dataUrl: string) => {
      updateState({ image: dataUrl });
    },
    [updateState]
  );

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        {/* Controls panel */}
        <Controls state={state} onChange={updateState} />

        {/* Main canvas area */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6 p-8 overflow-auto bg-[#0a0a0b]">
          {state.image ? (
            <>
              <div className="max-w-4xl max-h-[70vh] overflow-auto rounded-xl">
                <Canvas state={state} />
              </div>
              <div className="flex items-center gap-4">
                <ExportButton state={state} />
                <button
                  onClick={() => updateState({ image: null })}
                  className="px-4 py-2.5 rounded-xl text-white/30 hover:text-white/60 text-sm transition-colors"
                >
                  New screenshot
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white/90 mb-2">
                  Make your screenshots shine
                </h2>
                <p className="text-white/40 text-sm max-w-md">
                  Drop a screenshot to add beautiful backgrounds, device frames,
                  and shadows. Export as a high-res PNG.
                </p>
              </div>
              <DropZone onImage={handleImage} />
              <p className="text-white/20 text-xs">
                100% client-side · Nothing leaves your browser · Free forever
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
