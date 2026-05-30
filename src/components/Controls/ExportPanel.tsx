import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { useExport } from '../../hooks/useExport';
import { Download, Loader2 } from 'lucide-react';

export const ExportPanel: React.FC = () => {
  const { exportScale, exportFormat, setExportScale, setExportFormat } = useEditorStore();
  const { exportCanvas } = useExport();
  const [isExporting, setIsExporting] = React.useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    const ref = { current: document.getElementById('export-canvas') as HTMLDivElement };
    await exportCanvas(ref, exportScale, exportFormat);
    setIsExporting(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="flex-1 space-y-1">
          <label className="text-[10px] text-zinc-500 uppercase">Scale</label>
          <div className="flex bg-zinc-800 p-1 rounded-md">
            {[1, 2, 3].map((s) => (
              <button
                key={s}
                onClick={() => setExportScale(s as any)}
                className={`flex-1 py-1 text-xs rounded ${
                  exportScale === s ? 'bg-zinc-700 text-white' : 'text-zinc-500'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 space-y-1">
          <label className="text-[10px] text-zinc-500 uppercase">Format</label>
          <div className="flex bg-zinc-800 p-1 rounded-md">
            {['png', 'jpeg'].map((f) => (
              <button
                key={f}
                onClick={() => setExportFormat(f as any)}
                className={`flex-1 py-1 text-xs uppercase rounded ${
                  exportFormat === f ? 'bg-zinc-700 text-white' : 'text-zinc-500'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleExport}
        disabled={isExporting}
        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-md font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
      >
        {isExporting ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Download size={16} />
        )}
        Export Image
      </button>
    </div>
  );
};
