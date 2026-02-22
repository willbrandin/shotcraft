"use client";

import { EditorState } from "@/lib/types";
import GradientPicker from "./GradientPicker";

interface ControlsProps {
  state: EditorState;
  onChange: (patch: Partial<EditorState>) => void;
  mobile?: boolean;
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">
          {label}
        </label>
        <span className="text-xs text-white/30 tabular-nums">
          {value}{unit ?? "px"}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step ?? 1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-violet-500"
      />
    </div>
  );
}

export default function Controls({ state, onChange, mobile }: ControlsProps) {
  return (
    <div className={mobile ? "p-5 space-y-6" : "w-72 shrink-0 p-5 space-y-6 overflow-y-auto border-r border-white/5 bg-[#141416]"}>
      <GradientPicker
        selected={state.gradientIndex}
        customBg={state.customBg}
        onSelect={(i) => onChange({ gradientIndex: i, customBg: null })}
        onCustom={(c) => onChange({ customBg: c })}
      />

      <Slider
        label="Padding"
        value={state.padding}
        min={16}
        max={128}
        step={4}
        onChange={(v) => onChange({ padding: v })}
      />

      <Slider
        label="Border Radius"
        value={state.borderRadius}
        min={0}
        max={32}
        onChange={(v) => onChange({ borderRadius: v })}
      />

      <div>
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">
          Shadow
        </label>
        <button
          onClick={() => onChange({ shadow: !state.shadow })}
          className={`
            mt-2 w-full py-2 rounded-lg text-sm font-medium transition-all
            ${
              state.shadow
                ? "bg-violet-500/20 text-violet-300 border border-violet-500/30"
                : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10"
            }
          `}
        >
          {state.shadow ? "On" : "Off"}
        </button>
      </div>

      <div>
        <label className="text-xs font-medium text-white/50 uppercase tracking-wider">
          Frame
        </label>
        <div className="flex gap-1.5 mt-2">
          {(["none", "browser", "macos"] as const).map((f) => (
            <button
              key={f}
              onClick={() => onChange({ frame: f })}
              className={`
                flex-1 py-2 rounded-lg text-xs font-medium transition-all capitalize
                ${
                  state.frame === f
                    ? "bg-violet-500/20 text-violet-300 border border-violet-500/30"
                    : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10"
                }
              `}
            >
              {f === "none" ? "None" : f === "browser" ? "Browser" : "macOS"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
