'use client';

import { useState } from 'react';
import { Wand2, Type, Palette, User, Upload, Settings } from 'lucide-react';

export default function ImageGenerator() {
    const [mode, setMode] = useState<'auto' | 'prompt'>('auto');
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState('1:1');
    const [numVariants, setNumVariants] = useState(1);
    const [styleRef, setStyleRef] = useState<File | null>(null);
    const [characterRef, setCharacterRef] = useState<File | null>(null);
    const [customRef, setCustomRef] = useState<File | null>(null);

    const aspectRatios = [
        { value: '1:1', label: '1:1' },
        { value: '16:9', label: '16:9' },
        { value: '9:16', label: '9:16' },
        { value: '4:5', label: '4:5' },
    ];

    const handleFileUpload = (type: 'style' | 'character' | 'custom', file: File | null) => {
        if (type === 'style') setStyleRef(file);
        if (type === 'character') setCharacterRef(file);
        if (type === 'custom') setCustomRef(file);
    };

    return (
        <div className="space-y-5">
            {/* Mode Selection */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">Model</label>
                <div className="flex gap-2">
                    <button
                        onClick={() => setMode('auto')}
                        className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${mode === 'auto'
                                ? 'bg-white text-black'
                                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                            }`}
                    >
                        <Wand2 size={16} />
                        Auto
                    </button>
                    <button
                        onClick={() => setMode('prompt')}
                        className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${mode === 'prompt'
                                ? 'bg-white text-black'
                                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                            }`}
                    >
                        <Type size={16} />
                        Prompt
                    </button>
                </div>
            </div>

            {/* References */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">References</label>
                <div className="grid grid-cols-3 gap-2">
                    <ReferenceUpload
                        icon={Palette}
                        label="Style"
                        file={styleRef}
                        onUpload={(file) => handleFileUpload('style', file)}
                    />
                    <ReferenceUpload
                        icon={User}
                        label="Character"
                        file={characterRef}
                        onUpload={(file) => handleFileUpload('character', file)}
                    />
                    <ReferenceUpload
                        icon={Upload}
                        label="Upload"
                        file={customRef}
                        onUpload={(file) => handleFileUpload('custom', file)}
                    />
                </div>
            </div>

            {/* Prompt */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">Prompt</label>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your image..."
                    className="w-full px-3 py-2.5 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg text-sm text-white placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--primary)] resize-none"
                    rows={4}
                />
            </div>

            {/* Aspect Ratio */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">Aspect Ratio</label>
                <div className="grid grid-cols-4 gap-2">
                    {aspectRatios.map((ratio) => (
                        <button
                            key={ratio.value}
                            onClick={() => setAspectRatio(ratio.value)}
                            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${aspectRatio === ratio.value
                                    ? 'bg-white text-black'
                                    : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                                }`}
                        >
                            {ratio.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Number of Variants */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">
                    Number of Variants
                </label>
                <div className="flex gap-2">
                    {[1, 2, 3, 4].map((num) => (
                        <button
                            key={num}
                            onClick={() => setNumVariants(num)}
                            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${numVariants === num
                                    ? 'bg-white text-black'
                                    : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                                }`}
                        >
                            {num}
                        </button>
                    ))}
                </div>
            </div>

            {/* Advanced Options */}
            <details className="group">
                <summary className="cursor-pointer text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors list-none flex items-center justify-between uppercase tracking-wide">
                    <span className="flex items-center gap-2">
                        <Settings size={14} />
                        Advanced Options
                    </span>
                    <span className="text-xs text-[var(--text-tertiary)] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 space-y-3">
                    <div>
                        <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Seed (Optional)</label>
                        <input
                            type="number"
                            placeholder="Random"
                            className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg text-sm text-white placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--primary)]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">Guidance Scale: 7.5</label>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            defaultValue="7.5"
                            step="0.5"
                            className="w-full accent-[var(--primary)]"
                        />
                    </div>
                </div>
            </details>
        </div>
    );
}

// Reference Upload Component
function ReferenceUpload({
    icon: Icon,
    label,
    file,
    onUpload,
}: {
    icon: any;
    label: string;
    file: File | null;
    onUpload: (file: File | null) => void;
}) {
    return (
        <label className="cursor-pointer">
            <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onUpload(e.target.files?.[0] || null)}
            />
            <div
                className={`aspect-square rounded-lg border transition-all flex flex-col items-center justify-center gap-1.5 ${file
                        ? 'border-[var(--primary)] bg-[var(--primary)]/10'
                        : 'border-dashed border-[var(--border-color)] bg-[var(--card-bg)] hover:border-[var(--text-tertiary)]'
                    }`}
            >
                <Icon size={20} className={file ? 'text-[var(--primary)]' : 'text-[var(--text-tertiary)]'} />
                <span className="text-xs text-[var(--text-secondary)]">{label}</span>
                {file && <span className="text-xs text-[var(--primary)]">✓</span>}
            </div>
        </label>
    );
}
