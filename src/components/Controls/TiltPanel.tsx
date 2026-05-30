import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { RotateCcw } from 'lucide-react';

export const TiltPanel: React.FC = () => {
  const { tiltX, tiltY, setTilt } = useEditorStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <label className="text-xs text-zinc-400">3D Tilt</label>
        <button 
          onClick={() => setTilt(0, 0)}
          className="text-zinc-500 hover:text-white p-1"
          title="Reset"
        >
          <RotateCcw size={12} />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs text-zinc-500">X-Axis</label>
          <span className="text-xs text-zinc-600 font-mono">{tiltX}°</span>
        </div>
        <input
          type="range"
          min="-30"
          max="30"
          step="1"
          value={tiltX}
          onChange={(e) => setTilt(parseInt(e.target.value), tiltY)}
          className="w-full accent-emerald-500"
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs text-zinc-500">Y-Axis</label>
          <span className="text-xs text-zinc-600 font-mono">{tiltY}°</span>
        </div>
        <input
          type="range"
          min="-30"
          max="30"
          step="1"
          value={tiltY}
          onChange={(e) => setTilt(tiltX, parseInt(e.target.value))}
          className="w-full accent-emerald-500"
        />
      </div>
    </div>
  );
};
