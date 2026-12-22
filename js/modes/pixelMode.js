export async function renderPixel({ srcData, width, height, ctx, wait, setPhase, onTick }) {
  const size = Math.max(8, Math.round(Math.min(width, height) / 56));
  ctx.fillStyle = "#101318";
  ctx.fillRect(0, 0, width, height);
  setPhase("Pass 1/2: Laying crisp pixel blocks...");
  let row = 0;
  for (let y = 0; y < height; y += size) {
    for (let x = 0; x < width; x += size) {
      const i = (y * width + x) * 4;
      ctx.fillStyle = `rgb(${srcData.data[i]},${srcData.data[i + 1]},${srcData.data[i + 2]})`;
      ctx.fillRect(x, y, size, size);
    }
    onTick();
    await wait(row++);
  }
  setPhase("Pass 2/2: Adding subtle grid highlights...");
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  for (let y = 0; y < height; y += size) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    if (y % (size * 4) === 0) await wait(row++);
  }
}
