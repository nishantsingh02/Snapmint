import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { FRAMES } from '../../lib/frames';

export const ScreenshotLayer: React.FC = () => {
  const { 
    imageUrl, 
    borderRadius, 
    shadow, 
    border, 
    frameId, 
    tiltX, 
    tiltY 
  } = useEditorStore();

  const selectedFrame = FRAMES.find(f => f.id === frameId);

  const getShadowStyle = () => {
    if (!shadow.enabled) return 'none';
    const { offsetX, offsetY, blur, spread, color } = shadow;
    return `${offsetX}px ${offsetY}px ${blur}px ${spread}px ${color}`;
  };

  const containerStyle: React.CSSProperties = {
    transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
    transition: 'transform 200ms ease-out',
    boxShadow: getShadowStyle(),
    borderRadius: selectedFrame?.id === 'none' ? `${borderRadius}px` : '0',
    border: (border.enabled && selectedFrame?.id === 'none') ? `${border.width}px solid ${border.color}` : 'none',
    position: 'relative',
    display: 'inline-block',
  };

  if (!imageUrl) return null;

  return (
    <div style={containerStyle} className="relative">
      {/* Mock Browser Frames */}
      {selectedFrame && selectedFrame.type === 'browser' && selectedFrame.id !== 'none' && (
        <div className={`absolute inset-x-0 top-0 h-8 flex items-center px-3 gap-1.5 z-20 rounded-t-lg border-b border-zinc-700/50 ${
          selectedFrame.id === 'browser-arc' ? 'bg-zinc-900' : 'bg-zinc-800'
        }`}>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          {selectedFrame.id === 'browser-chrome' && (
             <div className="ml-4 h-5 w-32 bg-zinc-700/50 rounded-sm" />
          )}
          {selectedFrame.id === 'browser-safari' && (
             <div className="mx-auto h-5 w-48 bg-zinc-700/50 rounded-sm" />
          )}
        </div>
      )}

      {/* Mock Device Frame for iPhone */}
      {selectedFrame && selectedFrame.id === 'device-iphone-15' && (
        <div className="absolute -inset-[6px] border-[6px] border-zinc-900 rounded-[3rem] pointer-events-none z-20 shadow-xl ring-1 ring-zinc-700/50">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-900 rounded-b-2xl" />
        </div>
      )}

      {/* Mock Device Frame for MacBook */}
      {selectedFrame && selectedFrame.id === 'device-macbook' && (
        <div className="absolute -inset-x-8 -top-6 -bottom-2 border-[12px] border-zinc-800 rounded-t-2xl pointer-events-none z-20 shadow-2xl">
           <div className="absolute -bottom-4 -inset-x-4 h-4 bg-zinc-700 rounded-b-xl" />
        </div>
      )}

      {/* Mock Device Frame for iPad */}
      {selectedFrame && selectedFrame.id === 'device-ipad' && (
        <div className="absolute -inset-4 border-[14px] border-zinc-900 rounded-[2rem] pointer-events-none z-20 shadow-xl">
           <div className="absolute top-1/2 right-1.5 -translate-y-1/2 w-1 h-8 bg-zinc-800 rounded-full" />
        </div>
      )}

      {/* Screenshot Image */}
      <img
        src={imageUrl}
        alt="Screenshot"
        className="block w-full h-auto z-10"
        style={{
          borderRadius: selectedFrame?.id === 'none' 
            ? `${borderRadius}px` 
            : selectedFrame?.id === 'device-iphone-15' 
              ? '2.5rem' 
              : selectedFrame?.id === 'device-ipad'
                ? '1.2rem'
                : selectedFrame?.type === 'browser'
                  ? '0 0 8px 8px'
                  : '4px',
          paddingTop: selectedFrame?.type === 'browser' && selectedFrame.id !== 'none' ? '32px' : '0',
          padding: selectedFrame?.id === 'device-iphone-15' ? '12px' : selectedFrame?.id === 'device-ipad' ? '8px' : undefined,
        }}
      />
    </div>
  );
};
