export async function renderTextPortrait({ srcData, width, height, ctx, wait, extraValue, setPhase, onTick }) {
  const raw = (extraValue || "I LOVE YOU").trim();
  const phrase = `${raw}  `;
  const cell = Math.max(8, Math.round(Math.min(width, height) / 80));

  ctx.fillStyle = "#06080b";
  ctx.fillRect(0, 0, width, height);
  ctx.font = `800 ${cell}px ui-sans-serif, system-ui, sans-serif`;
  ctx.textBaseline = "top";

  const rows = Math.floor(height / cell);
  const cols = Math.floor(width / cell);

  setPhase(`Composing dark typographic portrait with "${raw}"...`);
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = (r * cell * width + c * cell) * 4;
      const [red, green, blue] = [srcData.data[i], srcData.data[i + 1], srcData.data[i + 2]];
      if (red > 232 && green > 232 && blue > 232) { idx++; continue; }
      const lum = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
      const ch = phrase[idx++ % phrase.length];
      if (ch === " ") continue;
      const boost = 0.55 + lum * 0.95;
      ctx.fillStyle = `rgb(${Math.min(255, Math.round(red * boost))},${Math.min(255, Math.round(green * boost))},${Math.min(255, Math.round(blue * boost))})`;
      ctx.fillText(ch, c * cell, r * cell);
    }
    onTick();
    await wait(r);
  }
}
