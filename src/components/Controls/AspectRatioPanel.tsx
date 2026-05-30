import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { ASPECT_RATIOS } from '../../lib/aspectRatios';

export const AspectRatioPanel: React.FC = () => {
  const { aspectRatioId, updateLayout } = useEditorStore();

  return (
    <div className="flex flex-wrap gap-1">
      {ASPECT_RATIOS.map((ratio) => (
        <button
          key={ratio.id}
          onClick={() => updateLayout({ aspectRatioId: ratio.id })}
          className={`px-2 py-1 text-[10px] rounded border transition-colors ${
            aspectRatioId === ratio.id 
              ? 'bg-zinc-700 border-zinc-600 text-white' 
              : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          {ratio.label}
        </button>
      ))}
    </div>
  );
};
