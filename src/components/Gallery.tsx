'use client';

import { useState, useEffect } from 'react';
import { Heart, Download, X, Sparkles } from 'lucide-react';

interface GalleryProps {
    activeTab: 'image' | 'video' | 'audio';
}

// Sample data - will be replaced with real API data
const sampleImages = [
    { id: 1, url: 'https://picsum.photos/400/600', type: 'image', prompt: 'Futuristic cityscape at sunset' },
    { id: 2, url: 'https://picsum.photos/400/400', type: 'image', prompt: 'Abstract art with vibrant colors' },
    { id: 3, url: 'https://picsum.photos/400/500', type: 'image', prompt: 'Portrait of a cyberpunk character' },
    { id: 4, url: 'https://picsum.photos/400/700', type: 'image', prompt: 'Fantasy landscape with mountains' },
    { id: 5, url: 'https://picsum.photos/400/450', type: 'image', prompt: 'Minimalist product photography' },
    { id: 6, url: 'https://picsum.photos/400/550', type: 'image', prompt: 'Surreal dreamscape' },
    { id: 7, url: 'https://picsum.photos/400/600', type: 'image', prompt: 'Neon-lit street scene' },
    { id: 8, url: 'https://picsum.photos/400/400', type: 'image', prompt: 'Underwater coral reef' },
    { id: 9, url: 'https://picsum.photos/400/650', type: 'image', prompt: 'Space exploration scene' },
    { id: 10, url: 'https://picsum.photos/400/500', type: 'image', prompt: 'Vintage fashion photography' },
    { id: 11, url: 'https://picsum.photos/400/550', type: 'image', prompt: 'Modern architecture' },
    { id: 12, url: 'https://picsum.photos/400/600', type: 'image', prompt: 'Nature macro photography' },
];

export default function Gallery({ activeTab }: GalleryProps) {
    const [items, setItems] = useState(sampleImages);
    const [selectedItem, setSelectedItem] = useState<typeof sampleImages[0] | null>(null);
    const [favorites, setFavorites] = useState<number[]>([]);

    const toggleFavorite = (id: number) => {
        setFavorites((prev) =>
            prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
        );
    };

    return (
        <>
            <div className="flex-1 overflow-y-auto p-6">
                {/* Masonry Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                    {items.map((item) => (
                        <GalleryCard
                            key={item.id}
                            item={item}
                            isFavorite={favorites.includes(item.id)}
                            onToggleFavorite={() => toggleFavorite(item.id)}
                            onClick={() => setSelectedItem(item)}
                        />
                    ))}
                </div>

                {/* Load More */}
                <div className="text-center mt-8">
                    <button className="px-6 py-2.5 rounded-lg bg-[var(--card-bg)] hover:bg-[var(--hover-bg)] transition-colors text-sm font-medium text-white border border-[var(--border-color)]">
                        Load More
                    </button>
                </div>
            </div>

            {/* Preview Modal */}
            {selectedItem && (
                <PreviewModal
                    item={selectedItem}
                    isFavorite={favorites.includes(selectedItem.id)}
                    onToggleFavorite={() => toggleFavorite(selectedItem.id)}
                    onClose={() => setSelectedItem(null)}
                />
            )}
        </>
    );
}

// Gallery Card Component
function GalleryCard({
    item,
    isFavorite,
    onToggleFavorite,
    onClick,
}: {
    item: typeof sampleImages[0];
    isFavorite: boolean;
    onToggleFavorite: () => void;
    onClick: () => void;
}) {
    return (
        <div className="break-inside-avoid mb-4 group cursor-pointer" onClick={onClick}>
            <div className="relative rounded-lg overflow-hidden bg-[var(--card-bg)] transition-transform hover:scale-[1.02]">
                {/* Image */}
                <div className="relative aspect-auto">
                    <img
                        src={item.url}
                        alt={item.prompt}
                        className="w-full h-auto object-cover"
                    />

                    {/* Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                            <p className="text-white text-sm font-medium line-clamp-2">{item.prompt}</p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavorite();
                            }}
                            className="p-2 rounded-lg bg-black/60 backdrop-blur-sm hover:bg-black/80 transition-colors"
                        >
                            <Heart
                                size={16}
                                className={isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}
                            />
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                // Download functionality
                            }}
                            className="p-2 rounded-lg bg-black/60 backdrop-blur-sm hover:bg-black/80 transition-colors"
                        >
                            <Download size={16} className="text-white" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Preview Modal Component
function PreviewModal({
    item,
    isFavorite,
    onToggleFavorite,
    onClose,
}: {
    item: typeof sampleImages[0];
    isFavorite: boolean;
    onToggleFavorite: () => void;
    onClose: () => void;
}) {
    return (
        <div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={onClose}
        >
            <div
                className="max-w-6xl w-full max-h-full overflow-auto bg-[var(--sidebar-bg)] rounded-xl shadow-2xl border border-[var(--border-color)]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="grid md:grid-cols-2 gap-6 p-6">
                    {/* Image Preview */}
                    <div className="relative rounded-lg overflow-hidden bg-black">
                        <img
                            src={item.url}
                            alt={item.prompt}
                            className="w-full h-auto object-contain"
                        />
                    </div>

                    {/* Details & Actions */}
                    <div className="flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                            <h2 className="text-xl font-semibold text-white pr-4">{item.prompt}</h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg hover:bg-[var(--hover-bg)] transition-colors flex-shrink-0"
                            >
                                <X size={20} className="text-[var(--text-secondary)]" />
                            </button>
                        </div>

                        <div className="space-y-3 flex-1">
                            <div className="p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)]">
                                <p className="text-xs text-[var(--text-secondary)] mb-1 uppercase tracking-wide">Prompt</p>
                                <p className="text-sm text-white">{item.prompt}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)]">
                                    <p className="text-xs text-[var(--text-secondary)] mb-1 uppercase tracking-wide">Type</p>
                                    <p className="text-sm text-white capitalize">{item.type}</p>
                                </div>
                                <div className="p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)]">
                                    <p className="text-xs text-[var(--text-secondary)] mb-1 uppercase tracking-wide">Model</p>
                                    <p className="text-sm text-white">SDXL</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-3 mt-6">
                            <button
                                onClick={onToggleFavorite}
                                className={`px-4 py-2.5 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${isFavorite
                                        ? 'bg-red-500 hover:bg-red-600 text-white'
                                        : 'bg-[var(--card-bg)] hover:bg-[var(--hover-bg)] text-white border border-[var(--border-color)]'
                                    }`}
                            >
                                <Heart size={16} className={isFavorite ? 'fill-white' : ''} />
                                {isFavorite ? 'Saved' : 'Save'}
                            </button>
                            <button className="px-4 py-2.5 rounded-lg bg-[var(--card-bg)] hover:bg-[var(--hover-bg)] font-medium transition-all text-white border border-[var(--border-color)] flex items-center justify-center gap-2">
                                <Download size={16} />
                                Download
                            </button>
                        </div>

                        <button className="w-full mt-3 px-4 py-2.5 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] transition-all font-semibold text-white flex items-center justify-center gap-2">
                            <Sparkles size={16} />
                            Recreate
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
