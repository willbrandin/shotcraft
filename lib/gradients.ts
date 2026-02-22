import { GradientPreset } from "./types";

export const GRADIENTS: GradientPreset[] = [
  { name: "Sunset", from: "#f97316", to: "#ec4899", angle: 135 },
  { name: "Ocean", from: "#06b6d4", to: "#3b82f6", angle: 135 },
  { name: "Purple Haze", from: "#8b5cf6", to: "#ec4899", angle: 135 },
  { name: "Midnight", from: "#1e293b", to: "#0f172a", angle: 135 },
  { name: "Forest", from: "#10b981", to: "#059669", angle: 135 },
  { name: "Lavender", from: "#a78bfa", to: "#60a5fa", angle: 135 },
  { name: "Fire", from: "#ef4444", to: "#f97316", angle: 135 },
  { name: "Cosmic", from: "#6366f1", to: "#a855f7", angle: 135 },
];

export function gradientToCss(g: GradientPreset): string {
  return `linear-gradient(${g.angle ?? 135}deg, ${g.from}, ${g.to})`;
}
