import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { FRAMES } from '../../lib/frames';

export const FramePanel: React.FC = () => {
  const { frameId, setFrame } = useEditorStore();

  return (
    <div className="grid grid-cols-2 gap-2">
      {FRAMES.map((frame) => (
        <button
          key={frame.id}
          onClick={() => setFrame(frame.id)}
          className={`px-3 py-2 text-xs rounded border transition-colors ${
            frameId === frame.id 
              ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' 
              : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600'
          }`}
        >
          {frame.label}
        </button>
      ))}
    </div>
  );
};
