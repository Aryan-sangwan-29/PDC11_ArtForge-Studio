export async function renderBlueprint({ srcData, sourceImage, width, height, ctx, wait, setPhase, onTick }) {
  const d = srcData.data;
  const gray = new Float32Array(width * height);
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    gray[p] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
  }

  // Deep blueprint backdrop
  ctx.fillStyle = "#09192e";
  ctx.fillRect(0, 0, width, height);

  // Minor & major CAD grid
  ctx.strokeStyle = "rgba(125, 211, 252, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 16) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
  }
  for (let y = 0; y < height; y += 16) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }
  ctx.strokeStyle = "rgba(125, 211, 252, 0.20)";
  for (let x = 0; x < width; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
  }
  for (let y = 0; y < height; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }

  // Pass 1: Faint ghost under-drawing for depth & structure
  setPhase("Pass 1/3: Laying ghost under-drawing...");
  const ghost = ctx.createImageData(width, height);
  for (let p = 0; p < gray.length; p++) {
    const t = 1 - gray[p] / 255;
    const i = p * 4;
    ghost.data[i] = 28;
    ghost.data[i + 1] = 84;
    ghost.data[i + 2] = 124;
    ghost.data[i + 3] = Math.min(95, Math.round(t * 115));
  }
  const tmpCanvas = document.createElement("canvas");
  tmpCanvas.width = width;
  tmpCanvas.height = height;
  tmpCanvas.getContext("2d").putImageData(ghost, 0, 0);
  ctx.drawImage(tmpCanvas, 0, 0);
  onTick();
  await wait(1);

  // Compute Sobel gradient magnitude & angle
  const mag = new Float32Array(width * height);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x;
      const gx =
        -gray[p - width - 1] - 2 * gray[p - 1] - gray[p + width - 1] +
        gray[p - width + 1] + 2 * gray[p + 1] + gray[p + width + 1];
      const gy =
        -gray[p - width - 1] - 2 * gray[p - width] - gray[p - width + 1] +
        gray[p + width - 1] + 2 * gray[p + width] + gray[p + width + 1];
      mag[p] = Math.hypot(gx, gy);
    }
  }

  // Pass 2: Cyan secondary contours + crisp white primary edges
  setPhase("Pass 2/3: Plotting Sobel CAD contours...");
  ctx.lineCap = "round";
  let stepCount = 0;
  for (let y = 2; y < height - 2; y += 2) {
    for (let x = 2; x < width - 2; x += 2) {
      const m = mag[y * width + x];
      if (m > 75) {
        ctx.fillStyle = m > 165 ? "#e0f2fe" : "#7dd3fc";
        const size = m > 195 ? 2.1 : 1.5;
        ctx.fillRect(x, y, size, size);
      }
    }
    if (y % 8 === 0) {
      onTick();
      await wait(stepCount++);
    }
  }

  // Pass 3: Drafting border & corner registration ticks
  setPhase("Pass 3/3: Adding blueprint border & ticks...");
  const pad = 14;
  const tick = 18;
  ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
  ctx.lineWidth = 1.4;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  const corners = [
    [pad, pad, 1, 1],
    [width - pad, pad, -1, 1],
    [pad, height - pad, 1, -1],
    [width - pad, height - pad, -1, -1]
  ];
  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * tick);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * tick, cy);
    ctx.stroke();
  }
  onTick();
}
