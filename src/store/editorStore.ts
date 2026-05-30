import { create } from 'zustand';

export type BgMode = 'solid' | 'gradient' | 'mesh' | 'blur';

export interface ShadowConfig {
  enabled: boolean;
  type: 'none' | 'soft' | 'medium' | 'hard' | 'colored';
  offsetX: number;
  offsetY: number;
  blur: number;
  spread: number;
  color: string;
  opacity: number;
}

export interface BorderConfig {
  enabled: boolean;
  color: string;
  width: number;
  glow: boolean;
}

export interface Annotation {
  id: string;
  type: 'text' | 'arrow' | 'callout';
  x: number;
  y: number;
  content?: string;
  color: string;
  fontSize?: number;
}

export interface Preset {
  id: string;
  name: string;
  config: any;
}

interface EditorState {
  // Image
  imageUrl: string | null;
  imageWidth: number;
  imageHeight: number;

  // Background
  bgMode: BgMode;
  bgSolid: string;
  bgGradient: { from: string; to: string; angle: number };
  bgMesh: string;
  bgBlur: boolean;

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
  frameId: string;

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
  updateLayout: (patch: Partial<EditorState>) => void;
  updateDecoration: (patch: Partial<EditorState>) => void;
  setFrame: (frameId: string) => void;
  setTilt: (tiltX: number, tiltY: number) => void;
  setExportScale: (scale: 1 | 2 | 3) => void;
  setExportFormat: (format: 'png' | 'jpeg') => void;
  resetAll: () => void;
}

const DEFAULT_SHADOW: ShadowConfig = {
  enabled: true,
  type: 'medium',
  offsetX: 0,
  offsetY: 20,
  blur: 40,
  spread: -10,
  color: 'rgba(0,0,0,0.3)',
  opacity: 0.3,
};

const DEFAULT_BORDER: BorderConfig = {
  enabled: false,
  color: '#ffffff',
  width: 1,
  glow: false,
};

export const useEditorStore = create<EditorState>((set) => ({
  imageUrl: null,
  imageWidth: 0,
  imageHeight: 0,

  bgMode: 'gradient',
  bgSolid: '#0f172a',
  bgGradient: { from: '#6366f1', to: '#a855f7', angle: 45 },
  bgMesh: '',
  bgBlur: true,

  paddingX: 64,
  paddingY: 64,
  alignment: 'center',
  aspectRatioId: 'free',

  borderRadius: 12,
  shadow: DEFAULT_SHADOW,
  border: DEFAULT_BORDER,

  frameId: 'none',

  tiltX: 0,
  tiltY: 0,

  exportScale: 2,
  exportFormat: 'png',

  annotations: [],
  presets: [],

  setImage: (url, w, h) => set({ imageUrl: url, imageWidth: w, imageHeight: h }),
  updateBg: (patch) => set((state) => ({ ...state, ...patch })),
  updateLayout: (patch) => set((state) => ({ ...state, ...patch })),
  updateDecoration: (patch) => set((state) => ({ ...state, ...patch })),
  setFrame: (frameId) => set({ frameId }),
  setTilt: (tiltX, tiltY) => set({ tiltX, tiltY }),
  setExportScale: (exportScale) => set({ exportScale }),
  setExportFormat: (exportFormat) => set({ exportFormat }),
  resetAll: () => set({
    imageUrl: null,
    bgMode: 'gradient',
    paddingX: 64,
    paddingY: 64,
    borderRadius: 12,
    shadow: DEFAULT_SHADOW,
    frameId: 'none',
    tiltX: 0,
    tiltY: 0,
  }),
}));
