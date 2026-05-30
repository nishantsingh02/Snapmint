# gemini.md — Snapmint (shots.so clone)

> This file provides full project context for Gemini CLI / AI-assisted development.
> Keep it updated as the project evolves.

---

## Project Overview

**Snapmint** is a browser-based screenshot beautification tool — a clone of [shots.so](https://shots.so).  
Users paste or upload raw screenshots, then customize backgrounds, frames, shadows, padding, and aspect ratios before exporting a polished, share-ready image.

**Target users:** Indie hackers, SaaS founders, developers, content creators posting on X, LinkedIn, and Product Hunt.  
**Core value prop:** Turn a plain screenshot into a stunning visual in under 30 seconds, with zero design skills required.

---

## Tech Stack

| Layer       | Choice                          | Notes                                      |
|-------------|----------------------------------|--------------------------------------------|
| Framework   | React + TypeScript (Vite)        | Fast DX, strong typing                     |
| Styling     | Tailwind CSS + shadcn/ui         | Rapid UI with accessible primitives        |
| Canvas/Export | `html2canvas` + `dom-to-image-more` | DOM-based rendering for high-res export |
| State       | Zustand                          | Lightweight global store for editor state  |
| Fonts       | Google Fonts (via CSS import)    | For frame labels and UI                    |
| Deployment  | Vercel                           | Zero-config, fast CDN                      |

---

## Repository Structure

```
snapmint/
├── public/
│   └── frames/               # SVG/PNG device & browser frame assets
├── src/
│   ├── components/
│   │   ├── Editor/
│   │   │   ├── Canvas.tsx          # The live preview render area
│   │   │   ├── ScreenshotLayer.tsx # The uploaded image with frame/shadow applied
│   │   │   └── BackgroundLayer.tsx # Solid / gradient / mesh / blur background
│   │   ├── Controls/
│   │   │   ├── BackgroundPanel.tsx
│   │   │   ├── FramePanel.tsx
│   │   │   ├── ShadowPanel.tsx
│   │   │   ├── PaddingPanel.tsx
│   │   │   ├── AspectRatioPanel.tsx
│   │   │   ├── TiltPanel.tsx
│   │   │   └── ExportPanel.tsx
│   │   ├── Upload/
│   │   │   └── DropZone.tsx        # Drag/drop + paste + file picker
│   │   └── shared/
│   │       └── Slider.tsx, ColorPicker.tsx, Toggle.tsx
│   ├── store/
│   │   └── editorStore.ts          # Zustand store — full editor state
│   ├── hooks/
│   │   ├── useClipboardPaste.ts    # Ctrl+V paste listener
│   │   └── useExport.ts            # html2canvas export logic
│   ├── lib/
│   │   ├── gradients.ts            # Preset gradient definitions
│   │   ├── meshGradients.ts        # CSS mesh gradient presets
│   │   ├── aspectRatios.ts         # X, LinkedIn, PH, 16:9, 1:1, etc.
│   │   └── frames.ts               # Frame metadata (browser, iPhone, etc.)
│   ├── App.tsx
│   └── main.tsx
├── gemini.md                        # ← you are here
├── package.json
└── vite.config.ts
```

---

## Feature Specs

### 1. Screenshot Upload (Must-have)
- **Drag & drop** onto the canvas or a dedicated drop zone
- **File picker** via `<input type="file" accept="image/*">`
- **Clipboard paste** — listen for `paste` event, extract `image/*` from `ClipboardEvent.clipboardData.items`
- Store the image as a base64 data URL or object URL in Zustand state
- Show an empty-state prompt ("Drop a screenshot or paste with ⌘V") before upload

### 2. Background Controls (Must-have)

Four modes, switchable via tab/toggle:

| Mode     | Implementation |
|----------|---------------|
| Solid    | Single `background-color` CSS property; color picker with hex input + presets |
| Gradient | Linear/radial gradient; pick two colors + angle; ~12 curated presets |
| Mesh     | CSS mesh gradient using multiple radial-gradient layers; ~8 presets |
| Blur     | Renders the screenshot itself scaled up and blurred as the background (`filter: blur(40px) scale(1.3)`) |

- Provide ~20 one-click color/gradient presets (popular palette from shots.so style)
- Store: `bgMode`, `bgSolid`, `bgGradient: { from, to, angle }`, `bgMesh: string`, `bgBlur: boolean`

### 3. Canvas Padding & Alignment (Must-have)
- Uniform padding slider: `0px → 120px` (step 4)
- Independent X/Y padding toggle (advanced)
- Screenshot alignment: center (default), top, bottom, left, right
- Padding value shown as numeric input alongside slider

### 4. Screenshot Decoration (Must-have)
- **Rounded corners**: slider `0 → 32px` applied to the screenshot layer
- **Shadow**: toggle + presets (None, Soft, Medium, Hard, Colored); configurable offset X/Y, blur, spread, color, opacity
- **Border**: toggle + color picker + width slider (`0 → 8px`) + optional glow (box-shadow with same color)

### 5. Browser / Device Frames (Must-have)
Frame is an SVG/PNG overlay composited on top of the screenshot.

Supported frames (Phase 1):
- `browser-arc` — Arc browser chrome (dark)
- `browser-chrome` — Chrome minimal (light + dark)
- `browser-safari` — Safari (macOS style)
- `device-iphone-15` — iPhone 15 Pro (black/silver/natural)
- `device-macbook` — MacBook Pro mockup
- `none` — No frame (default)

Implementation:
- Frame images live in `public/frames/`
- `frames.ts` exports metadata: `{ id, label, aspectRatioHint, offsetX, offsetY, scale }`
- `ScreenshotLayer.tsx` renders the frame as an absolutely positioned `<img>` over the screenshot
- Frame selector is a horizontal scroll of thumbnail previews

### 6. Aspect Ratio Presets (Must-have)

```ts
export const ASPECT_RATIOS = [
  { id: 'free',        label: 'Free',         ratio: null },
  { id: 'square',      label: '1:1',          ratio: 1 },
  { id: 'x-post',      label: 'X Post',       ratio: 16/9 },
  { id: 'x-landscape', label: 'X Landscape',  ratio: 1200/675 },
  { id: 'linkedin',    label: 'LinkedIn',     ratio: 1200/627 },
  { id: 'producthunt', label: 'Product Hunt', ratio: 1270/760 },
  { id: 'og-image',    label: 'OG Image',     ratio: 1200/630 },
  { id: 'instagram',   label: 'Instagram',    ratio: 1 },
  { id: '4-3',         label: '4:3',          ratio: 4/3 },
  { id: '16-9',        label: '16:9',         ratio: 16/9 },
];
```

- Canvas container uses `padding-top: calc(1/ratio * 100%)` trick for aspect ratio box
- "Free" mode: canvas height is driven by screenshot + padding

### 7. High-Res Export (Must-have)
- Export scale: `1x`, `2x`, `3x` (default `2x`)
- Uses `dom-to-image-more` with `{ scale: 2, quality: 1.0 }`
- Output format: PNG (lossless) or JPEG (smaller file)
- Filename: `snapmint-export.png`
- Show a brief loading state during capture (canvas is temporarily "frozen")
- Export button: prominent, top-right of the toolbar

```ts
// hooks/useExport.ts
export async function exportCanvas(ref: RefObject<HTMLDivElement>, scale: number) {
  const dataUrl = await domtoimage.toPng(ref.current!, { scale });
  const link = document.createElement('a');
  link.download = `snapmint-${Date.now()}.png`;
  link.href = dataUrl;
  link.click();
}
```

### 8. 3D Tilt / Perspective (Should-have)
- X-axis tilt: `-30deg → +30deg`
- Y-axis tilt: `-30deg → +30deg`
- Applied as CSS `transform: perspective(800px) rotateX(Xdeg) rotateY(Ydeg)`
- Smooth transition on slider change: `transition: transform 100ms ease`
- "Reset tilt" button

### 9. Text, Arrows, Callouts (Should-have)
- Add text box: click-to-place on canvas, inline editing
- Arrow tool: draw from point A to B, curved or straight
- Callout bubble: rounded rectangle with pointer
- Each annotation: color, font size, font weight controls
- Layer order: annotations rendered above screenshot but inside canvas bounds
- Store annotations as array in Zustand: `annotations: Annotation[]`

### 10. Brand Presets / Saved Themes (Should-have)
- "Save as Preset" — serializes current editor state to JSON, stored in `localStorage`
- Preset gallery: grid of thumbnails (render mini canvas previews)
- Load preset: hydrates Zustand store from saved JSON
- Max 10 presets in free tier (for future monetization)

---

## Zustand Store Shape

```ts
interface EditorState {
  // Image
  imageUrl: string | null;
  imageWidth: number;
  imageHeight: number;

  // Background
  bgMode: 'solid' | 'gradient' | 'mesh' | 'blur';
  bgSolid: string;                      // hex
  bgGradient: { from: string; to: string; angle: number };
  bgMesh: string;                       // full CSS value

  // Layout
  paddingX: number;
  paddingY: number;
  alignment: 'center' | 'top' | 'bottom' | 'left' | 'right';
  aspectRatioId: string;

  // Screenshot decoration
  borderRadius: number;
  shadow: ShadowConfig;
  border: BorderConfig;

  // Frame
  frameId: string;                      // 'none' | frame id

  // Tilt
  tiltX: number;
  tiltY: number;

  // Export
  exportScale: 1 | 2 | 3;
  exportFormat: 'png' | 'jpeg';

  // Annotations
  annotations: Annotation[];

  // Presets
  presets: Preset[];

  // Actions
  setImage: (url: string, w: number, h: number) => void;
  updateBg: (patch: Partial<EditorState>) => void;
  resetAll: () => void;
}
```

---

## UI Layout

```
┌─────────────────────────────────────────────────────┐
│  Logo         [Aspect Ratio Tabs]        [Export ▼] │  ← Top bar
├──────────────┬──────────────────────────────────────┤
│              │                                      │
│  Left Panel  │         Canvas (Live Preview)        │
│  ─────────── │                                      │
│  Background  │   ┌─────────────────────────┐        │
│  Frame       │   │   [background]          │        │
│  Padding     │   │   ┌─────────────────┐   │        │
│  Shadow      │   │   │  [frame]        │   │        │
│  Border      │   │   │  [screenshot]   │   │        │
│  Tilt        │   │   └─────────────────┘   │        │
│  Annotations │   └─────────────────────────┘        │
│              │                                      │
└──────────────┴──────────────────────────────────────┘
```

- Left panel: ~280px fixed width, scrollable, section-based accordion
- Canvas: fills remaining space, centered, overflow hidden
- Top bar: minimal, only essentials

---

## Key Implementation Notes

1. **Canvas is pure DOM + CSS** — no `<canvas>` element. `dom-to-image-more` serializes the styled DOM to a PNG. This means all visual effects (gradients, shadows, border-radius, transforms) are standard CSS.

2. **3D tilt interacts with export** — `dom-to-image-more` does NOT reliably capture `perspective` CSS on some browsers. Flatten the transform before export, or use a canvas-based approach for tilted exports.

3. **Frame SVGs must be sized correctly** — Each frame has a known "safe area" (the viewport inside the frame chrome). The screenshot must be scaled + positioned to fit exactly inside this safe area. Store `safeArea: { top, left, width, height }` in `frames.ts` metadata.

4. **Blur background mode** — render a duplicate of the screenshot, absolutely positioned, scaled up 120%, with `filter: blur(40px)`, behind the main image layer. Use `overflow: hidden` on the canvas wrapper to crop.

5. **Clipboard paste** — listen on `document` not on a specific element, so it works even when no input is focused:
   ```ts
   document.addEventListener('paste', handlePaste);
   ```

6. **Aspect ratio canvas sizing** — The canvas container must have a fixed or calculated size for `dom-to-image-more` to work correctly. Use explicit `width` + `height` in pixels on the export target element, not percentage-based sizing.

---

## Development Phases

### Phase 1 — MVP (All Must-haves)
- [ ] Drop zone + paste upload
- [ ] Background: solid + gradient + blur
- [ ] Padding slider + center alignment
- [ ] Border radius + shadow presets + border
- [ ] Browser frame overlays (3 frames)
- [ ] Aspect ratio presets (6 ratios)
- [ ] Export PNG at 1x/2x/3x

### Phase 2 — Polish (Should-haves)
- [ ] Mesh gradient background
- [ ] Full device frame library (iPhone, MacBook)
- [ ] 3D tilt controls
- [ ] Clipboard paste
- [ ] Text + annotation tools
- [ ] Brand presets (localStorage)

### Phase 3 — Growth (Nice-to-haves)
- [ ] User accounts + cloud preset sync
- [ ] Batch export / multi-screenshot templates
- [ ] Paid tier gating (presets limit, watermark removal, 3x export)
- [ ] Embed widget / API

---

## Design Language

- **Theme**: Dark UI (`#0a0a0a` base), with light canvas area for contrast
- **Accent**: Snapmint Emerald `#10b981` for interactive elements, sliders, active states
- **Font**: `JetBrains Mono` for labels/values, `Geist` or `DM Sans` for UI copy
- **Controls**: Compact, dense left panel — similar to Figma's property inspector
- **Canvas bg**: Subtle checkerboard pattern (transparent canvas indicator) before image is loaded

---

## Commands

```bash
# Install
npm install

# Dev server
npm run dev

# Build
npm run build

# Preview production build
npm run preview
```

---

## Environment Variables

None required for Phase 1 (fully client-side, no backend).

Future (Phase 3):
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

---

## Out of Scope (for now)

- Video / GIF support
- Real-time collaboration
- Server-side rendering
- Mobile-first layout (desktop editor only in Phase 1)
