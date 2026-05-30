import type { RefObject } from 'react';
import domtoimage from 'dom-to-image-more';

export function useExport() {
  const exportCanvas = async (
    ref: RefObject<HTMLDivElement>, 
    scale: number, 
    format: 'png' | 'jpeg' = 'png'
  ) => {
    if (!ref.current) return;

    try {
      const options = {
        height: ref.current.offsetHeight * scale,
        width: ref.current.offsetWidth * scale,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          width: `${ref.current.offsetWidth}px`,
          height: `${ref.current.offsetHeight}px`,
        },
      };

      let dataUrl: string;
      if (format === 'png') {
        dataUrl = await domtoimage.toPng(ref.current, options);
      } else {
        dataUrl = await domtoimage.toJpeg(ref.current, { ...options, quality: 0.95 });
      }

      const link = document.createElement('a');
      link.download = `snapmint-${Date.now()}.${format}`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return { exportCanvas };
}
