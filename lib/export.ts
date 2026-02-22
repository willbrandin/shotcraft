import { GradientPreset } from "./types";

interface ExportOptions {
  image: HTMLImageElement;
  gradient: GradientPreset | null;
  customBg: string | null;
  padding: number;
  borderRadius: number;
  shadow: boolean;
  frame: "none" | "browser" | "macos";
  scale: number;
}

const FRAME_HEIGHT = 40;
const DOT_RADIUS = 6;
const DOT_GAP = 20;
const DOT_LEFT = 16;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWindowFrame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  frameH: number,
  radius: number,
  style: "browser" | "macos"
) {
  // Frame bar background
  ctx.save();
  drawRoundedRect(ctx, x, y, w, frameH + radius, radius);
  ctx.rect(x, y + frameH, w, radius);
  ctx.clip();
  drawRoundedRect(ctx, x, y, w, frameH + radius, radius);
  ctx.fillStyle = style === "browser" ? "#2b2b2b" : "#3a3a3c";
  ctx.fill();
  ctx.restore();

  // Traffic light dots
  const colors =
    style === "macos"
      ? ["#ff5f57", "#febc2e", "#28c840"]
      : ["#ff5f57", "#febc2e", "#28c840"];
  const dotY = y + frameH / 2;
  colors.forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(x + DOT_LEFT + DOT_GAP * i + DOT_RADIUS, dotY, DOT_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  if (style === "browser") {
    // URL bar
    const barW = Math.min(w * 0.45, 400);
    const barH = 24;
    const barX = x + (w - barW) / 2;
    const barY = y + (frameH - barH) / 2;
    ctx.fillStyle = "#1a1a1a";
    drawRoundedRect(ctx, barX, barY, barW, barH, barH / 2);
    ctx.fill();

    ctx.fillStyle = "#888";
    ctx.font = "12px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("shotcraft.app", barX + barW / 2, barY + barH / 2);
  }
}

export function exportCanvas(options: ExportOptions): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const { image, gradient, customBg, padding, borderRadius, shadow, frame, scale } =
      options;

    const frameH = frame !== "none" ? FRAME_HEIGHT * scale : 0;
    const pad = padding * scale;
    const imgW = image.naturalWidth * scale;
    const imgH = image.naturalHeight * scale;
    const br = borderRadius * scale;

    const totalW = imgW + pad * 2;
    const totalH = imgH + pad * 2 + frameH;

    const canvas = document.createElement("canvas");
    canvas.width = totalW;
    canvas.height = totalH;
    const ctx = canvas.getContext("2d")!;

    // Background
    if (gradient) {
      const angle = ((gradient.angle ?? 135) * Math.PI) / 180;
      const cx = totalW / 2;
      const cy = totalH / 2;
      const len = Math.sqrt(totalW * totalW + totalH * totalH) / 2;
      const x0 = cx - Math.cos(angle) * len;
      const y0 = cy - Math.sin(angle) * len;
      const x1 = cx + Math.cos(angle) * len;
      const y1 = cy + Math.sin(angle) * len;
      const grad = ctx.createLinearGradient(x0, y0, x1, y1);
      grad.addColorStop(0, gradient.from);
      grad.addColorStop(1, gradient.to);
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = customBg ?? "#1e293b";
    }
    ctx.fillRect(0, 0, totalW, totalH);

    const imgX = pad;
    const imgY = pad + frameH;

    // Shadow
    if (shadow) {
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
      ctx.shadowBlur = 40 * scale;
      ctx.shadowOffsetY = 12 * scale;
      drawRoundedRect(ctx, imgX, imgY, imgW, imgH, br);
      ctx.fillStyle = "rgba(0,0,0,1)";
      ctx.fill();
      ctx.restore();
    }

    // Window frame
    if (frame !== "none") {
      drawWindowFrame(ctx, imgX, pad, imgW, frameH, br, frame);
    }

    // Clipped image
    ctx.save();
    drawRoundedRect(ctx, imgX, imgY, imgW, imgH, br);
    ctx.clip();
    ctx.drawImage(image, imgX, imgY, imgW, imgH);
    ctx.restore();

    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Export failed"));
      },
      "image/png",
      1.0
    );
  });
}

export async function copyToClipboard(blob: Blob): Promise<boolean> {
  try {
    await navigator.clipboard.write([
      new ClipboardItem({ "image/png": blob }),
    ]);
    return true;
  } catch {
    return false;
  }
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
