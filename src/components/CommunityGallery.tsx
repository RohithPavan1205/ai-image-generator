'use client';

import { useState } from 'react';
import { Heart, Copy, Wand2, X, Sparkles } from 'lucide-react';

interface ImageData {
  id: number;
  url: string;
  title: string;
  user: string;
  likes: string;
  remixes: number;
  trending?: boolean;
  prompt: string;
  model: string;
  strength: number;
}

interface CommunityGalleryProps {
  onSwitchToResults?: () => void;
  onRemix?: (image: ImageData) => void;
}

export default function CommunityGallery({ onSwitchToResults, onRemix }: CommunityGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);
  const [likedImages, setLikedImages] = useState<Set<number>>(new Set());
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const images: ImageData[] = [
    { id: 1, url: 'https://picsum.photos/seed/neon1/800/600', title: 'Neon Dreams', user: 'Sarah Jen', likes: '2.4k', remixes: 124, prompt: 'Hyper-realistic neon dreams cityscape, cyberpunk aesthetic, vibrant purple and blue lighting, cinematic composition, 8k resolution, octane render', model: 'SDXL Turbo', strength: 85 },
    { id: 2, url: 'https://picsum.photos/seed/fluid2/800/1000', title: 'Red Fluidity', user: 'Alex Chen', likes: '8.1k', remixes: 850, trending: true, prompt: 'Abstract red fluid art, flowing liquid textures, high contrast, dramatic lighting, professional photography', model: 'Midjourney v6', strength: 92 },
    { id: 3, url: 'https://picsum.photos/seed/wave3/800/700', title: 'Abstract Waves', user: 'Mike Ross', likes: '1.2k', remixes: 56, prompt: 'Colorful abstract wave patterns, smooth gradients, modern minimalist design, 4k wallpaper', model: 'DALL-E 3', strength: 78 },
    { id: 4, url: 'https://picsum.photos/seed/city4/800/600', title: 'Future City', user: 'Dora Lee', likes: '5.4k', remixes: 120, prompt: '3D rendered futuristic city, glossy materials, studio lighting, reflective surface, photorealistic', model: 'SDXL', strength: 88 },
    { id: 5, url: 'https://picsum.photos/seed/ocean5/800/900', title: 'Ocean Mist', user: 'Tom H.', likes: '890', remixes: 24, prompt: 'Misty ocean waves at sunrise, soft pastel tones, long exposure photography, serene mood', model: 'Stable Diffusion', strength: 82 },
    { id: 6, url: 'https://picsum.photos/seed/space6/800/700', title: 'Cosmic Spiral', user: 'Yuki M.', likes: '2.3k', remixes: 450, prompt: 'Cosmic spiral galaxy, deep space photography, vibrant nebula colors, astronomical detail', model: 'Midjourney v6', strength: 95 },
    { id: 7, url: 'https://picsum.photos/seed/dark7/800/1100', title: 'Dark Portal', user: 'James B.', likes: '670', remixes: 89, prompt: 'Abstract dark portal, cosmic dust, particle effects, mysterious atmosphere', model: 'SDXL Turbo', strength: 75 },
    { id: 8, url: 'https://picsum.photos/seed/liquid8/800/800', title: 'Liquid Chrome', user: 'Lisa K.', likes: '1.1k', remixes: 102, prompt: 'Liquid chrome abstract art, metallic reflections, smooth flowing shapes, ultra HD', model: 'DALL-E 3', strength: 87 },
    { id: 9, url: 'https://picsum.photos/seed/color9/800/600', title: 'Liquid Art', user: 'Rob A.', likes: '3.3k', remixes: 220, prompt: 'Colorful liquid art photography, fluid dynamics, macro detail, vibrant colors', model: 'Midjourney v6', strength: 90 },
    { id: 10, url: 'https://picsum.photos/seed/purple10/800/700', title: 'Purple Haze', user: 'Annie L.', likes: '4.4k', remixes: 670, prompt: 'Purple haze abstract background, soft gradients, dreamy atmosphere, wallpaper design', model: 'SDXL', strength: 80 },
    { id: 11, url: 'https://picsum.photos/seed/port11/800/1000', title: 'Cyber Portrait', user: 'Klaus N.', likes: '4.2k', remixes: 312, prompt: 'Cyberpunk portrait with neon face paint, futuristic makeup, dramatic lighting, high fashion', model: 'Midjourney v6', strength: 93 },
    { id: 12, url: 'https://picsum.photos/seed/samurai12/800/900', title: 'Neon Samurai', user: 'Kenji T.', likes: '1.9k', remixes: 156, trending: true, prompt: 'Neon samurai warrior in cyberpunk Tokyo, rain-soaked streets, dramatic pose, cinematic', model: 'SDXL Turbo', strength: 89 },
    { id: 13, url: 'https://picsum.photos/seed/mount13/800/600', title: 'Mountain Majesty', user: 'Elsa V.', likes: '3.7k', remixes: 198, prompt: 'Epic mountain landscape at golden hour, dramatic clouds, cinematic wide angle, ultra detailed', model: 'DALL-E 3', strength: 91 },
    { id: 14, url: 'https://picsum.photos/seed/aurora14/800/700', title: 'Aurora Glow', user: 'Nikolai P.', likes: '6.2k', remixes: 540, trending: true, prompt: 'Northern lights aurora borealis over frozen tundra, vibrant greens and purples, astrophotography', model: 'Midjourney v6', strength: 97 },
    { id: 15, url: 'https://picsum.photos/seed/ocean15/800/600', title: 'Ocean Vista', user: 'Marco D.', likes: '1.8k', remixes: 77, prompt: 'Aerial view of turquoise ocean and white sand beaches, tropical paradise, drone photography', model: 'SDXL', strength: 84 },
    { id: 16, url: 'https://picsum.photos/seed/forest16/800/900', title: 'Forest Light', user: 'Hana S.', likes: '2.1k', remixes: 133, prompt: 'Enchanted forest with god rays, mist, lush greenery, fantasy atmosphere, ultra detailed', model: 'Stable Diffusion', strength: 86 },
    { id: 17, url: 'https://picsum.photos/seed/desert17/800/600', title: 'Desert Dunes', user: 'Omar F.', likes: '990', remixes: 42, prompt: 'Vast sand dunes at sunset, golden orange tones, minimalist composition, cinematic', model: 'DALL-E 3', strength: 79 },
    { id: 18, url: 'https://picsum.photos/seed/peak18/800/1050', title: 'Rocky Peaks', user: 'Freya H.', likes: '1.5k', remixes: 61, prompt: 'Dramatic rocky mountain peaks above clouds, moody atmosphere, high contrast black and white', model: 'SDXL Turbo', strength: 83 },
    { id: 19, url: 'https://picsum.photos/seed/earth19/800/700', title: 'Earth from Space', user: 'Zara T.', likes: '7.8k', remixes: 920, trending: true, prompt: 'Planet Earth from orbit, blue marble, clouds and continents, NASA style photography', model: 'Midjourney v6', strength: 96 },
    { id: 20, url: 'https://picsum.photos/seed/nebula20/800/800', title: 'Nebula Cloud', user: 'Ivan R.', likes: '3.4k', remixes: 275, prompt: 'Colorful nebula in deep space, Hubble telescope style, vivid gas clouds, star field', model: 'SDXL', strength: 94 },
    { id: 21, url: 'https://picsum.photos/seed/snow21/800/600', title: 'Snowy Alps', user: 'Lena B.', likes: '2.6k', remixes: 147, prompt: 'Snow-capped alpine peaks at night with starry sky, long exposure photography, blue tones', model: 'DALL-E 3', strength: 88 },
    { id: 22, url: 'https://picsum.photos/seed/arctic22/800/700', title: 'Arctic Night', user: 'Bjorn A.', likes: '4.0k', remixes: 330, prompt: 'Arctic landscape under northern lights, polar night, icy reflections, ethereal glow', model: 'Midjourney v6', strength: 92 },
    { id: 23, url: 'https://picsum.photos/seed/fog23/800/900', title: 'Valley Fog', user: 'Mei L.', likes: '1.3k', remixes: 68, prompt: 'Foggy mountain valley at dawn, layers of mist, peaceful and atmospheric landscape', model: 'Stable Diffusion', strength: 81 },
    { id: 24, url: 'https://picsum.photos/seed/fall24/800/600', title: 'Waterfall Bliss', user: 'Priya K.', likes: '2.9k', remixes: 188, prompt: 'Majestic waterfall in tropical rainforest, long exposure silky water, lush greenery', model: 'SDXL Turbo', strength: 87 },
    { id: 25, url: 'https://picsum.photos/seed/storm25/800/800', title: 'Wild Lightning', user: 'Cole M.', likes: '5.5k', remixes: 480, trending: true, prompt: 'Lightning storm over cityscape, multiple bolts, dramatic sky, long exposure night photography', model: 'Midjourney v6', strength: 95 },
    { id: 26, url: 'https://picsum.photos/seed/lav26/800/600', title: 'Lavender Fields', user: 'Chloe R.', likes: '3.1k', remixes: 210, prompt: 'Endless purple lavender fields at golden hour, soft bokeh, romantic atmosphere, Provence', model: 'DALL-E 3', strength: 83 },
    { id: 27, url: 'https://picsum.photos/seed/bloom27/800/700', title: 'Cherry Blossom', user: 'Sakura Y.', likes: '4.7k', remixes: 390, prompt: 'Japanese cherry blossom trees, pink petals falling, serene garden, soft light', model: 'SDXL', strength: 89 },
    { id: 28, url: 'https://picsum.photos/seed/cliff28/800/900', title: 'Sunset Cliffs', user: 'Diego P.', likes: '2.2k', remixes: 115, prompt: 'Dramatic ocean cliffs at sunset, warm golden light, crashing waves, wide angle', model: 'Stable Diffusion', strength: 86 },
    { id: 29, url: 'https://picsum.photos/seed/milky29/800/600', title: 'Milky Way', user: 'Astro Q.', likes: '6.9k', remixes: 710, trending: true, prompt: 'Milky Way galaxy over mountain lake, astrophotography, mirror reflection, night sky', model: 'Midjourney v6', strength: 98 },
    { id: 30, url: 'https://picsum.photos/seed/monsoon30/800/700', title: 'Monsoon Skies', user: 'Arjun S.', likes: '1.6k', remixes: 83, prompt: 'Dark monsoon storm clouds rolling in, dramatic sky, lightning in the distance, moody', model: 'SDXL Turbo', strength: 80 },
  ];

  const handleLike = (imageId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedImages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(imageId)) {
        newSet.delete(imageId);
      } else {
        newSet.add(imageId);
      }
      return newSet;
    });
  };

  const handleCopyPrompt = (prompt: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleRemix = (image: ImageData, e: React.MouseEvent) => {
    e.stopPropagation();
    onRemix?.(image);
    setSelectedImage(null);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto bg-studio-bg p-4 sm:p-6 lg:p-8 pb-32">
        <div className="max-w-[1920px] mx-auto">

          {/* Gallery Header */}
          <div className="mb-8 lg:mb-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="animate-fade-in">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 lg:mb-3 text-white tracking-tight">Community Creations</h1>
              <p className="text-studio-text-secondary text-sm sm:text-base lg:text-lg max-w-2xl">
                Explore, remix, and learn from high-quality prompts created by the community.
              </p>
            </div>

            {/* Filter/Sort */}
            <div className="flex gap-2 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-lg bg-studio-panel border border-studio-highlight text-white text-xs sm:text-sm font-medium hover:bg-studio-hover transition-colors">Trending</button>
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-lg bg-studio-panel border border-studio-border text-studio-text-secondary text-xs sm:text-sm font-medium hover:text-white hover:bg-studio-hover transition-colors">Newest</button>
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-lg bg-studio-panel border border-studio-border text-studio-text-secondary text-xs sm:text-sm font-medium hover:text-white hover:bg-studio-hover transition-colors">Top Rated</button>
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
            {images.map(img => {
              const isLiked = likedImages.has(img.id);
              return (
                <div
                  key={img.id}
                  className="relative break-inside-avoid group cursor-pointer"
                  onClick={() => setSelectedImage(img)}
                >
                  <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-studio-card border border-studio-border transition-all duration-300 group-hover:shadow-[0_20px_40px_-10px_rgba(139,92,246,0.3)] group-hover:translate-y-[-4px] group-hover:border-accent-primary/50">
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (!target.src.includes('picsum.photos')) {
                          target.src = `https://picsum.photos/seed/fallback${img.id}/800/600`;
                        }
                      }}
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-5">

                      {/* Top Actions */}
                      <div className="flex justify-end gap-2 translate-y-[-10px] group-hover:translate-y-0 transition-transform duration-300">
                        <button
                          onClick={(e) => handleLike(img.id, e)}
                          className={`p-2 rounded-lg backdrop-blur-md border transition-all ${isLiked
                            ? 'bg-red-500/20 border-red-500/50 text-red-400'
                            : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                            }`}
                          title="Like"
                        >
                          <Heart size={16} className={isLiked ? 'fill-current' : ''} />
                        </button>
                        <button
                          onClick={(e) => handleCopyPrompt(img.prompt, e)}
                          className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-colors"
                          title="Copy Prompt"
                        >
                          <Copy size={16} />
                        </button>
                        <button
                          onClick={(e) => handleRemix(img, e)}
                          className="p-2 rounded-lg bg-accent-primary/20 backdrop-blur-md border border-accent-primary/50 text-accent-primary hover:bg-accent-primary/30 transition-colors"
                          title="Remix"
                        >
                          <Wand2 size={16} />
                        </button>
                      </div>

                      {/* Bottom Info */}
                      <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        <p className="text-white/90 text-xs sm:text-sm font-medium line-clamp-2 mb-3">
                          "{img.prompt.substring(0, 80)}..."
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-white/80">
                              <Heart size={14} className={isLiked ? 'fill-current text-red-400' : 'fill-white/20'} />
                              {img.likes}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs font-bold text-white/60">
                              <Wand2 size={14} /> {img.remixes}
                            </div>
                          </div>

                          <div className="text-[10px] text-white/50 font-medium">
                            by {img.user}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Trending Badge */}
                    {img.trending && (
                      <div className="absolute top-3 left-3 px-2 py-1 bg-accent-primary/90 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider rounded shadow-lg border border-white/10 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> Trending
                      </div>
                    )}

                    {/* Prompt Strength Indicator */}
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full border border-white/10">
                        <Sparkles size={10} className="text-yellow-400" />
                        <span className="text-[10px] font-bold text-white">{img.strength}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}


          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-studio-panel border border-studio-highlight rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image Side */}
              <div className="relative bg-black flex items-center justify-center p-4 sm:p-8">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="max-w-full max-h-[60vh] lg:max-h-[80vh] object-contain rounded-lg"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/80 text-white rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Details Side */}
              <div className="p-6 sm:p-8 flex flex-col overflow-y-auto max-h-[90vh]">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{selectedImage.title}</h2>
                      <p className="text-studio-text-secondary text-sm">Created by <span className="text-accent-primary font-medium">{selectedImage.user}</span></p>
                    </div>
                    {selectedImage.trending && (
                      <div className="px-3 py-1 bg-accent-primary/20 border border-accent-primary/50 text-accent-primary text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-accent-primary rounded-full animate-pulse"></span>
                        Trending
                      </div>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 mb-8 pb-6 border-b border-studio-border">
                    <div className="flex items-center gap-2">
                      <Heart size={18} className={likedImages.has(selectedImage.id) ? 'fill-current text-red-400' : 'text-studio-text-secondary'} />
                      <span className="text-white font-bold">{selectedImage.likes}</span>
                      <span className="text-studio-text-tertiary text-sm">Likes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wand2 size={18} className="text-studio-text-secondary" />
                      <span className="text-white font-bold">{selectedImage.remixes}</span>
                      <span className="text-studio-text-tertiary text-sm">Remixes</span>
                    </div>
                  </div>

                  {/* Prompt */}
                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-studio-text-secondary uppercase tracking-wider mb-3">Prompt</h3>
                    <div className="bg-studio-card border border-studio-border rounded-xl p-4">
                      <p className="text-white text-sm leading-relaxed">{selectedImage.prompt}</p>
                    </div>
                  </div>

                  {/* Settings */}
                  <div className="mb-8">
                    <h3 className="text-sm font-bold text-studio-text-secondary uppercase tracking-wider mb-3">Settings</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-studio-card border border-studio-border rounded-lg p-3">
                        <p className="text-studio-text-tertiary text-xs mb-1">Model</p>
                        <p className="text-white font-medium text-sm">{selectedImage.model}</p>
                      </div>
                      <div className="bg-studio-card border border-studio-border rounded-lg p-3">
                        <p className="text-studio-text-tertiary text-xs mb-1">Strength</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-studio-bg rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-premium rounded-full"
                              style={{ width: `${selectedImage.strength}%` }}
                            ></div>
                          </div>
                          <span className="text-white font-bold text-sm">{selectedImage.strength}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-6 border-t border-studio-border">
                  <button
                    onClick={(e) => handleRemix(selectedImage, e)}
                    className="flex-1 h-12 bg-gradient-premium rounded-xl border border-white/10 flex items-center justify-center gap-2 text-white shadow-glow hover:shadow-[0_0_40px_-5px_rgba(139,92,246,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group relative overflow-hidden"
                  >
                    <Wand2 size={18} className="group-hover:rotate-12 transition-transform" />
                    <span className="font-bold tracking-wide uppercase text-sm">Remix This</span>
                  </button>
                  <button
                    onClick={(e) => handleCopyPrompt(selectedImage.prompt, e)}
                    className="h-12 px-6 bg-studio-card border border-studio-highlight rounded-xl flex items-center justify-center gap-2 text-white hover:bg-studio-hover transition-colors"
                  >
                    {copiedPrompt ? (
                      <>
                        <Sparkles size={18} className="text-green-400" />
                        <span className="font-medium text-sm">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={18} />
                        <span className="font-medium text-sm">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Copy Notification */}
      {copiedPrompt && !selectedImage && (
        <div className="fixed bottom-8 right-8 bg-studio-panel border border-studio-highlight rounded-xl px-6 py-3 shadow-2xl animate-fade-in z-50 flex items-center gap-3">
          <Sparkles size={18} className="text-green-400" />
          <span className="text-white font-medium">Prompt copied to clipboard!</span>
        </div>
      )}
    </>
  );
}
