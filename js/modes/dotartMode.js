export async function renderDotart({ srcData, width, height, ctx, wait, setPhase, onTick }) {
  const step = Math.max(7, Math.round(Math.min(width, height) / 86));
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  setPhase("Pass 1/2: High-contrast halftone dots...");
  let row = 0;
  for (let y = step / 2; y < height; y += step) {
    for (let x = step / 2; x < width; x += step) {
      const i = (Math.floor(y) * width + Math.floor(x)) * 4;
      const rawLum = (0.299 * srcData.data[i] + 0.587 * srcData.data[i + 1] + 0.114 * srcData.data[i + 2]) / 255;
      const lum = Math.max(0, Math.min(1, (rawLum - 0.5) * 1.35 + 0.5));
      const radius = (1 - lum) * step * 0.58;
      if (radius < 0.7) continue;
      ctx.fillStyle = "#0b0d10";
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    onTick();
    await wait(row++);
  }
}
