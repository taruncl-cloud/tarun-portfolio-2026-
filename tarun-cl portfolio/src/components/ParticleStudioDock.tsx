import React, { useState } from 'react';
import { Eye, EyeOff, RotateCw, Zap } from 'lucide-react';
import { ParticleConfig, ModelType, ColorTheme } from '../types/portfolio';
import { sound } from '../utils/audioSynth';

interface ParticleStudioDockProps {
  config: ParticleConfig;
  onChangeConfig: (newConfig: Partial<ParticleConfig>) => void;
  onTriggerPulse: () => void;
  isOpen?: boolean;
  onToggleOpen?: () => void;
  isCinemaMode?: boolean;
  onToggleCinemaMode?: () => void;
}

export const ParticleStudioDock: React.FC<ParticleStudioDockProps> = ({
  config,
  onChangeConfig,
  onTriggerPulse,
  isOpen,
  onToggleOpen,
  isCinemaMode,
  onToggleCinemaMode,
}) => {
  const [activeTab, setActiveTab] = useState<'model' | 'dynamics' | 'colors'>('model');

  // isExpanded is false by default so only [Show 3D HUD Controls] pill is visible
  const isExpanded = isOpen !== undefined ? isOpen : (isCinemaMode !== undefined ? !isCinemaMode : false);
  const handleToggle = onToggleOpen || onToggleCinemaMode || (() => {});

  const themes: { id: ColorTheme; label: string; primary: string; accent: string }[] = [
    { id: 'violet-gold', label: 'Silver Starlight & Gold', primary: '#f1f5f9', accent: '#fbbf24' },
    { id: 'cyber-cyan', label: 'Cyber Cyan & Tangerine', primary: '#38bdf8', accent: '#f97316' },
    { id: 'obsidian-white', label: 'Obsidian Monochrome', primary: '#f8fafc', accent: '#94a3b8' },
    { id: 'acid-emerald', label: 'Acid Matrix Emerald', primary: '#4ade80', accent: '#a3e635' },
    { id: 'solar-amber', label: 'Solar Flares Amber', primary: '#f59e0b', accent: '#ef4444' },
  ];

  const models: { id: ModelType; name: string; tag: string }[] = [
    { id: 'particle-self', name: 'Axon Manifold', tag: 'Fluid Sculpture' },
    { id: 'neural-geode', name: 'Neural Geode', tag: 'Torus Manifold' },
    { id: 'cyber-skull', name: 'Prism Lattice', tag: 'Quantum Crystal' },
    { id: 'kinetic-core', name: 'Kinetic Core', tag: 'Orbital Gyro' },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto pointer-events-auto transition-all duration-300">
      {/* 3D HUD Controls Pill Toggle Button (matching user image) */}
      <div className="flex justify-center mb-2 relative z-10">
        <button
          onClick={() => {
            sound.playClick();
            handleToggle();
          }}
          className="flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-slate-200 bg-zinc-950/90 hover:bg-zinc-900 border border-white/15 hover:border-amber-400/50 hover:text-white rounded-full shadow-2xl backdrop-blur-md transition-all active:scale-95 group"
          title={isExpanded ? 'Hide 3D HUD Controls' : 'Show 3D HUD Controls'}
        >
          {isExpanded ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-400 transition-colors" />
              <span>Hide 3D HUD Controls</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>Show 3D HUD Controls</span>
            </>
          )}
        </button>
      </div>

      {/* Main Glassmorphic Dock Container with smooth expand/collapse */}
      <div
        className={`transition-all duration-300 ease-out origin-bottom ${
          isExpanded
            ? 'opacity-100 max-h-[600px] scale-100 pointer-events-auto translate-y-0'
            : 'opacity-0 max-h-0 scale-95 pointer-events-none overflow-hidden -translate-y-2'
        }`}
      >
        <div className="p-3 sm:p-4 rounded-2xl bg-zinc-950/90 border border-white/10 backdrop-blur-2xl shadow-2xl text-slate-200">
          {/* Header row with functional tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl">
              <button
                onClick={() => {
                  sound.playHover();
                  setActiveTab('model');
                }}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === 'model' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                3D Models
              </button>
              <button
                onClick={() => {
                  sound.playHover();
                  setActiveTab('dynamics');
                }}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === 'dynamics' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Physics & Shaders
              </button>
              <button
                onClick={() => {
                  sound.playHover();
                  setActiveTab('colors');
                }}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === 'colors' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Color Palettes
              </button>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  sound.playClick();
                  onChangeConfig({ autoRotate: !config.autoRotate });
                }}
                title="Toggle Auto Rotation"
                className={`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors flex items-center gap-1.5 ${
                  config.autoRotate
                    ? 'bg-amber-400/10 text-amber-300 border-amber-400/30'
                    : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Spin</span>
              </button>

              <button
                onClick={() => {
                  sound.playPulseWave();
                  onTriggerPulse();
                }}
                className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Shockwave</span>
              </button>
            </div>
          </div>

          {/* Tab 1: 3D Models */}
          {activeTab === 'model' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
              {models.map(m => (
                <button
                  key={m.id}
                  onClick={() => {
                    sound.playClick();
                    onChangeConfig({ model: m.id });
                  }}
                  className={`p-2 sm:p-2.5 rounded-xl text-left border transition-all ${
                    config.model === m.id
                      ? 'bg-white/10 border-amber-400/50 shadow-[0_0_15px_rgba(251,191,36,0.15)]'
                      : 'bg-white/5 border-white/5 hover:border-white/20 text-slate-300'
                  }`}
                >
                  <p className="text-xs font-bold text-white tracking-tight">{m.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono-code">{m.tag}</p>
                </button>
              ))}
            </div>
          )}

          {/* Tab 2: Physics & Particle Controls */}
          {activeTab === 'dynamics' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Particle Count</span>
                  <span className="font-mono-code text-white tabular-nums">
                    {config.particleCount.toLocaleString()} pts
                  </span>
                </div>
                <input
                  type="range"
                  min={12000}
                  max={48000}
                  step={4000}
                  value={config.particleCount}
                  onChange={e => onChangeConfig({ particleCount: Number(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Dispersion Force</span>
                  <span className="font-mono-code text-white tabular-nums">
                    {config.dispersionForce.toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={2.5}
                  step={0.1}
                  value={config.dispersionForce}
                  onChange={e => onChangeConfig({ dispersionForce: Number(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Point Size</span>
                  <span className="font-mono-code text-white tabular-nums">
                    {config.particleSize.toFixed(3)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.015}
                  max={0.075}
                  step={0.005}
                  value={config.particleSize}
                  onChange={e => onChangeConfig({ particleSize: Number(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Tab 3: Color Schemes */}
          {activeTab === 'colors' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-2.5">
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    sound.playClick();
                    onChangeConfig({ theme: t.id });
                  }}
                  className={`p-2 rounded-xl text-left border flex items-center gap-2 transition-all ${
                    config.theme === t.id
                      ? 'bg-white/10 border-amber-400/50'
                      : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex -space-x-1 shrink-0">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/40"
                      style={{ backgroundColor: t.primary }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/40"
                      style={{ backgroundColor: t.accent }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-slate-200 truncate">{t.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
