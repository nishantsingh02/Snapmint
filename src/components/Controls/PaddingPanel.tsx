import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { AlignCenter, ArrowUp, ArrowDown, AlignLeft, AlignRight } from 'lucide-react';

export const PaddingPanel: React.FC = () => {
  const { paddingX, paddingY, alignment, updateLayout } = useEditorStore();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs text-zinc-400">Padding X</label>
          <span className="text-xs text-zinc-500 font-mono">{paddingX}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="128"
          step="4"
          value={paddingX}
          onChange={(e) => updateLayout({ paddingX: parseInt(e.target.value) })}
          className="w-full accent-emerald-500"
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs text-zinc-400">Padding Y</label>
          <span className="text-xs text-zinc-500 font-mono">{paddingY}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="128"
          step="4"
          value={paddingY}
          onChange={(e) => updateLayout({ paddingY: parseInt(e.target.value) })}
          className="w-full accent-emerald-500"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs text-zinc-400">Alignment</label>
        <div className="grid grid-cols-5 gap-1 bg-zinc-800 p-1 rounded-md">
          {(['left', 'top', 'center', 'bottom', 'right'] as const).map((align) => (
            <button
              key={align}
              onClick={() => updateLayout({ alignment: align })}
              className={`p-1.5 rounded flex items-center justify-center ${
                alignment === align ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title={align}
            >
              {align === 'center' && <AlignCenter size={14} />}
              {align === 'top' && <ArrowUp size={14} />}
              {align === 'bottom' && <ArrowDown size={14} />}
              {align === 'left' && <AlignLeft size={14} />}
              {align === 'right' && <AlignRight size={14} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
