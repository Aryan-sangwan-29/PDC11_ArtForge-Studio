export async function renderWatercolor({ srcData, sourceImage, width, height, ctx, wait, setPhase, onTick }) {
  ctx.fillStyle = "#faf7f0";
  ctx.fillRect(0, 0, width, height);

  setPhase("Pass 1/3: Soft color wash base...");
  ctx.globalAlpha = 0.78;
  ctx.drawImage(sourceImage, 0, 0, width, height);
  ctx.globalAlpha = 1;
  await wait(1);

  setPhase("Pass 2/3: Layered translucent pigment blooms...");
  for (let n = 0; n < 1800; n++) {
    const x = Math.floor(Math.random() * width);
    const y = Math.floor(Math.random() * height);
    const i = (y * width + x) * 4;
    const [r, g, b] = [srcData.data[i], srcData.data[i + 1], srcData.data[i + 2]];
    const rad = 6 + Math.random() * 14;
    ctx.fillStyle = `rgba(${r},${g},${b},0.16)`;
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * 0.76, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    if (n % 48 === 0) { onTick(); await wait(Math.floor(n / 48)); }
  }

  setPhase("Pass 3/3: Crisp watercolor detail lock...");
  ctx.globalAlpha = 0.35;
  ctx.drawImage(sourceImage, 0, 0, width, height);
  ctx.globalAlpha = 1;
}
