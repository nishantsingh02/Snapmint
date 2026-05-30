import { useState } from 'react';
import { useClipboardPaste } from './hooks/useClipboardPaste';
import { DropZone } from './components/Upload/DropZone';
import { Canvas } from './components/Editor/Canvas';
import { BackgroundPanel } from './components/Controls/BackgroundPanel';
import { PaddingPanel } from './components/Controls/PaddingPanel';
import { FramePanel } from './components/Controls/FramePanel';
import { ShadowPanel } from './components/Controls/ShadowPanel';
import { AspectRatioPanel } from './components/Controls/AspectRatioPanel';
import { TiltPanel } from './components/Controls/TiltPanel';
import { ExportPanel } from './components/Controls/ExportPanel';
import { Pricing } from './components/shared/Pricing';
import { 
  Layers, 
  Layout, 
  Square, 
  Monitor, 
  Settings2, 
  Box, 
  Zap
} from 'lucide-react';

function App() {
  useClipboardPaste();
  const [activeTab, setActiveTab] = useState<'editor' | 'pricing'>('editor');

  const [expandedSection, setExpandedSection] = useState<string | null>('background');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const sections = [
    { id: 'background', label: 'Background', icon: <Layers size={14} />, component: <BackgroundPanel /> },
    { id: 'frame', label: 'Frame', icon: <Monitor size={14} />, component: <FramePanel /> },
    { id: 'padding', label: 'Padding & Layout', icon: <Layout size={14} />, component: <PaddingPanel /> },
    { id: 'shadow', label: 'Shadow & Border', icon: <Square size={14} />, component: <ShadowPanel /> },
    { id: 'tilt', label: '3D Tilt', icon: <Box size={14} />, component: <TiltPanel /> },
  ];

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-emerald-500/30">
      {/* Top Bar */}
      <header className="h-14 border-b border-zinc-800 flex items-center justify-between px-6 shrink-0 bg-[#0a0a0a]/80 backdrop-blur-md z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <Zap size={18} fill="currentColor" />
          </div>
          <span className="font-bold text-white tracking-tight text-lg">Snapmint</span>
        </div>

        <div className="flex items-center gap-4">
          <nav className="flex bg-zinc-900 p-1 rounded-lg mr-4">
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                activeTab === 'editor' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Editor
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                activeTab === 'pricing' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Pricing
            </button>
          </nav>
          
          <div className="h-8 w-[1px] bg-zinc-800 mx-2" />
          
          <AspectRatioPanel />
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {activeTab === 'editor' ? (
          <>
            {/* Left Sidebar */}
            <aside className="w-72 border-r border-zinc-800 flex flex-col shrink-0 bg-[#0d0d0d] overflow-y-auto custom-scrollbar">
              <div className="p-4 space-y-1">
                {sections.map((section) => (
                  <div key={section.id} className="border-b border-zinc-800/50 last:border-0">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full py-3 flex items-center justify-between text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className={expandedSection === section.id ? 'text-emerald-400' : ''}>
                          {section.icon}
                        </span>
                        {section.label}
                      </div>
                      <span className={`transition-transform duration-200 ${expandedSection === section.id ? 'rotate-180' : ''}`}>
                        <Settings2 size={12} />
                      </span>
                    </button>
                    
                    {expandedSection === section.id && (
                      <div className="pb-4 pt-1 animate-in fade-in slide-in-from-top-1 duration-200">
                        {section.component}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-auto p-4 border-t border-zinc-800">
                <ExportPanel />
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 relative overflow-hidden flex flex-col">
              <DropZone>
                <Canvas />
              </DropZone>
              
              {/* Floating hint */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-full text-[10px] text-zinc-500 pointer-events-none">
                Hint: Paste (⌘V) to upload faster
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto bg-[#0a0a0a]">
            <Pricing />
          </div>
        )}
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }
      `}</style>
    </div>
  );
}

export default App;
