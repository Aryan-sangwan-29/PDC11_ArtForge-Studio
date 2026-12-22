import { SoundEngine } from "./soundEngine.js";
import { VideoExporter } from "./videoExporter.js";

export async function waitStep(getSpeed, stepIndex = 0) {
  const s = Math.max(1, Math.min(10, Number(getSpeed() || 5)));
  if (s === 1) {
    await new Promise((res) => setTimeout(res, 140));
  } else if (s === 2) {
    await new Promise((res) => setTimeout(res, 70));
  } else if (s === 3) {
    await new Promise((res) => setTimeout(res, 30));
  } else if (s === 4) {
    await new Promise((res) => setTimeout(res, 12));
  } else if (s <= 6) {
    await new Promise((res) => requestAnimationFrame(res));
  } else {
    const batch = (s - 5) * 2;
    if (stepIndex % batch === 0) {
      await new Promise((res) => requestAnimationFrame(res));
    }
  }
}

export function bootStudio(config) {
  const fileInput = document.getElementById("imageInput");
  const fileLabel = document.getElementById("fileNameText");
  const speedSlider = document.getElementById("speedSlider");
  const speedValue = document.getElementById("speedValue");
  const soundToggle = document.getElementById("soundToggle");
  const startBtn = document.getElementById("startBtn");
  const downloadPngBtn = document.getElementById("downloadPngBtn");
  const downloadVideoBtn = document.getElementById("downloadVideoBtn");
  const statusText = document.getElementById("statusText");
  const outputCanvas = document.getElementById("outputCanvas");
  const outputCtx = outputCanvas.getContext("2d");

  const bufferCanvas = document.createElement("canvas");
  const bufferCtx = bufferCanvas.getContext("2d", { willReadFrequently: true });

  const sound = new SoundEngine();
  const exporter = new VideoExporter(outputCanvas);
  let loadedImage = null;
  let lastVideo = null;
  let running = false;

  const setStatus = (msg) => { if (statusText) statusText.textContent = msg; };
  const syncSpeed = () => { speedValue.textContent = `${speedSlider.value}x`; };
  speedSlider.addEventListener("input", syncSpeed);
  syncSpeed();
  soundToggle.addEventListener("change", () => { sound.toggle(soundToggle.checked); });

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (fileLabel) fileLabel.textContent = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        loadedImage = img;
        const maxSide = 1150;
        const scale = Math.min(maxSide / img.width, maxSide / img.height, 1);
        const w = Math.max(240, Math.round(img.width * scale));
        const h = Math.max(180, Math.round(img.height * scale));
        bufferCanvas.width = outputCanvas.width = w;
        bufferCanvas.height = outputCanvas.height = h;
        bufferCtx.clearRect(0, 0, w, h);
        bufferCtx.drawImage(img, 0, 0, w, h);
        outputCtx.drawImage(img, 0, 0, w, h);
        outputCtx.fillStyle = "rgba(10, 11, 14, 0.65)";
        outputCtx.fillRect(0, 0, w, h);
        setStatus(`Ready at ${w}x${h}. Click Start Drawing.`);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  startBtn.addEventListener("click", async () => {
    if (!loadedImage || running) {
      if (!loadedImage) setStatus("Upload an image from the left panel first.");
      return;
    }
    running = true;
    lastVideo = null;
    downloadPngBtn.disabled = true;
    downloadVideoBtn.disabled = true;
    sound.toggle(soundToggle.checked);
    const recording = exporter.start();
    setStatus(recording ? "Drawing & recording live video..." : "Drawing live...");

    const srcData = bufferCtx.getImageData(0, 0, bufferCanvas.width, bufferCanvas.height);
    const extraEl = document.getElementById("extraInput");
    const getSpeed = () => Number(speedSlider.value || 5);
    await config.render({
      srcData,
      sourceImage: loadedImage,
      width: bufferCanvas.width,
      height: bufferCanvas.height,
      ctx: outputCtx,
      getSpeed,
      wait: (i = 0) => waitStep(getSpeed, i),
      setPhase: (label) => setStatus(label),
      extraValue: extraEl ? extraEl.value : "",
      onTick: () => sound.playTick(config.modeId)
    });

    if (recording) {
      lastVideo = await exporter.stopAndBuildBlob();
      if (lastVideo) downloadVideoBtn.disabled = false;
    }
    downloadPngBtn.disabled = false;
    running = false;
    setStatus("Done. Download PNG or video.");
  });

  downloadPngBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `${config.modeId}ArtForge.png`;
    link.href = outputCanvas.toDataURL("image/png");
    link.click();
  });

  downloadVideoBtn.addEventListener("click", () => {
    if (!lastVideo) return;
    const url = URL.createObjectURL(lastVideo.blob);
    const link = document.createElement("a");
    link.download = `${config.modeId}ArtForge.${lastVideo.ext}`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
}
