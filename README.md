# PDC11 ArtForge Studio

A browser-based, multi-mode live art transformation studio built with pure HTML, CSS, and Vanilla JavaScript. Upload any photo and watch it come alive stroke-by-stroke with mode-matched procedural audio, adjustable drawing speed (1x–10x), HD PNG export, and live video capture.

## Deployment (Vercel) : https://pdc11artforge-studio.vercel.app

## Features

- **11 Standalone Art Modes** — Each mode has its own dedicated page and rendering algorithm.
- **Progressive Live Drawing** — Multi-pass rendering (guidelines, base fills, shading, and fine details) instead of instant flat filters.
- **Real-Time Speed Control (1x–10x)** — Smooth cinematic pacing from slow stroke-by-stroke playback at 1x to rapid rendering at 10x.
- **Mode-Matched Procedural Audio** — Built with the Web Audio API:
  - Pencil Sketch: Graphite-on-paper scratch texture (khas-khas).
  - ASCII & Text Portrait: Mechanical keyboard typing clicks.
  - Blueprint CAD, CMYK, Glitch & Duotone: Distinct synthesized tick profiles.
- **Export Options** — Download the final artwork as an HD PNG or record the live drawing process as a video (MediaRecorder).
- **Responsive Studio Layout** — Sticky navigation bar, narrow left control rail, and a large high-definition live canvas.
- **Zero External Dependencies** — No frameworks, no build step, no API keys required.

## Active Art Modes (11)

| Mode | File | Style | Audio Profile |
| :--- | :--- | :--- | :--- |
| ASCII Art | `ascii.html` | Dense color character matrix | Typing click |
| Pencil Sketch | `sketch.html` | B&W contour & diagonal cross-hatch | Graphite scratch |
| Pixel Art | `pixel.html` | Crisp retro color block grid | Soft square pop |
| Dot Art | `dotart.html` | High-contrast B&W halftone dots | Crisp dot tap |
| Watercolor | `watercolor.html` | Translucent pigment blooms | Soft wash chime |
| Color Splash | `colorsplash.html` | Selective vibrant color over B&W | Clean accent tick |
| Text Portrait | `textportrait.html` | Custom repeating text (e.g., I LOVE YOU) | Typing click |
| Blueprint CAD | `blueprint.html` | Sobel contours on deep CAD grid | Plotter tone |
| CMYK Halftone | `cmyk.html` | 4-plate Cyan, Magenta, Yellow & Key dots | Print tap |
| Glitch Scan | `glitch.html` | RGB channel shift & CRT scanlines | Digital buzz |
| Duotone Navy | `duotone.html` | #18345C navy & warm cream editorial tone | Soft tone |

## Project Structure

```text
PDC11_ArtForgeStudio/
├── index.html              # Home gallery & studio launcher
├── ascii.html              # ASCII Art studio
├── sketch.html             # Pencil Sketch studio
├── pixel.html              # Pixel Art studio
├── dotart.html             # Dot Art studio
├── watercolor.html         # Watercolor studio
├── colorsplash.html        # Color Splash studio
├── textportrait.html       # Text Portrait studio (with custom text input)
├── blueprint.html          # Blueprint CAD studio
├── cmyk.html               # CMYK Halftone studio
├── glitch.html             # Glitch Scan studio
├── duotone.html            # Duotone Navy studio
├── css/
│   ├── globalTheme.css     # Color palette, variables & base styles
│   └── studioLayout.css    # Header, cards, left rail & canvas layout
└── js/
    ├── studioCore.js       # Canvas lifecycle, speed pacing & export logic
    ├── soundEngine.js      # Web Audio API procedural sound engine
    ├── videoExporter.js    # MediaRecorder live canvas video capture
    └── modes/              # Individual mode rendering algorithms
        ├── asciiMode.js
        ├── sketchMode.js
        ├── pixelMode.js
        ├── dotartMode.js
        ├── watercolorMode.js
        ├── colorsplashMode.js
        ├── textportraitMode.js
        ├── blueprintMode.js
        ├── cmykMode.js
        ├── glitchMode.js
        └── duotoneMode.js

## Usage

1. Select any studio mode from the home page or top navigation bar.
2. Click **Upload Image** on the left panel (PNG, JPG, or WEBP).
3. Adjust **Drawing Speed** (1x for slow live playback, 10x for fast rendering).
4. Toggle **Drawing Sound** on to hear mode-specific procedural audio.
5. *(Text Portrait only)* Enter your custom phrase in the **Portrait Text** field.
6. Click **Start Drawing** and wait for completion.
7. Export your result using **Download PNG** or **Download Video**.

## Tech Stack

- **HTML5** (Canvas API)
- **CSS3** (Custom Properties, Grid, Flexbox, camelCase naming)
- **Vanilla JavaScript** (ES Modules, Web Audio API, MediaRecorder API)