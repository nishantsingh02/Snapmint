import React, { useCallback, useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { Upload } from 'lucide-react';

export const DropZone: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const imageUrl = useEditorStore((state) => state.imageUrl);
  const setImage = useEditorStore((state) => state.setImage);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        const img = new Image();
        img.onload = () => {
          setImage(url, img.width, img.height);
        };
        img.src = url;
      };
      reader.readAsDataURL(file);
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }, [setImage]);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  return (
    <div 
      onDrop={onDrop} 
      onDragOver={onDragOver}
      className="relative w-full h-full"
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={onFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      
      {!imageUrl && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#0a0a0a]/50 backdrop-blur-sm pointer-events-none">
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col items-center gap-4 pointer-events-auto">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-2">
              <Upload size={32} />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-1">Upload Screenshot</h3>
              <p className="text-zinc-500 text-sm max-w-[240px]">
                Drag and drop your image here, paste (⌘V), or browse your files.
              </p>
            </div>
            <button 
              onClick={onBrowseClick}
              className="mt-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-emerald-600/20"
            >
              Browse Files
            </button>
          </div>
        </div>
      )}
      
      {children}
    </div>
  );
};
