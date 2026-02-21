'use client';

import { useState } from 'react';
import TopBar from '@/components/TopBar';
import CreationSidebar from '@/components/CreationSidebar';
import CommunityGallery from '@/components/CommunityGallery';
import ResultsView from '@/components/ResultsView';
import toast from 'react-hot-toast';

type ViewMode = 'community' | 'results';

interface GenerationResult {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  kind: 'image' | 'video' | 'audio';
}

// Define types to ensure matching with subcomponents
type AspectRatio = '1:1' | '16:9' | '9:16' | '4:5';
type NumVariants = 1 | 2 | 3 | 4;

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('community');

  // Lifted State for Creation Sidebar
  const [prompt, setPrompt] = useState('');
  const [styles, setStyles] = useState<string[]>(['Cinematic']);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [numVariants, setNumVariants] = useState<NumVariants>(1);
  const [model, setModel] = useState<string>('pollinations-free');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [results, setResults] = useState<GenerationResult[]>([]);

  // Function to map community image data to sidebar state
  // We need to define the type for the image data passed from CommunityGallery
  const handleRemix = (image: any) => {
    setPrompt(image.prompt || '');
    // Simple mapping for model if flexible, or just use what's there if it matches valid options
    // For now we preserve the model if it matches one of our options, else default or set it
    // The sidebar options are limited, so we might want to map or just set text
    // Current sidebar options: 'runwayml/stable-diffusion-v1-5', 'stabilityai/sdxl-turbo'
    // Gallery gives friendly names like 'SDXL Turbo'

    if (image.model.includes('SDXL')) {
      setModel('stabilityai/sdxl-turbo');
    } else if (image.model.includes('Stable Diffusion')) {
      setModel('runwayml/stable-diffusion-v1-5');
    } else {
      // Default fallbacks or maybe we expand our model list later
      setModel('runwayml/stable-diffusion-v1-5');
    }

    // Reset styles or try to infer? For now reset to be safe or keep default
    setStyles(['Cinematic']);

    setIsSidebarOpen(true);
    toast.success('Remix parameters loaded!');
  };

  const handleGenerate = async (payload?: { prompt?: string; aspectRatio?: string; numVariants?: number; model?: string; styles?: string[]; mode?: 'image'|'video'|'audio'; referenceImages?: string[]; startImage?: string; endImage?: string; videoAspectRatio?: '16:9'|'9:16'; nativeAudio?: boolean; voice?: 'Kore'|'Aoede'|'Charon'; pace?: number; tone?: string; }) => {
    if (isGenerating) return; // prevent concurrent generations
    setViewMode('results');
    setIsGenerating(true);
    setGenerationProgress(0);

    // Progress animation while waiting for API
    const interval = setInterval(() => {
      setGenerationProgress(prev => (prev >= 90 ? 90 : prev + 5));
    }, 300);

    let toastId: string | undefined;
    try {
      const mode = payload?.mode || 'image';
      toastId = toast.loading(mode === 'video' ? 'Generating video…' : mode === 'audio' ? 'Generating audio…' : 'Generating image…');

      // Construct final prompt with styles
      let finalPrompt = payload?.prompt || 'An abstract dreamlike landscape, vibrant colors';
      if (payload?.styles && payload.styles.length > 0) {
        finalPrompt += `, ${payload.styles.join(', ')} style`;
      }

      if (mode === 'image') {
        const selectedModel = payload?.model || 'pollinations-free';
        const provider = selectedModel.startsWith('gemini-') ? 'google' : 'pollinations';
        const res = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: finalPrompt,
            aspectRatio: payload?.aspectRatio || '1:1',
            numVariants: payload?.numVariants ?? 1,
            model: selectedModel,
            provider,
            referenceImages: payload?.referenceImages || [],
          }),
        });
        if (!res.ok) {
          let msg = 'Generation failed';
          try {
            const err = await res.json();
            msg = err?.error || msg;
            if (err?.status) msg += ` (status ${err.status})`;
            if (err?.details) {
              const d = typeof err.details === 'string' ? err.details : JSON.stringify(err.details);
              msg += `: ${d}`;
            }
          } catch { }
          throw new Error(msg);
        }
        const data = await res.json();
        const images: Array<{ id: string; url: string }> = data?.images || [];
        const newItems: GenerationResult[] = images.map((img, idx) => ({
          id: img.id || `${Date.now()}-${idx}`,
          url: img.url,
          prompt: payload?.prompt || '',
          timestamp: new Date(),
          kind: 'image',
        }));
        setResults(prev => [...newItems, ...prev]);
      } else if (mode === 'video') {
        // Start Veo op
        const startRes = await fetch('/api/video/start', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: finalPrompt,
            startImage: payload?.startImage,
            endImage: payload?.endImage,
            aspectRatio: payload?.videoAspectRatio || '16:9',
            nativeAudio: payload?.nativeAudio ?? true,
          }),
        });
        if (!startRes.ok) {
          const err = await startRes.json().catch(() => ({}));
          let msg = err?.error || 'Failed to start video generation';
          if (err?.details) msg += `: ${typeof err.details === 'string' ? err.details : JSON.stringify(err.details)}`;
          throw new Error(msg);
        }
        const { name } = await startRes.json();
        // Poll until done
        let done = false;
        let videoUrl: string | undefined;
        const startTime = Date.now();
        while (!done) {
          await new Promise(r => setTimeout(r, 2500));
          const opRes = await fetch(`/api/video/ops/${encodeURIComponent(name)}`);
          if (!opRes.ok) break;
          const op = await opRes.json();
          done = Boolean(op?.done);
          if (done) {
            videoUrl = op?.response?.videos?.[0]?.uri;
          }
          // Safety timeout after ~2 minutes
          if (Date.now() - startTime > 120000) break;
        }
        if (!videoUrl) throw new Error('Video generation did not complete');
        const item: GenerationResult = {
          id: `${Date.now()}-video`,
          url: videoUrl,
          prompt: payload?.prompt || '',
          timestamp: new Date(),
          kind: 'video',
        };
        setResults(prev => [item, ...prev]);
      } else if (mode === 'audio') {
        const ttsRes = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: finalPrompt,
            voice: payload?.voice || 'Aoede',
            pace: payload?.pace ?? 1.0,
            tone: payload?.tone || '',
          }),
        });
        if (!ttsRes.ok) {
          const err = await ttsRes.json().catch(() => ({}));
          let msg = err?.error || 'TTS failed';
          if (err?.details) msg += `: ${typeof err.details === 'string' ? err.details : JSON.stringify(err.details)}`;
          throw new Error(msg);
        }
        const { audioUrl } = await ttsRes.json();
        const item: GenerationResult = {
          id: `${Date.now()}-audio`,
          url: audioUrl,
          prompt: payload?.prompt || '',
          timestamp: new Date(),
          kind: 'audio',
        };
        setResults(prev => [item, ...prev]);
      }
      toast.success('Generation complete!');
      setGenerationProgress(100);
    } catch (e: any) {
      console.error(e);
      toast.error(e?.message || 'Failed to generate image');
      setGenerationProgress(0);
    } finally {
      if (toastId) toast.dismiss(toastId);
      clearInterval(interval);
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0c0c0e] text-white overflow-hidden">
      {/* Global Top Navigation */}
      <TopBar onMenuClick={() => setIsSidebarOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Side: Creation Sidebar */}
        <CreationSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onGenerate={handleGenerate}
          prompt={prompt}
          setPrompt={setPrompt}
          styles={styles}
          setStyles={setStyles}
          aspectRatio={aspectRatio}
          setAspectRatio={setAspectRatio}
          model={model}
          setModel={setModel}
          numVariants={numVariants}
          setNumVariants={setNumVariants}
        />

        {/* Center/Right: Dynamic Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {viewMode === 'community' ? (
            <CommunityGallery
              onSwitchToResults={() => setViewMode('results')}
              onRemix={handleRemix}
            />
          ) : (
            <ResultsView
              isGenerating={isGenerating}
              progress={generationProgress}
              results={results}
              onNewGeneration={() => {
                setIsSidebarOpen(true);
                // Optionally reset or keep previous settings
              }}
            />
          )}
        </main>
      </div>

      {/* View Mode Toggle - Floating Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-2 bg-studio-panel border border-studio-highlight rounded-full p-1.5 shadow-2xl">
        <button
          onClick={() => setViewMode('community')}
          className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${viewMode === 'community'
            ? 'bg-gradient-premium text-white shadow-glow'
            : 'text-studio-text-secondary hover:text-white'
            }`}
        >
          Community
        </button>
        <button
          onClick={() => setViewMode('results')}
          className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all relative ${viewMode === 'results'
            ? 'bg-gradient-premium text-white shadow-glow'
            : 'text-studio-text-secondary hover:text-white'
            }`}
        >
          My Results
          {results.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-primary rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-studio-panel">
              {results.length}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
