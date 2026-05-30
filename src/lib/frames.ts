export interface FrameMetadata {
  id: string;
  label: string;
  type: 'browser' | 'device';
  image?: string;
  safeArea?: {
    top: string;
    left: string;
    right: string;
    bottom: string;
  };
}

export const FRAMES: FrameMetadata[] = [
  {
    id: 'none',
    label: 'None',
    type: 'browser',
  },
  {
    id: 'browser-chrome',
    label: 'Chrome',
    type: 'browser',
  },
  {
    id: 'browser-safari',
    label: 'Safari',
    type: 'browser',
  },
  {
    id: 'browser-arc',
    label: 'Arc',
    type: 'browser',
  },
  {
    id: 'device-iphone-15',
    label: 'iPhone 15',
    type: 'device',
  },
  {
    id: 'device-macbook',
    label: 'MacBook Pro',
    type: 'device',
  },
  {
    id: 'device-ipad',
    label: 'iPad Air',
    type: 'device',
  },
];
