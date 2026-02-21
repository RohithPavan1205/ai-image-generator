'use client';

import { useEffect, useState } from 'react';
import { Sparkles, Zap, CheckCircle, Download, Share2, Wand2 } from 'lucide-react';

interface GenerationResult {
    id: string;
    url: string;
    prompt: string;
    timestamp: Date;
}

interface ResultsViewProps {
    isGenerating: boolean;
    progress: number;
    results: GenerationResult[];
    onNewGeneration?: () => void;
}

export default function ResultsView({ isGenerating, progress, results, onNewGeneration }: ResultsViewProps) {
    const [loadingText, setLoadingText] = useState('Painting pixels ✨');
    const [selected, setSelected] = useState<GenerationResult | null>(null);
    const downloadImage = (url: string, filename: string) => {
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
    };
    const copyText = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
        } catch {}
    };

    const loadingMessages = [
        'Painting pixels ✨',
        'Mixing colors 🎨',
        'Adding magic dust ✨',
        'Crafting your vision 🌟',
        'Weaving dreams 💫',
        'Summoning creativity 🔮',
        'Rendering masterpiece 🎭',
    ];

    useEffect(() => {
        if (isGenerating) {
            const interval = setInterval(() => {
                setLoadingText(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]);
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [isGenerating]);

    const estimatedTime = Math.max(0, Math.ceil((100 - progress) / 10));

    return (
        <div className="flex-1 overflow-y-auto bg-studio-bg p-4 sm:p-6 lg:p-8 pb-32">
            <div className="max-w-[1920px] mx-auto">

                {/* Header */}
                <div className="mb-8 lg:mb-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                    <div className="animate-fade-in">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 lg:mb-3 text-white tracking-tight">
                            {isGenerating ? 'Creating Your Masterpiece' : 'Your Creations'}
                        </h1>
                        <p className="text-studio-text-secondary text-sm sm:text-base lg:text-lg max-w-2xl">
                            {isGenerating
                                ? 'AI is working its magic. This usually takes a few seconds...'
                                : 'Your generated images and videos appear here'}
                        </p>
                    </div>

                    {!isGenerating && results.length > 0 && (
                        <button
                            onClick={onNewGeneration}
                            className="px-4 sm:px-6 py-2.5 bg-gradient-premium rounded-xl border border-white/10 flex items-center gap-2 text-white shadow-glow hover:shadow-[0_0_40px_-5px_rgba(139,92,246,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                        >
                            <Wand2 size={18} />
                            <span className="font-bold text-sm">New Generation</span>
                        </button>
                    )}
                </div>

                {/* Generation Progress */}
                {isGenerating && (
                    <div className="mb-12 animate-fade-in">
                        <div className="max-w-2xl mx-auto">
                            {/* Progress Card */}
                            <div className="bg-studio-panel border border-studio-highlight rounded-2xl p-8 shadow-2xl">
                                {/* Loading Animation */}
                                <div className="flex justify-center mb-8">
                                    <div className="relative">
                                        <div className="w-24 h-24 rounded-full border-4 border-studio-border"></div>
                                        <div className="absolute inset-0 w-24 h-24 rounded-full border-4 border-transparent border-t-accent-primary animate-spin"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Sparkles className="text-accent-primary animate-pulse" size={32} />
                                        </div>
                                    </div>
                                </div>

                                {/* Loading Text */}
                                <h3 className="text-2xl font-bold text-white text-center mb-2 transition-all duration-500">
                                    {loadingText}
                                </h3>
                                <p className="text-studio-text-secondary text-center mb-8">
                                    Estimated time: {estimatedTime}s remaining
                                </p>

                                {/* Progress Bar */}
                                <div className="relative">
                                    <div className="h-3 bg-studio-card rounded-full overflow-hidden border border-studio-border">
                                        <div
                                            className="h-full bg-gradient-premium rounded-full transition-all duration-500 ease-out relative overflow-hidden"
                                            style={{ width: `${progress}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between mt-2">
                                        <span className="text-xs text-studio-text-tertiary">0%</span>
                                        <span className="text-sm font-bold text-accent-primary">{progress}%</span>
                                        <span className="text-xs text-studio-text-tertiary">100%</span>
                                    </div>
                                </div>

                                {/* Generation Steps */}
                                <div className="mt-8 grid grid-cols-4 gap-4">
                                    {[
                                        { label: 'Analyzing', progress: 25 },
                                        { label: 'Generating', progress: 50 },
                                        { label: 'Refining', progress: 75 },
                                        { label: 'Finalizing', progress: 100 },
                                    ].map((step, index) => (
                                        <div key={index} className="flex flex-col items-center gap-2">
                                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${progress >= step.progress
                                                    ? 'border-accent-primary bg-accent-primary/20 text-accent-primary'
                                                    : 'border-studio-border text-studio-text-tertiary'
                                                }`}>
                                                {progress >= step.progress ? (
                                                    <CheckCircle size={16} className="fill-current" />
                                                ) : (
                                                    <span className="text-xs font-bold">{index + 1}</span>
                                                )}
                                            </div>
                                            <span className={`text-xs font-medium transition-colors ${progress >= step.progress ? 'text-white' : 'text-studio-text-tertiary'
                                                }`}>
                                                {step.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Results Grid */}
                {!isGenerating && results.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                        {results.map((result, index) => (
                            <div
                                key={result.id}
                                className="group relative rounded-2xl overflow-hidden bg-studio-card border border-studio-border hover:border-accent-primary/50 transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(139,92,246,0.3)] hover:translate-y-[-4px] animate-fade-in cursor-pointer"
                                style={{ animationDelay: `${index * 100}ms` }}
                                onClick={() => setSelected(result)}
                            >
                                <img
                                    src={result.url}
                                    alt={`Generated ${index + 1}`}
                                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                                    {/* Top Actions */}
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); downloadImage(result.url, `generation-${result.id}.png`); }}
                                            className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-colors"
                                        >
                                            <Download size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setSelected(result); }}
                                            className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-colors"
                                        >
                                            <Share2 size={16} />
                                        </button>
                                        <button className="p-2 rounded-lg bg-accent-primary/20 backdrop-blur-md border border-accent-primary/50 text-accent-primary hover:bg-accent-primary/30 transition-colors">
                                            <Wand2 size={16} />
                                        </button>
                                    </div>

                                    {/* Bottom Info */}
                                    <div>
                                        <p className="text-white/90 text-sm font-medium line-clamp-2 mb-2">
                                            {result.prompt}
                                        </p>
                                        <p className="text-white/50 text-xs">
                                            {result.timestamp.toLocaleTimeString()}
                                        </p>
                                    </div>
                                </div>

                                {/* New Badge */}
                                {index === 0 && (
                                    <div className="absolute top-3 left-3 px-2 py-1 bg-green-500/90 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider rounded shadow-lg border border-white/10 flex items-center gap-1">
                                        <Sparkles size={10} /> New
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!isGenerating && results.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                        <div className="w-24 h-24 rounded-full bg-studio-panel border-2 border-dashed border-studio-border flex items-center justify-center mb-6">
                            <Zap size={40} className="text-studio-text-tertiary" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">No generations yet</h3>
                        <p className="text-studio-text-secondary text-center max-w-md mb-8">
                            Start creating amazing images by describing your vision in the sidebar
                        </p>
                        <button
                            onClick={onNewGeneration}
                            className="px-6 py-3 bg-gradient-premium rounded-xl border border-white/10 flex items-center gap-2 text-white shadow-glow hover:shadow-[0_0_40px_-5px_rgba(139,92,246,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                        >
                            <Wand2 size={20} />
                            <span className="font-bold">Create Your First Image</span>
                        </button>
                    </div>
                )}

                {selected && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center">
                        <div className="absolute inset-0 bg-black/70" onClick={() => setSelected(null)}></div>
                        <div className="relative z-10 w-[95vw] max-w-5xl max-h-[90vh] bg-studio-panel border border-studio-border rounded-2xl overflow-hidden shadow-2xl">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 h-full">
                                <div className="bg-black flex items-center justify-center p-4">
                                    <img src={selected.url} alt="Preview" className="max-h-[80vh] w-full object-contain rounded-lg" />
                                </div>
                                <div className="p-6 flex flex-col gap-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="text-lg font-bold text-white">Image Details</h3>
                                        <button onClick={() => setSelected(null)} className="text-studio-text-tertiary hover:text-white">✕</button>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-xs text-studio-text-tertiary">Prompt</div>
                                        <div className="text-sm text-white bg-studio-card border border-studio-highlight rounded-lg p-3 whitespace-pre-wrap break-words">
                                            {selected.prompt || '—'}
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-studio-text-tertiary">
                                        <div>Generated at</div>
                                        <div className="text-white/80">{selected.timestamp.toLocaleString()}</div>
                                    </div>
                                    <div className="mt-auto flex items-center gap-2">
                                        <button
                                            onClick={() => downloadImage(selected.url, `generation-${selected.id}.png`)}
                                            className="px-3 py-2 text-sm font-bold bg-white/10 border border-white/10 rounded-lg hover:bg-white/20 text-white"
                                        >
                                            Download
                                        </button>
                                        <button
                                            onClick={() => copyText(selected.prompt || '')}
                                            className="px-3 py-2 text-sm font-bold bg-white/10 border border-white/10 rounded-lg hover:bg-white/20 text-white"
                                        >
                                            Copy Prompt
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
