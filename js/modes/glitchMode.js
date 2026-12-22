export async function renderGlitch({ srcData, sourceImage, width, height, ctx, wait, setPhase, onTick }) {
  ctx.fillStyle = "#090b10";
  ctx.fillRect(0, 0, width, height);

  setPhase("Scanning RGB channels...");
  const slice = 14;
  for (let y = 0; y < height; y += slice) {
    const h = Math.min(slice, height - y);
    const shift = Math.round(Math.sin(y * 0.08) * 14);
    ctx.globalAlpha = 0.85;
    ctx.drawImage(sourceImage, 0, y, width, h, shift, y, width, h);
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "rgba(255, 48, 92, 0.12)";
    ctx.fillRect(-shift, y, width, h);
    ctx.globalCompositeOperation = "source-over";
    onTick();
    await wait(Math.floor(y / slice));
  }

  setPhase("Locking scanlines...");
  ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
  for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 1.2);
}
