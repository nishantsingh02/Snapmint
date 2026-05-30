import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { GRADIENTS, SOLID_COLORS } from '../../lib/gradients';

export const BackgroundPanel: React.FC = () => {
  const { bgMode, bgSolid, bgGradient, updateBg } = useEditorStore();

  return (
    <div className="space-y-4">
      <div className="flex bg-zinc-800 p-1 rounded-md">
        {(['solid', 'gradient', 'blur'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => updateBg({ bgMode: mode })}
            className={`flex-1 px-2 py-1 text-xs capitalize rounded ${
              bgMode === mode ? 'bg-zinc-700 text-white' : 'text-zinc-400'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      {bgMode === 'solid' && (
        <div className="grid grid-cols-6 gap-2">
          {SOLID_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => updateBg({ bgSolid: color })}
              className={`w-6 h-6 rounded-full border border-zinc-700 ${
                bgSolid === color ? 'ring-2 ring-emerald-500' : ''
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
          <input 
            type="color" 
            value={bgSolid}
            onChange={(e) => updateBg({ bgSolid: e.target.value })}
            className="w-6 h-6 rounded-full overflow-hidden border-none p-0 cursor-pointer"
          />
        </div>
      )}

      {bgMode === 'gradient' && (
        <div className="grid grid-cols-4 gap-2">
          {GRADIENTS.map((grad) => (
            <button
              key={grad.id}
              onClick={() => updateBg({ bgGradient: { from: grad.from, to: grad.to, angle: grad.angle } })}
              className={`w-full aspect-square rounded-md border border-zinc-700 ${
                bgGradient.from === grad.from && bgGradient.to === grad.to ? 'ring-2 ring-emerald-500' : ''
              }`}
              style={{ background: `linear-gradient(${grad.angle}deg, ${grad.from}, ${grad.to})` }}
            />
          ))}
        </div>
      )}

      {bgMode === 'blur' && (
        <p className="text-xs text-zinc-500 italic">
          Uses a blurred version of your screenshot as the background.
        </p>
      )}
    </div>
  );
};
