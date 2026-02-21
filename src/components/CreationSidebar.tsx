'use client';

import { useState } from 'react';
import {
  Sparkles,
  Wand2,
  Palette,
  User,
  Upload,
  Plus,
  Dice5,
  CheckCircle2,
  ListVideo,
  Music,
  Image as ImageIcon,
  AlertCircle,
  Zap,
  X
} from 'lucide-react';

type GeneratorMode = 'image' | 'video' | 'audio';

// Shared type definitions
export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:5';
export type NumVariants = 1 | 2 | 3 | 4;

interface CreationSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate?: (payload: {
    prompt: string;
    aspectRatio: AspectRatio;
    numVariants: NumVariants;
    model: string;
    styles: string[];
    referenceImages?: string[];
    mode?: 'image' | 'video' | 'audio';
    startImage?: string;
    endImage?: string;
    videoAspectRatio?: '16:9' | '9:16';
    nativeAudio?: boolean;
    voice?: 'Kore' | 'Aoede' | 'Charon';
    pace?: number;
    tone?: string;
  }) => void;

  // Controlled State Props
  prompt: string;
  setPrompt: (val: string) => void;
  styles: string[];
  setStyles: (val: string[]) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (val: AspectRatio) => void;
  model: string;
  setModel: (val: string) => void;
  numVariants: NumVariants;
  setNumVariants: (val: NumVariants) => void;
}

export default function CreationSidebar({
  isOpen,
  onClose,
  onGenerate,
  prompt,
  setPrompt,
  styles,
  setStyles: setSelectedStyles,
  aspectRatio,
  setAspectRatio,
  model,
  setModel,
  numVariants,
  setNumVariants
}: CreationSidebarProps) {
  const [generatorMode, setGeneratorMode] = useState<GeneratorMode>('image');
  const [referenceImages, setReferenceImages] = useState<string[]>([]);
  const [refUrl, setRefUrl] = useState('');
  const [isAddingUrl, setIsAddingUrl] = useState(false);
  // Video state
  const [startFrame, setStartFrame] = useState<string | undefined>(undefined);
  const [endFrame, setEndFrame] = useState<string | undefined>(undefined);
  const [videoAspectRatio, setVideoAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [nativeAudio, setNativeAudio] = useState<boolean>(true);
  // Audio state
  const [voice, setVoice] = useState<'Kore' | 'Aoede' | 'Charon'>('Aoede');
  const [pace, setPace] = useState<number>(1.0);
  const [tone, setTone] = useState<string>('');

  const stylePresets = [
    { name: 'Cinematic', icon: '🎬' },
    { name: 'Realistic', icon: '📸' },
    { name: 'Anime', icon: '🎨' },
    { name: 'Cyberpunk', icon: '🦾' },
    { name: 'Fantasy', icon: '🏰' },
    { name: 'Minimalist', icon: '⚪' },
  ];

  const getPromptQuality = (text: string = '') => {
    // Safety check just in case
    if (!text) return 'empty';

    const length = text.length;
    if (length === 0) return 'empty';
    if (length < 20) return 'weak';
    if (length < 60) return 'good';
    return 'excellent';
  };

  const quality = getPromptQuality(prompt ?? '');

  const toggleStyle = (style: string) => {
    if (styles.includes(style)) {
      setSelectedStyles(styles.filter(s => s !== style));
    } else {
      setSelectedStyles([...styles, style]);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div className={`
        fixed lg:relative
        w-[85vw] sm:w-[380px] lg:w-[380px]
        bg-[#003366]/80 backdrop-blur-md border-r border-studio-border 
        flex flex-col h-full shrink-0 
        overflow-hidden select-none
        z-50 lg:z-auto
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-studio-hover text-white hover:bg-studio-card transition-colors lg:hidden z-10"
        >
          <X size={20} />
        </button>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pb-40">
          {/* Generator Mode Switcher - Minimized */}
          <div className="px-6 pt-6 pb-4">
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-white/10 rounded-xl border border-studio-border">
              <button
                onClick={() => setGeneratorMode('image')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all ${generatorMode === 'image'
                  ? 'bg-white/10 border border-[#FFD700]/60 text-white shadow-sm'
                  : 'text-studio-text-tertiary hover:text-white hover:bg-studio-hover'
                  }`}
              >
                <ImageIcon size={14} className={generatorMode === 'image' ? 'text-accent-primary' : ''} />
                <span className={`text-[11px] ${generatorMode === 'image' ? 'font-bold' : 'font-medium'}`}>Image</span>
              </button>
              <button
                onClick={() => setGeneratorMode('video')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all ${generatorMode === 'video'
                  ? 'bg-white/10 border border-[#FFD700]/60 text-white shadow-sm'
                  : 'text-studio-text-tertiary hover:text-white hover:bg-studio-hover'
                  }`}
              >
                <ListVideo size={14} className={generatorMode === 'video' ? 'text-accent-secondary' : ''} />
                <span className={`text-[11px] ${generatorMode === 'video' ? 'font-bold' : 'font-medium'}`}>Video</span>
              </button>
              <button
                onClick={() => setGeneratorMode('audio')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-all ${generatorMode === 'audio'
                  ? 'bg-white/10 border border-[#FFD700]/60 text-white shadow-sm'
                  : 'text-studio-text-tertiary hover:text-white hover:bg-studio-hover'
                  }`}
              >
                <Music size={14} className={generatorMode === 'audio' ? 'text-green-400' : ''} />
                <span className={`text-[11px] ${generatorMode === 'audio' ? 'font-bold' : 'font-medium'}`}>Audio</span>
              </button>
            </div>
          </div>

          {/* Step 1: Describe Your Vision */}
          <div className="p-6 pb-6 border-b border-studio-border relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center text-xs font-bold text-accent-primary shadow-[0_0_10px_-3px_var(--accent-primary)]">
                  1
                </div>
                <span className="text-sm font-bold text-white tracking-wide">Describe Your Vision</span>
              </div>
              {/* Character Count - Only show when typing */}
              {prompt.length > 0 && (
                <span className="text-[10px] text-studio-text-tertiary font-medium animate-fade-in">
                  {prompt.length} / 500
                </span>
              )}
            </div>

            <div className="pl-0 space-y-3 relative z-10">
              <div className="relative group">
                <textarea
                  className="w-full bg-studio-card border border-studio-highlight rounded-xl p-5 text-sm text-white placeholder-studio-text-secondary/60 focus:outline-none focus:border-accent-primary/60 focus:ring-1 focus:ring-accent-primary/30 min-h-[220px] resize-none transition-all leading-relaxed"
                  placeholder="Describe your imagination in detail...\n\nExample: A futuristic city with flying cars at sunset, neon lights reflecting on wet streets, cyberpunk style, highly detailed, cinematic lighting"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />

                {/* Prompt Quality Indicator - Moved Below */}
                <div className="flex items-center justify-between mt-2 px-1">
                  <div className={`flex items-center gap-2 text-[10px] font-bold transition-all duration-300 ${quality === 'empty' ? 'opacity-0' : 'opacity-100'
                    }`}>
                    <span className="text-studio-text-tertiary uppercase tracking-wider">Quality:</span>
                    <span className={`${quality === 'weak' ? 'text-status-error' :
                      quality === 'good' ? 'text-status-warning' :
                        'text-status-success shadow-glow'
                      }`}>
                      {quality === 'weak' && 'Weak'}
                      {quality === 'good' && 'Good'}
                      {quality === 'excellent' && 'Excellent'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <button className="group relative flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-accent-primary/10 border border-accent-primary/40 hover:bg-accent-primary/20 hover:border-accent-primary/60 transition-all overflow-hidden">
                  <div className="absolute inset-0 bg-accent-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Sparkles size={12} className="text-accent-primary group-hover:scale-110 transition-transform relative z-10" />
                  <span className="text-[10px] font-bold text-accent-primary relative z-10">Enhance</span>
                </button>
                <button className="group flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-studio-card/50 border border-studio-highlight hover:bg-studio-hover hover:border-studio-highlight transition-all">
                  <Palette size={12} className="text-studio-text-secondary group-hover:text-accent-secondary group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-studio-text-secondary group-hover:text-white">Add Style</span>
                </button>
                <button className="group flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-studio-card/50 border border-studio-highlight hover:bg-studio-hover hover:border-pink-500/50 transition-all">
                  <Dice5 size={12} className="text-studio-text-secondary group-hover:text-pink-500 group-hover:rotate-180 transition-transform duration-500" />
                  <span className="text-[10px] font-bold text-studio-text-secondary group-hover:text-white">Surprise</span>
                </button>
              </div>
            </div>
          </div>

          {/* Step 2: Style Presets */}
          <div className="p-6 pb-6 border-b border-studio-border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-studio-card border border-studio-highlight flex items-center justify-center text-xs font-bold text-studio-text-secondary">
                  2
                </div>
                <span className="text-sm font-bold text-white tracking-wide">Style Presets</span>
              </div>
              <span className="text-[10px] text-studio-text-tertiary">Select multiple</span>
            </div>

            <div className="pl-0">
              <div className="grid grid-cols-3 gap-2">
                {stylePresets.map(style => {
                  const isSelected = styles.includes(style.name);
                  return (
                    <button
                      key={style.name}
                      onClick={() => toggleStyle(style.name)}
                      className={`relative overflow-hidden flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-300 group ${isSelected
                        ? 'bg-studio-hover border-studio-highlight text-white shadow-inner-light'
                        : 'bg-studio-card/50 border-studio-highlight text-studio-text-tertiary hover:text-white hover:border-studio-highlight opacity-80 hover:opacity-100'
                        }`}
                    >
                      <span className={`text-xl filter transition-transform duration-300 ${isSelected ? 'scale-110 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]' : 'grayscale group-hover:grayscale-0'}`}>
                        {style.icon}
                      </span>
                      <span className="text-[10px] font-bold tracking-wide">{style.name}</span>
                      {isSelected && <div className="absolute inset-0 bg-accent-primary/5 blur-md"></div>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 3: Model & Settings */}
          <div className="p-6 pb-6 border-b border-studio-border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-studio-card border border-studio-highlight flex items-center justify-center text-xs font-bold text-studio-text-secondary">3</div>
                <span className="text-sm font-bold text-white tracking-wide">Model & Settings</span>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-studio-text-tertiary mb-2 uppercase tracking-wider">Model</label>
                <select
                  className="w-full bg-studio-card border border-studio-highlight rounded-lg p-2 text-sm text-white"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                >
                  <option value="pollinations-free">Free (No API)</option>
                  <option value="gemini-2.5-flash-image">Nano Banana (Gemini 2.5 Flash Image)</option>
                  <option value="gemini-3-pro-image-preview">Nano Banana Pro (Gemini 3 Pro Image)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-studio-text-tertiary mb-2 uppercase tracking-wider">Aspect Ratio</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['1:1', '16:9', '9:16', '4:5'] as const).map(r => (
                    <button
                      key={r}
                      onClick={() => setAspectRatio(r)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${aspectRatio === r ? 'bg-white text-black' : 'bg-studio-card/50 border border-studio-highlight text-studio-text-tertiary hover:text-white'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-studio-text-tertiary mb-2 uppercase tracking-wider">Variants</label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map(n => (
                    <button
                      key={n}
                      onClick={() => setNumVariants(n as 1 | 2 | 3 | 4)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${numVariants === n ? 'bg-white text-black' : 'bg-studio-card/50 border border-studio-highlight text-studio-text-tertiary hover:text-white'}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: References */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-studio-card border border-studio-highlight flex items-center justify-center text-xs font-bold text-studio-text-secondary">4</div>
                <span className="text-sm font-bold text-white tracking-wide">References</span>
              </div>
              <span className="text-[10px] font-bold text-accent-secondary bg-accent-secondary/10 px-2 py-0.5 rounded border border-accent-secondary/20 shadow-[0_0_10px_-3px_var(--accent-secondary)]">
                +40% Accuracy
              </span>
            </div>

            <div className="pl-0">
              <div className="border border-dashed border-studio-highlight hover:border-accent-secondary/60 rounded-xl p-6 flex flex-col items-center justify-center gap-3 bg-studio-card/20 hover:bg-studio-card/40 transition-all cursor-pointer group hover:shadow-[0_0_20px_-10px_rgba(59,130,246,0.2)]" onClick={() => document.getElementById('ref-upload')?.click()}>
                <div className="flex gap-5">
                  <div className="flex flex-col items-center gap-1.5 text-studio-text-tertiary group-hover:text-white transition-colors">
                    <div className="w-8 h-8 rounded-full bg-studio-bg border border-studio-highlight flex items-center justify-center group-hover:border-accent-secondary/50 transition-colors">
                      <ImageIcon size={14} />
                    </div>
                    <span className="text-[9px] font-bold">Image</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 text-studio-text-tertiary group-hover:text-white transition-colors">
                    <div className="w-8 h-8 rounded-full bg-studio-bg border border-studio-highlight flex items-center justify-center group-hover:border-accent-secondary/50 transition-colors">
                      <User size={14} />
                    </div>
                    <span className="text-[9px] font-bold">Face</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 text-studio-text-tertiary group-hover:text-white transition-colors">
                    <div className="w-8 h-8 rounded-full bg-studio-bg border border-studio-highlight flex items-center justify-center group-hover:border-accent-secondary/50 transition-colors">
                      <Plus size={14} />
                    </div>
                    <span className="text-[9px] font-bold">Add</span>
                  </div>
                </div>
                <span className="text-[10px] font-medium text-studio-text-tertiary group-hover:text-studio-text-secondary transition-colors text-center w-full">
                  Drag & drop or click to upload
                </span>
                <input id="ref-upload" type="file" accept="image/png,image/jpeg" multiple hidden onChange={async (e) => {
                  const files = Array.from(e.target.files || []).slice(0, 14);
                  const reads = await Promise.all(files.map(f => new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result));
                    reader.readAsDataURL(f);
                  })));
                  setReferenceImages(prev => [...prev, ...reads].slice(0, 14));
                }} />
              </div>
              {/* Add by URL */}
              <div className="mt-3 flex gap-2">
                <input
                  value={refUrl}
                  onChange={(e) => setRefUrl(e.target.value)}
                  placeholder="Paste image URL (PNG/JPG)"
                  className="flex-1 bg-studio-card border border-studio-highlight rounded-lg p-2 text-xs text-white placeholder-studio-text-secondary/60"
                />
                <button
                  className="px-3 rounded-lg bg-studio-hover border border-studio-highlight text-xs font-bold disabled:opacity-50"
                  disabled={!refUrl || isAddingUrl}
                  onClick={async () => {
                    try {
                      setIsAddingUrl(true);
                      const resp = await fetch(refUrl, { mode: 'cors' });
                      if (!resp.ok) throw new Error('Failed to fetch image');
                      const blob = await resp.blob();
                      if (!blob.type.startsWith('image/')) throw new Error('URL is not an image');
                      const reader = new FileReader();
                      const dataUrl: string = await new Promise((resolve, reject) => {
                        reader.onload = () => resolve(String(reader.result));
                        reader.onerror = reject;
                        reader.readAsDataURL(blob);
                      });
                      setReferenceImages(prev => [...prev, dataUrl].slice(0, 14));
                      setRefUrl('');
                    } catch (e) {
                      console.error(e);
                      // Optional: integrate toast here if desired
                    } finally {
                      setIsAddingUrl(false);
                    }
                  }}
                >
                  {isAddingUrl ? 'Adding...' : 'Add'}
                </button>
              </div>
              {referenceImages.length > 0 && (
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {referenceImages.map((src, i) => (
                    <div key={i} className="relative">
                      <img src={src} className="w-full h-16 object-cover rounded-lg border border-studio-highlight" />
                      <button className="absolute -top-2 -right-2 bg-black/60 rounded-full p-1" onClick={() => setReferenceImages(referenceImages.filter((_, idx) => idx !== i))}>
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Video Controls */}
        {generatorMode === 'video' && (
          <>
            <div className="p-6 pb-6 border-t border-studio-border">
              <div className="mb-2 text-sm font-bold text-white">Start Frame</div>
              <div className="border border-dashed border-studio-highlight rounded-xl p-6 flex flex-col items-center justify-center gap-3 bg-studio-card/20 hover:bg-studio-card/40 transition-all cursor-pointer" onClick={() => document.getElementById('start-upload')?.click()}>
                <Upload size={16} />
                <span className="text-[10px]">Upload Start Frame</span>
              </div>
              <input id="start-upload" type="file" accept="image/png,image/jpeg" hidden onChange={(e) => {
                const f = (e.target.files || [])[0]; if (!f) return; const r = new FileReader(); r.onload = () => setStartFrame(String(r.result)); r.readAsDataURL(f);
              }} />
              {startFrame && (
                <div className="mt-3 relative">
                  <img src={startFrame} className="w-full h-32 object-cover rounded-lg border border-studio-highlight" />
                  <button className="absolute -top-2 -right-2 bg-black/60 rounded-full p-1" onClick={() => setStartFrame(undefined)}><X size={12} /></button>
                </div>
              )}
            </div>
            <div className="p-6 pb-6 border-t border-studio-border">
              <div className="mb-2 text-sm font-bold text-white">End Frame</div>
              <div className="border border-dashed border-studio-highlight rounded-xl p-6 flex flex-col items-center justify-center gap-3 bg-studio-card/20 hover:bg-studio-card/40 transition-all cursor-pointer" onClick={() => document.getElementById('end-upload')?.click()}>
                <Upload size={16} />
                <span className="text-[10px]">Upload End Frame</span>
              </div>
              <input id="end-upload" type="file" accept="image/png,image/jpeg" hidden onChange={(e) => {
                const f = (e.target.files || [])[0]; if (!f) return; const r = new FileReader(); r.onload = () => setEndFrame(String(r.result)); r.readAsDataURL(f);
              }} />
              {endFrame && (
                <div className="mt-3 relative">
                  <img src={endFrame} className="w-full h-32 object-cover rounded-lg border border-studio-highlight" />
                  <button className="absolute -top-2 -right-2 bg-black/60 rounded-full p-1" onClick={() => setEndFrame(undefined)}><X size={12} /></button>
                </div>
              )}
            </div>
            <div className="p-6 pb-6 border-t border-studio-border">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold text-studio-text-tertiary uppercase tracking-wider">Native Audio</label>
                  <button onClick={() => setNativeAudio(v => !v)} className={`w-12 h-6 rounded-full border ${nativeAudio ? 'bg-[#FFD700] border-[#FFD700]' : 'bg-studio-card border-studio-highlight'}`}>
                    <span className={`block w-5 h-5 bg-black rounded-full transform transition ${nativeAudio ? 'translate-x-6' : 'translate-x-1'}`}></span>
                  </button>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-studio-text-tertiary mb-2 uppercase tracking-wider">Aspect Ratio</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['16:9', '9:16'] as const).map(r => (
                      <button key={r} onClick={() => setVideoAspectRatio(r)} className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${videoAspectRatio === r ? 'bg-[#FFD700] text-black' : 'bg-studio-card/50 border border-studio-highlight text-studio-text-tertiary hover:text-white'}`}>{r}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Audio Controls */}
        {generatorMode === 'audio' && (
          <>
            <div className="p-6 pb-6 border-t border-studio-border">
              <label className="block text-[10px] font-bold text-studio-text-tertiary mb-2 uppercase tracking-wider">Voice</label>
              <select className="w-full bg-studio-card border border-studio-highlight rounded-lg p-2 text-sm text-white" value={voice} onChange={(e) => setVoice(e.target.value as any)}>
                <option value="Kore">Kore (Firm/Professional)</option>
                <option value="Aoede">Aoede (Breezy/Friendly)</option>
                <option value="Charon">Charon (Informative/Neutral)</option>
              </select>
            </div>
            <div className="p-6 pb-6 border-t border-studio-border">
              <label className="block text-[10px] font-bold text-studio-text-tertiary mb-2 uppercase tracking-wider">Pace: {pace.toFixed(2)}x</label>
              <input type="range" min={0.5} max={2.0} step={0.05} value={pace} onChange={(e) => setPace(parseFloat(e.target.value))} className="w-full accent-[#FFD700]" />
            </div>
            <div className="p-6 pb-6 border-t border-studio-border">
              <label className="block text-[10px] font-bold text-studio-text-tertiary mb-2 uppercase tracking-wider">Tone Instructions</label>
              <textarea className="w-full bg-studio-card border border-studio-highlight rounded-xl p-4 text-sm text-white placeholder-studio-text-secondary/60 min-h-[120px]" placeholder="Sound like a helpful university assistant" value={tone} onChange={(e) => setTone(e.target.value)} />
            </div>
          </>
        )}

        {/* Generate Button Fixed Bottom */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-[#003366]/80 backdrop-blur-xl border-t border-studio-border z-20">
          {quality === 'weak' && prompt.length > 0 && (
            <div className="mb-3 flex items-center justify-center gap-1.5 text-[10px] text-status-warning animate-pulse">
              <AlertCircle size={10} />
              <span>Prompt is brief. Add more details for better results.</span>
            </div>
          )}

          <button
            onClick={() => onGenerate?.({
              prompt,
              aspectRatio,
              numVariants,
              model,
              styles,
              referenceImages,
              mode: generatorMode,
              startImage: startFrame,
              endImage: endFrame,
              videoAspectRatio,
              nativeAudio,
              voice,
              pace,
              tone,
            })}
            className="w-full h-12 rounded-xl border border-white/10 flex items-center justify-center gap-2 text-black hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group relative overflow-hidden"
            style={{ backgroundColor: '#FFD700' }}
            disabled={generatorMode === 'video' && !startFrame}
            title={generatorMode === 'video' && !startFrame ? 'Upload a Start Frame to enable video generation' : ''}
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
            <Wand2 size={18} className="group-hover:rotate-12 transition-transform relative z-10" />
            <span className="font-bold tracking-widest uppercase text-sm relative z-10">Generate</span>
          </button>

          <div className="mt-3 flex items-center justify-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
            <span className="text-[10px] text-studio-text-secondary">Cost:</span>
            <div className="flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded-full border border-white/5">
              <Zap size={10} className="fill-current text-yellow-400" />
              <span className="text-[10px] font-bold text-white">4 Credits</span>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
