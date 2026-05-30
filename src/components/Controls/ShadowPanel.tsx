import React from 'react';
import { useEditorStore } from '../../store/editorStore';

export const ShadowPanel: React.FC = () => {
  const { shadow, borderRadius, updateDecoration } = useEditorStore();

  const presets = [
    { id: 'none', label: 'None', config: { enabled: false } },
    { id: 'soft', label: 'Soft', config: { enabled: true, offsetX: 0, offsetY: 4, blur: 20, spread: 0, color: 'rgba(0,0,0,0.1)' } },
    { id: 'medium', label: 'Med', config: { enabled: true, offsetX: 0, offsetY: 20, blur: 40, spread: -10, color: 'rgba(0,0,0,0.3)' } },
    { id: 'hard', label: 'Hard', config: { enabled: true, offsetX: 0, offsetY: 30, blur: 60, spread: -15, color: 'rgba(0,0,0,0.5)' } },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs text-zinc-400">Border Radius</label>
          <span className="text-xs text-zinc-500 font-mono">{borderRadius}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="48"
          step="2"
          value={borderRadius}
          onChange={(e) => updateDecoration({ borderRadius: parseInt(e.target.value) })}
          className="w-full accent-emerald-500"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs text-zinc-400">Shadow Preset</label>
        <div className="grid grid-cols-4 gap-1 bg-zinc-800 p-1 rounded-md">
          {presets.map((p) => (
            <button
              key={p.id}
              onClick={() => updateDecoration({ shadow: { ...shadow, ...p.config, type: p.id as any } })}
              className={`py-1 text-[10px] rounded uppercase ${
                shadow.type === p.id ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {shadow.enabled && (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs text-zinc-400">Shadow Opacity</label>
            <span className="text-xs text-zinc-500 font-mono">{Math.round(shadow.opacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={shadow.opacity}
            onChange={(e) => updateDecoration({ 
              shadow: { ...shadow, opacity: parseFloat(e.target.value), color: `rgba(0,0,0,${e.target.value})` } 
            })}
            className="w-full accent-emerald-500"
          />
        </div>
      )}
    </div>
  );
};
