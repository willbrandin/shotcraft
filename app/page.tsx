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
  gradientIndex: 2,
  customBg: null,
  padding: 64,
  borderRadius: 12,
  shadow: true,
  frame: "macos",
  scale: 1,
};

export default function Home() {
  const [state, setState] = useState<EditorState>(DEFAULT_STATE);
  const [showControls, setShowControls] = useState(false);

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
    <div className="h-[100dvh] flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden relative">
        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <Controls state={state} onChange={updateState} />
        </div>

        {/* Main canvas area */}
        <div className="flex-1 flex flex-col items-center justify-center gap-4 sm:gap-6 p-4 pt-8 sm:p-8 overflow-auto bg-[#0a0a0b]">
          {state.image ? (
            <>
              <div className="max-w-4xl max-h-[55vh] sm:max-h-[70vh] overflow-auto rounded-xl">
                <Canvas state={state} />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                <ExportButton state={state} />
                {/* Mobile controls toggle */}
                <button
                  onClick={() => setShowControls(true)}
                  className="md:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 text-sm font-medium transition-all border border-white/10"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                  </svg>
                  Style
                </button>
                <button
                  onClick={() => updateState({ image: null })}
                  className="px-4 py-2.5 rounded-xl text-white/40 hover:text-white/60 text-sm transition-colors md:bg-transparent bg-white/5 border border-white/10 md:border-0"
                >
                  New
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-6 sm:gap-8 px-4">
              <div className="text-center">
                <h2 className="text-xl sm:text-2xl font-bold text-white/90 mb-2">
                  Make your screenshots shine
                </h2>
                <p className="text-white/40 text-sm max-w-md">
                  Drop a screenshot to add beautiful backgrounds, device frames,
                  and shadows. Export as a high-res PNG.
                </p>
              </div>
              <DropZone onImage={handleImage} />
              <p className="text-white/20 text-xs text-center">
                100% client-side · Nothing leaves your browser · Free forever
              </p>
            </div>
          )}
        </div>

        {/* Mobile bottom sheet */}
        {showControls && (
          <>
            <div
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setShowControls(false)}
            />
            <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden animate-slide-up">
              <div className="bg-[#141416] rounded-t-2xl max-h-[75vh] overflow-y-auto">
                <div className="sticky top-0 bg-[#141416] px-5 pt-3 pb-2 flex items-center justify-between border-b border-white/5">
                  <span className="text-sm font-semibold text-white/70">Style Options</span>
                  <button
                    onClick={() => setShowControls(false)}
                    className="text-white/40 hover:text-white/70 p-1"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
                <Controls state={state} onChange={updateState} mobile />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
