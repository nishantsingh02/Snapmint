import React, { useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { BackgroundLayer } from './BackgroundLayer';
import { ScreenshotLayer } from './ScreenshotLayer';
import { ASPECT_RATIOS } from '../../lib/aspectRatios';

export const Canvas: React.FC = () => {
  const { paddingX, paddingY, alignment, aspectRatioId, imageUrl } = useEditorStore();
  const canvasRef = useRef<HTMLDivElement>(null);

  const selectedRatio = ASPECT_RATIOS.find(r => r.id === aspectRatioId);

  const getAlignmentClass = () => {
    switch (alignment) {
      case 'center': return 'items-center justify-center';
      case 'top': return 'items-start justify-center';
      case 'bottom': return 'items-end justify-center';
      case 'left': return 'items-center justify-start';
      case 'right': return 'items-center justify-end';
      default: return 'items-center justify-center';
    }
  };

  const canvasStyle: React.CSSProperties = {
    padding: `${paddingY}px ${paddingX}px`,
    aspectRatio: selectedRatio?.ratio ? `${selectedRatio.ratio}` : 'auto',
    width: selectedRatio?.ratio ? '100%' : 'auto',
    minHeight: '400px',
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-[#121212] overflow-auto">
      <div
        id="export-canvas"
        ref={canvasRef}
        className={`relative flex transition-all duration-300 shadow-2xl ${getAlignmentClass()}`}
        style={canvasStyle}
      >
        <BackgroundLayer />
        
        {imageUrl && (
          <ScreenshotLayer />
        )}
      </div>
    </div>
  );
};
