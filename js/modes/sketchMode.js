export async function renderSketch({ srcData, width, height, ctx, wait, setPhase, onTick }) {
  const d = srcData.data;
  const gray = new Float32Array(width * height);
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    gray[p] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.lineCap = "round";

  const edges = [];
  for (let y = 2; y < height - 2; y += 3) {
    for (let x = 2; x < width - 2; x += 3) {
      const p = y * width + x;
      const gx = gray[p + 1] - gray[p - 1];
      const gy = gray[p + width] - gray[p - width];
      const mag = Math.hypot(gx, gy);
      if (mag > 22) edges.push({ x, y, gx, gy, mag });
    }
  }
  edges.sort((a, b) => b.mag - a.mag);

  setPhase("Step 1/2: Crisp pencil contour strokes...");
  for (let i = 0; i < edges.length; i++) {
    const e = edges[i];
    const len = 3 + Math.min(10, e.mag / 12);
    const angle = Math.atan2(e.gy, e.gx) + Math.PI / 2;
    const dx = Math.cos(angle) * len;
    const dy = Math.sin(angle) * len;
    ctx.strokeStyle = `rgba(18, 20, 24, ${Math.min(0.92, e.mag / 82).toFixed(2)})`;
    ctx.lineWidth = e.mag > 65 ? 1.5 : 0.95;
    ctx.beginPath();
    ctx.moveTo(e.x - dx * 0.5, e.y - dy * 0.5);
    ctx.lineTo(e.x + dx * 0.5, e.y + dy * 0.5);
    ctx.stroke();
    if (i % 45 === 0) { onTick(); await wait(Math.floor(i / 45)); }
  }

  setPhase("Step 2/2: Deep graphite shading & hair texture...");
  const hatch = [];
  for (let y = 0; y < height; y += 4) {
    for (let x = 0; x < width; x += 4) {
      const g = gray[y * width + x];
      if (g < 205) hatch.push({ x, y, g });
    }
  }
  hatch.sort((a, b) => a.g - b.g);

  for (let i = 0; i < hatch.length; i++) {
    const h = hatch[i];
    const darkness = (205 - h.g) / 205;
    ctx.strokeStyle = `rgba(22, 24, 28, ${(darkness * 0.52).toFixed(2)})`;
    ctx.lineWidth = 0.75 + darkness * 0.95;
    const l = 3 + darkness * 8;
    ctx.beginPath();
    ctx.moveTo(h.x - l, h.y + l);
    ctx.lineTo(h.x + l, h.y - l);
    ctx.stroke();
    if (darkness > 0.52) {
      ctx.beginPath();
      ctx.moveTo(h.x - l * 0.75, h.y - l * 0.75);
      ctx.lineTo(h.x + l * 0.75, h.y + l * 0.75);
      ctx.stroke();
    }
    if (i % 75 === 0) { onTick(); await wait(Math.floor(i / 75)); }
  }
}
