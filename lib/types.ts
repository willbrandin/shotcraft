export interface GradientPreset {
  name: string;
  from: string;
  to: string;
  angle?: number;
}

export interface FrameType {
  id: "none" | "browser" | "macos";
  label: string;
}

export interface EditorState {
  image: string | null;
  gradientIndex: number;
  customBg: string | null;
  padding: number;
  borderRadius: number;
  shadow: boolean;
  frame: "none" | "browser" | "macos";
  scale: number;
}
