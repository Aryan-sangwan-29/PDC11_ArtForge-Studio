export async function renderDuotone({ srcData, width, height, ctx, wait, setPhase, onTick }) {
  const s = srcData.data;
  const out = ctx.createImageData(width, height);
  const o = out.data;
  // #18345C navy -> warm cream/gold (#f5e6c8)
  const c0 = [24, 52, 92];
  const c1 = [245, 230, 200];

  setPhase("Mapping #18345C navy & cream duotone...");
  const strip = 10;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const lum = (0.299 * s[i] + 0.587 * s[i + 1] + 0.114 * s[i + 2]) / 255;
      const t = Math.max(0, Math.min(1, (lum - 0.5) * 1.22 + 0.5));
      o[i] = c0[0] + (c1[0] - c0[0]) * t;
      o[i + 1] = c0[1] + (c1[1] - c0[1]) * t;
      o[i + 2] = c0[2] + (c1[2] - c0[2]) * t;
      o[i + 3] = 255;
    }
    if (y % strip === 0) { ctx.putImageData(out, 0, 0); onTick(); await wait(Math.floor(y / strip)); }
  }
  ctx.putImageData(out, 0, 0);
}
