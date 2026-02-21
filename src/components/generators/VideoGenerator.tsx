'use client';

import { useState } from 'react';
import { Type, Image as ImageIcon, ArrowRightLeft, Upload, Clock, Move } from 'lucide-react';

export default function VideoGenerator() {
    const [mode, setMode] = useState<'text' | 'image' | 'transition'>('text');
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState('16:9');
    const [duration, setDuration] = useState('4-6s');
    const [motion, setMotion] = useState('medium');
    const [startImage, setStartImage] = useState<File | null>(null);
    const [endImage, setEndImage] = useState<File | null>(null);

    const aspectRatios = [
        { value: '16:9', label: '16:9' },
        { value: '9:16', label: '9:16' },
        { value: '1:1', label: '1:1' },
    ];

    const durations = [
        { value: '4-6s', label: '4-6s' },
        { value: '8s', label: '8s' },
    ];

    const motionLevels = [
        { value: 'subtle', label: 'Subtle' },
        { value: 'medium', label: 'Medium' },
        { value: 'strong', label: 'Strong' },
    ];

    return (
        <div className="space-y-5">
            {/* Mode Selection */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">Mode</label>
                <div className="flex flex-col gap-2">
                    <button
                        onClick={() => setMode('text')}
                        className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all text-left flex items-center gap-2 ${mode === 'text'
                                ? 'bg-white text-black'
                                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                            }`}
                    >
                        <Type size={16} />
                        Text-to-Video
                    </button>
                    <button
                        onClick={() => setMode('image')}
                        className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all text-left flex items-center gap-2 ${mode === 'image'
                                ? 'bg-white text-black'
                                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                            }`}
                    >
                        <ImageIcon size={16} />
                        Image-to-Video
                    </button>
                    <button
                        onClick={() => setMode('transition')}
                        className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all text-left flex items-center gap-2 ${mode === 'transition'
                                ? 'bg-white text-black'
                                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                            }`}
                    >
                        <ArrowRightLeft size={16} />
                        Image Transition
                    </button>
                </div>
            </div>

            {/* Image Uploads */}
            {(mode === 'image' || mode === 'transition') && (
                <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">
                        {mode === 'image' ? 'Upload Image' : 'Start & End Images'}
                    </label>
                    <div className={`grid ${mode === 'transition' ? 'grid-cols-2' : 'grid-cols-1'} gap-2`}>
                        <ImageUpload
                            label={mode === 'transition' ? 'Start' : 'Upload'}
                            file={startImage}
                            onUpload={setStartImage}
                        />
                        {mode === 'transition' && (
                            <ImageUpload
                                label="End"
                                file={endImage}
                                onUpload={setEndImage}
                            />
                        )}
                    </div>
                </div>
            )}

            {/* Prompt */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">
                    Prompt {mode !== 'text' && '(Optional)'}
                </label>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={
                        mode === 'text'
                            ? 'Describe your video...'
                            : 'Add motion description (optional)...'
                    }
                    className="w-full px-3 py-2.5 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg text-sm text-white placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--primary)] resize-none"
                    rows={3}
                />
            </div>

            {/* Aspect Ratio */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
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

            {/* Duration */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide flex items-center gap-2">
                    <Clock size={14} />
                    Duration
                </label>
                <div className="grid grid-cols-2 gap-2">
                    {durations.map((dur) => (
                        <button
                            key={dur.value}
                            onClick={() => setDuration(dur.value)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${duration === dur.value
                                    ? 'bg-white text-black'
                                    : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                                }`}
                        >
                            {dur.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Motion Intensity */}
            <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2 uppercase tracking-wide flex items-center gap-2">
                    <Move size={14} />
                    Motion / Camera Movement
                </label>
                <div className="grid grid-cols-3 gap-2">
                    {motionLevels.map((level) => (
                        <button
                            key={level.value}
                            onClick={() => setMotion(level.value)}
                            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${motion === level.value
                                    ? 'bg-white text-black'
                                    : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                                }`}
                        >
                            {level.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Camera Presets */}
            <details className="group">
                <summary className="cursor-pointer text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors list-none flex items-center justify-between uppercase tracking-wide">
                    <span>Camera Presets</span>
                    <span className="text-xs text-[var(--text-tertiary)] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    {['Pan Left', 'Pan Right', 'Zoom In', 'Zoom Out', 'Orbit', 'Static'].map((preset) => (
                        <button
                            key={preset}
                            className="px-3 py-2 rounded-lg text-xs font-medium bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white transition-all border border-[var(--border-color)]"
                        >
                            {preset}
                        </button>
                    ))}
                </div>
            </details>
        </div>
    );
}

// Image Upload Component
function ImageUpload({
    label,
    file,
    onUpload,
}: {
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
                className={`aspect-video rounded-lg border transition-all flex flex-col items-center justify-center gap-2 ${file
                        ? 'border-[var(--primary)] bg-[var(--primary)]/10'
                        : 'border-dashed border-[var(--border-color)] bg-[var(--card-bg)] hover:border-[var(--text-tertiary)]'
                    }`}
            >
                <Upload size={24} className={file ? 'text-[var(--primary)]' : 'text-[var(--text-tertiary)]'} />
                <span className="text-xs text-[var(--text-secondary)]">{label}</span>
                {file && <span className="text-xs text-[var(--primary)]">✓ Uploaded</span>}
            </div>
        </label>
    );
}
