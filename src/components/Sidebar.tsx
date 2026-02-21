'use client';

import { useState } from 'react';
import { Image, Video, Music, Sparkles } from 'lucide-react';
import ImageGenerator from './generators/ImageGenerator';
import VideoGenerator from './generators/VideoGenerator';

interface SidebarProps {
    activeTab: 'image' | 'video' | 'audio';
    onTabChange: (tab: 'image' | 'video' | 'audio') => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    const tabs = [
        { id: 'image' as const, label: 'Image Generator', icon: Image },
        { id: 'video' as const, label: 'Video Generator', icon: Video },
        { id: 'audio' as const, label: 'Audio (Soon)', icon: Music, disabled: true },
    ];

    return (
        <aside className="w-[360px] bg-[var(--sidebar-bg)] border-r border-[var(--border-color)] flex flex-col overflow-hidden">
            {/* Logo */}
            <div className="px-6 py-5 border-b border-[var(--border-color)]">
                <h1 className="text-xl font-bold text-white">AI Generator</h1>
                <p className="text-xs text-[var(--text-secondary)] mt-1">Create stunning visuals with AI</p>
            </div>

            {/* Tabs */}
            <div className="px-4 py-4 border-b border-[var(--border-color)]">
                <div className="flex flex-col gap-2">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => !tab.disabled && onTabChange(tab.id)}
                                disabled={tab.disabled}
                                className={`w-full px-4 py-2.5 rounded-lg font-medium text-sm text-left transition-all flex items-center gap-3 ${activeTab === tab.id
                                        ? 'bg-[var(--primary)] text-white'
                                        : tab.disabled
                                            ? 'bg-[var(--card-bg)] text-[var(--text-tertiary)] cursor-not-allowed border border-[var(--border-color)]'
                                            : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                                    }`}
                            >
                                <Icon size={18} />
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Generator Content */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
                {activeTab === 'image' && <ImageGenerator />}
                {activeTab === 'video' && <VideoGenerator />}
                {activeTab === 'audio' && (
                    <div className="text-center text-[var(--text-secondary)] py-12">
                        <Music size={48} className="mx-auto mb-4 opacity-30" />
                        <p className="text-sm">Audio generation coming soon!</p>
                    </div>
                )}
            </div>

            {/* Bottom Actions */}
            <div className="px-4 py-4 border-t border-[var(--border-color)]">
                <button className="w-full px-4 py-3 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] transition-all font-semibold text-white flex items-center justify-center gap-2">
                    <Sparkles size={18} />
                    Generate
                </button>
            </div>
        </aside>
    );
}
