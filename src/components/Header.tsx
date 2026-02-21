'use client';

import { useState } from 'react';
import { Image, Video, Palette, Star, User } from 'lucide-react';

export default function Header() {
    const [activeCategory, setActiveCategory] = useState<'image' | 'video' | 'styles' | 'creators'>('image');

    const categories = [
        { id: 'image' as const, label: 'Image', icon: Image },
        { id: 'video' as const, label: 'Video', icon: Video },
        { id: 'styles' as const, label: 'Styles', icon: Palette },
        { id: 'creators' as const, label: 'Top Creators', icon: Star },
    ];

    return (
        <header className="border-b border-[var(--border-color)] bg-[var(--sidebar-bg)] px-8 py-5">
            <div className="flex items-center justify-between mb-6">
                {/* Title */}
                <div>
                    <h1 className="text-xl font-semibold text-white">Get inspired by the community</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">Explore amazing creations and recreate them instantly</p>
                </div>

                {/* User Actions */}
                <div className="flex items-center gap-3">
                    <button className="px-4 py-2 rounded-lg bg-[var(--card-bg)] hover:bg-[var(--hover-bg)] text-sm font-medium text-white border border-[var(--border-color)]">
                        Sign In
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-sm font-medium text-white">
                        Pricing
                    </button>
                </div>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2">
                {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${activeCategory === category.id
                                    ? 'bg-white text-black'
                                    : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-white border border-[var(--border-color)]'
                                }`}
                        >
                            <Icon size={16} />
                            {category.label}
                        </button>
                    );
                })}
            </div>
        </header>
    );
}
