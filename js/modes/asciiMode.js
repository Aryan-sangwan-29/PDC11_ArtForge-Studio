export async function renderAscii({ srcData, width, height, ctx, wait, setPhase, onTick }) {
  const chars = "@#W$9876543210?!abc;:+=-,._ ";
  const cell = Math.max(6, Math.round(Math.min(width, height) / 110));
  ctx.fillStyle = "#080a0f";
  ctx.fillRect(0, 0, width, height);
  ctx.font = `700 ${cell + 1}px ui-monospace, Menlo, monospace`;
  ctx.textBaseline = "top";

  const rows = Math.floor(height / cell);
  const cols = Math.floor(width / cell);

  setPhase("Typing color ASCII portrait...");
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = (r * cell * width + c * cell) * 4;
      const [red, green, blue] = [srcData.data[i], srcData.data[i + 1], srcData.data[i + 2]];
      const lum = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
      const ch = chars[Math.floor((1 - lum) * (chars.length - 1))];
      const boost = 1.25;
      ctx.fillStyle = `rgb(${Math.min(255, Math.round(red * boost))},${Math.min(255, Math.round(green * boost))},${Math.min(255, Math.round(blue * boost))})`;
      ctx.fillText(ch, c * cell, r * cell);
    }
    onTick();
    await wait(r);
  }
}
