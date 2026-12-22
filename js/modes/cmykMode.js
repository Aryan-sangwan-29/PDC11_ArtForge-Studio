export async function renderCmyk({ srcData, width, height, ctx, wait, setPhase, onTick }) {
  const step = Math.max(7, Math.round(Math.min(width, height) / 82));
  ctx.fillStyle = "#f9f8f4";
  ctx.fillRect(0, 0, width, height);

  const plates = [
    { name: "Cyan",    dx: -1.6, dy: -0.8, color: "rgba(0, 174, 239, 0.78)", pick: (r, g, b) => 1 - r / 255 },
    { name: "Magenta", dx:  1.6, dy: -0.8, color: "rgba(236, 0, 140, 0.76)", pick: (r, g, b) => 1 - g / 255 },
    { name: "Yellow",  dx:  0.0, dy:  1.7, color: "rgba(255, 212, 0, 0.82)", pick: (r, g, b) => 1 - b / 255 },
    { name: "Key",     dx:  0.0, dy:  0.0, color: "rgba(18, 20, 24, 0.85)",  pick: (r, g, b) => 1 - Math.min(r, g, b) / 255 }
  ];

  for (let pIdx = 0; pIdx < plates.length; pIdx++) {
    const plate = plates[pIdx];
    setPhase(`Printing ${plate.name} halftone plate...`);
    ctx.fillStyle = plate.color;
    let row = 0;
    for (let y = step / 2; y < height; y += step) {
      for (let x = step / 2; x < width; x += step) {
        const i = (Math.floor(y) * width + Math.floor(x)) * 4;
        const amt = plate.pick(srcData.data[i], srcData.data[i + 1], srcData.data[i + 2]);
        const rad = Math.max(0, (amt - 0.15) * step * 0.56);
        if (rad < 0.7) continue;
        ctx.beginPath();
        ctx.arc(x + plate.dx, y + plate.dy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      onTick();
      await wait(row++);
    }
  }
}
