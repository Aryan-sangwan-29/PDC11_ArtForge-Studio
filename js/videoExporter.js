export class VideoExporter {
  constructor(canvas) {
    this.canvas = canvas;
    this.recorder = null;
    this.chunks = [];
    this.mimeType = this.pickMime();
  }

  pickMime() {
    const options = [
      "video/mp4;codecs=avc1",
      "video/mp4",
      "video/webm;codecs=vp9",
      "video/webm"
    ];
    for (const type of options) {
      if (window.MediaRecorder && MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }
    return "";
  }

  start() {
    if (!this.mimeType) return false;
    this.chunks = [];
    const stream = this.canvas.captureStream(30);
    this.recorder = new MediaRecorder(stream, { mimeType: this.mimeType });
    this.recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.recorder.start();
    return true;
  }

  stopAndBuildBlob() {
    return new Promise((resolve) => {
      if (!this.recorder || this.recorder.state === "inactive") {
        resolve(null);
        return;
      }
      this.recorder.onstop = () => {
        const ext = this.mimeType.includes("mp4") ? "mp4" : "webm";
        const blob = new Blob(this.chunks, { type: this.mimeType || "video/webm" });
        resolve({ blob, ext });
      };
      this.recorder.stop();
    });
  }
}