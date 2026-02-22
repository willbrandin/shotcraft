"use client";

import { GRADIENTS, gradientToCss } from "@/lib/gradients";

interface GradientPickerProps {
  selected: number;
  customBg: string | null;
  onSelect: (index: number) => void;
  onCustom: (color: string) => void;
}

export default function GradientPicker({
  selected,
  customBg,
  onSelect,
  onCustom,
}: GradientPickerProps) {
  return (
    <div>
      <label className="text-xs font-medium text-white/50 uppercase tracking-wider">
        Background
      </label>
      <div className="grid grid-cols-4 gap-2 mt-2">
        {GRADIENTS.map((g, i) => (
          <button
            key={g.name}
            onClick={() => onSelect(i)}
            title={g.name}
            className={`
              w-full aspect-square rounded-lg transition-all duration-150
              ${
                selected === i && !customBg
                  ? "ring-2 ring-violet-400 ring-offset-2 ring-offset-[#141416] scale-105"
                  : "hover:scale-105"
              }
            `}
            style={{ background: gradientToCss(g) }}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <label className="text-xs text-white/40">Solid:</label>
        <input
          type="color"
          value={customBg ?? "#1e293b"}
          onChange={(e) => onCustom(e.target.value)}
          className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border border-white/10"
        />
        {customBg && (
          <button
            onClick={() => onSelect(selected)}
            className="text-xs text-violet-400 hover:text-violet-300"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
