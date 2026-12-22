export async function renderColorSplash({ srcData, width, height, ctx, wait, setPhase, onTick }) {
  const s = srcData.data;
  const out = ctx.createImageData(width, height);
  const o = out.data;

  setPhase("Pass 1/2: High-contrast monochrome base...");
  for (let p = 0; p < s.length; p += 4) {
    const rawG = 0.299 * s[p] + 0.587 * s[p + 1] + 0.114 * s[p + 2];
    const g = Math.max(0, Math.min(255, (rawG - 128) * 1.18 + 128));
    o[p] = o[p + 1] = o[p + 2] = g;
    o[p + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
  await wait(1);

  setPhase("Pass 2/2: Restoring clean vibrant color pops...");
  const strip = 10;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const [r, g, b] = [s[i], s[i + 1], s[i + 2]];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      if (sat > 0.38 && max > 60) {
        o[i] = Math.min(255, r * 1.18);
        o[i + 1] = Math.min(255, g * 1.05);
        o[i + 2] = Math.min(255, b * 1.05);
      }
    }
    if (y % strip === 0) { ctx.putImageData(out, 0, 0); onTick(); await wait(Math.floor(y / strip)); }
  }
  ctx.putImageData(out, 0, 0);
}
