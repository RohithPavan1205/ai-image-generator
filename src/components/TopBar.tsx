import React, { useState } from 'react';
import { LayoutGrid, Zap, Scale, Diamond, Bell, ChevronDown, Menu } from 'lucide-react';

interface TopBarProps {
  onMenuClick: () => void;
}

export default function TopBar({ onMenuClick }: TopBarProps) {
  const [activeMode, setActiveMode] = useState<'fast' | 'balanced' | 'ultra'>('balanced');

  return (
    <header className="h-16 border-b border-studio-border bg-studio-bg flex items-center justify-between px-4 sm:px-6 select-none relative z-50">
      {/* 1. Logo Section */}
      <div className="flex items-center gap-3 sm:gap-6">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="p-2 text-white hover:bg-studio-panel rounded-lg transition-colors lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 bg-accent-primary/20 rounded-xl flex items-center justify-center border border-accent-primary/20 shadow-[0_0_15px_-3px_var(--accent-primary)]">
            <LayoutGrid size={20} className="text-accent-primary" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white hidden sm:inline">AI Studio</span>
        </div>


      </div>

      {/* 2. Center - Mode Selector */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1 bg-studio-panel p-1 rounded-full border border-studio-border">
        <button
          onClick={() => setActiveMode('fast')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeMode === 'fast' ? 'bg-studio-hover text-white shadow-inner-light border border-studio-highlight' : 'text-studio-text-secondary hover:text-white hover:bg-studio-hover'}`}
        >
          <Zap size={14} className={activeMode === 'fast' ? 'text-yellow-400' : ''} />
          Fast
        </button>
        <button
          onClick={() => setActiveMode('balanced')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeMode === 'balanced' ? 'bg-studio-hover text-white shadow-inner-light border border-studio-highlight' : 'text-studio-text-secondary hover:text-white hover:bg-studio-hover'}`}
        >
          <Scale size={14} className={activeMode === 'balanced' ? 'text-blue-400' : ''} />
          Balanced
        </button>
        <button
          onClick={() => setActiveMode('ultra')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeMode === 'ultra' ? 'bg-studio-hover text-white shadow-inner-light border border-studio-highlight' : 'text-studio-text-secondary hover:text-white hover:bg-studio-hover'}`}
        >
          <Diamond size={14} className={activeMode === 'ultra' ? 'text-purple-400' : ''} />
          Ultra
        </button>
      </div>

      {/* 3. Right - User & Status */}
      <div className="flex items-center gap-6">
        {/* Job Status */}
        <button className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-studio-panel border border-studio-border hover:border-accent-primary/50 transition-colors group cursor-pointer hover:bg-studio-hover">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-status-success"></span>
          </span>
          <span className="text-xs font-medium text-studio-text-secondary group-hover:text-white transition-colors">
            2 jobs running
          </span>
        </button>

        {/* Credits */}
        <div className="hidden sm:flex flex-col items-end mr-2 cursor-pointer group">
          <span className="text-xs font-bold text-white flex items-center gap-1 group-hover:text-accent-secondary transition-colors">
            <Zap size={10} className="text-accent-secondary" fill="currentColor" />
            1,250
          </span>
          <span className="text-[10px] text-studio-text-tertiary uppercase tracking-wider font-semibold">Credits</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="p-2 text-studio-text-secondary hover:text-white hover:bg-studio-panel rounded-full transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-accent-primary rounded-full border border-studio-bg"></span>
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-premium p-[2px] cursor-pointer hover:shadow-glow transition-shadow">
            <div className="w-full h-full rounded-full bg-studio-bg flex items-center justify-center text-xs font-bold text-white uppercase">
              You
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
