import React from 'react';
import { useEditorStore } from '../../store/editorStore';

export const BackgroundLayer: React.FC = () => {
  const { bgMode, bgSolid, bgGradient, imageUrl } = useEditorStore();

  const getBackgroundStyle = () => {
    switch (bgMode) {
      case 'solid':
        return { backgroundColor: bgSolid };
      case 'gradient':
        return {
          background: `linear-gradient(${bgGradient.angle}deg, ${bgGradient.from}, ${bgGradient.to})`,
        };
      case 'blur':
        return { backgroundColor: 'transparent' };
      default:
        return {};
    }
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" style={getBackgroundStyle()}>
      {bgMode === 'blur' && imageUrl && (
        <div
          className="absolute inset-0 scale-125 blur-3xl opacity-50"
          style={{
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
    </div>
  );
};
