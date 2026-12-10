import React, { useState, useEffect } from 'react';
import { Heart, ArrowUpRight, ArrowDown, MoveRight, Eye, Shield, Terminal, Github, Linkedin } from 'lucide-react';
import { sound } from '../utils/audioSynth';
import { ModelType, ParticleConfig } from '../types/portfolio';
import { ParticleStudioDock } from './ParticleStudioDock';

interface HeroSectionProps {
  onSelectModel: (model: ModelType) => void;
  currentModel: ModelType;
  onOpenPromptModal: () => void;
  onOpenAwsDeploy: () => void;
  config: ParticleConfig;
  onChangeConfig: (newConfig: Partial<ParticleConfig>) => void;
  onTriggerPulse: () => void;
  scrollProgress: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectModel,
  currentModel,
  onOpenPromptModal,
  onOpenAwsDeploy,
  config,
  onChangeConfig,
  onTriggerPulse,
  scrollProgress,
}) => {
  const [likes, setLikes] = useState<number>(248);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  // Default to false so the compact [Show 3D HUD Controls] pill is shown by default
  const [isHudOpen, setIsHudOpen] = useState<boolean>(false);
  // Show mobile scroll-down indicator only when the visitor is at the top of the page
  const [isAtTop, setIsAtTop] = useState<boolean>(true);
  // Detect phone devices (including when rendered in width=1280 desktop mode)
  const [isPhone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Windows Phone/i.test(
        navigator.userAgent
      ) ||
      (navigator.maxTouchPoints > 1 && Math.min(window.screen.width, window.screen.height) < 768)
    );
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToNextSection = () => {
    sound.playClick();
    const nextSection = document.getElementById('showcase');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  const handleLike = () => {
    sound.playPulseWave();
    if (!hasLiked) {
      setLikes(prev => prev + 1);
      setHasLiked(true);
    } else {
      setLikes(prev => prev - 1);
      setHasLiked(false);
    }
  };

  // Fade out HUD when hero section is scrolled out of viewport
  const isScrolledPastHero = scrollProgress > 0.08;

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-between pt-20 pb-8 px-4 md:px-8 select-none"
    >
      {/* Full-hero background click surface to trigger shockwave pulse */}
      <div
        onClick={onTriggerPulse}
        className="absolute inset-0 z-0 pointer-events-auto cursor-pointer"
        title="Click to trigger shockwave pulse"
      />

      {/* Floating interactive top widget dock matching screenshot layout */}
      <div
        className={`relative z-10 w-full flex justify-center mt-2 transition-all duration-300 ${
          isScrolledPastHero
            ? 'opacity-0 -translate-y-4 pointer-events-none'
            : 'opacity-100 translate-y-0 pointer-events-auto'
        }`}
      >
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md text-xs text-slate-300 shadow-2xl">
          <button
            onClick={() => sound.playClick()}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
            title="Overview grid"
          >
            <Shield className="w-4 h-4 text-amber-400" />
          </button>

          <div className="flex items-center gap-2 px-2 text-slate-300 font-mono-code text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-white font-medium">SecOps & AI active</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 border-l border-white/10 pl-2">
            <button
              onClick={() => {
                sound.playHover();
                onSelectModel('particle-self');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                currentModel === 'particle-self' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Axon Flow
            </button>
            <button
              onClick={() => {
                sound.playHover();
                onSelectModel('cyber-skull');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                currentModel === 'cyber-skull' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Prism Lattice
            </button>
            <button
              onClick={() => {
                sound.playHover();
                onSelectModel('neural-geode');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                currentModel === 'neural-geode' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Neural Geode
            </button>
            <button
              onClick={() => {
                sound.playHover();
                onSelectModel('kinetic-core');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                currentModel === 'kinetic-core' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Kinetic Core
            </button>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onOpenAwsDeploy();
            }}
            className="px-3 py-1 rounded-xl bg-amber-400 text-black font-semibold text-xs hover:bg-amber-300 transition-colors"
          >
            AWS S3 Deploy
          </button>
        </div>
      </div>

      {/* Central Viewport Headline — positioned cleanly above HUD controls & bio on all screen sizes */}
      <div
        onClick={onTriggerPulse}
        className="relative z-10 flex-1 min-h-[200px] md:min-h-[260px] flex items-center justify-center py-6 md:py-10 cursor-pointer pointer-events-auto opacity-90"
        title="Click to trigger shockwave pulse"
      >
        <h1
          className={`font-pixel text-white/90 leading-none tracking-tight text-center max-w-full drop-shadow-[0_10px_35px_rgba(255,255,255,0.15)] pointer-events-none ${
            isPhone ? 'text-[clamp(2.8rem,9.2vw,9.5rem)]' : 'text-[clamp(2.1rem,7.5vw,8.5rem)]'
          }`}
        >
          HELLO I'M TARUN
        </h1>
      </div>

      {/* 3D Studio HUD & Cinema Mode Controls - Confined strictly to Hero Section */}
      <div
        className={`relative z-20 w-full my-3 transition-all duration-300 ${
          isScrolledPastHero ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <ParticleStudioDock
          config={config}
          onChangeConfig={onChangeConfig}
          onTriggerPulse={onTriggerPulse}
          isOpen={isHudOpen}
          onToggleOpen={() => setIsHudOpen(!isHudOpen)}
        />
      </div>

      {/* Bottom Row: Editorial About Me & Compact Action Controls */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 pt-3">
        <div className="max-w-2xl pointer-events-auto">
          {/* Tarun C L Identity & Specialization */}
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300 mb-1.5 font-mono-code">
            <span className="text-amber-400 font-bold text-base">Tarun C L</span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-200">VIT-AP University</span>
            <span className="text-slate-500">·</span>
            <span className="text-amber-300">Cybersecurity, AI & Software Developer</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-amber-400/80 mb-2">
            <span>Full-Stack Development</span>
            <span className="text-slate-600">·</span>
            <span>AI Systems</span>
            <span className="text-slate-600">·</span>
            <span>Cloud Security</span>
          </div>

          <p className="text-sm md:text-base text-slate-200 font-normal leading-relaxed">
            Passionate about building intelligent, secure, and scalable digital solutions. Specializing in cybersecurity, AI-powered applications, full-stack software development, mobile apps, and modern web experiences.
          </p>
        </div>

        {/* Bottom-Right Compact Quick Actions & Scroll Guide */}
        <div className="pointer-events-auto flex flex-col items-start lg:items-end gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-zinc-950/85 border border-white/10 shadow-xl">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                hasLiked
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'bg-white/5 text-slate-300 hover:text-white border border-white/10'
              }`}
              title="Appreciate portfolio"
            >
              <Heart className={`w-3.5 h-3.5 ${hasLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
              <span className="font-mono-code tabular-nums">{likes}</span>
            </button>

            <a
              href="https://github.com/taruncl-cloud"
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playHover()}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 border border-white/5 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/tarun-cl-96076031b/"
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playHover()}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 border border-white/5 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-sky-400" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={() => {
                sound.playClick();
                onOpenAwsDeploy();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/50 hover:bg-cyan-900/60 text-xs font-medium text-cyan-200 transition-colors border border-cyan-800/40 cursor-pointer"
              title="Open AWS S3 + CloudFront Deployment Hub"
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-mono-code text-[11px]">S3 Host</span>
              <ArrowUpRight className="w-3 h-3 text-cyan-400" />
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400 font-mono-code">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              Cursor dispersion active
            </span>
            <span>·</span>
            <a
              href="#showcase"
              onClick={() => sound.playHover()}
              className="flex items-center gap-1 text-white hover:text-amber-300 transition-colors group"
            >
              <span>Explore 7 projects</span>
              <MoveRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Animated Scroll-Down Indicator for Mobile Users (visible only at top of page) */}
      <div
        aria-hidden={!isAtTop}
        className={`relative z-20 w-full justify-center mt-6 transition-all duration-300 ease-out ${
          isPhone ? 'flex' : 'flex md:hidden'
        } ${
          isAtTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <button
          type="button"
          tabIndex={isAtTop ? 0 : -1}
          onClick={handleScrollToNextSection}
          aria-label="Scroll down to explore portfolio"
          title="Scroll down"
          className={`group flex items-center justify-center rounded-full bg-zinc-950/85 border border-amber-400/45 text-amber-400 hover:bg-amber-400/15 hover:border-amber-300 hover:text-amber-300 backdrop-blur-md shadow-[0_0_24px_rgba(251,191,36,0.2)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
            isPhone ? 'w-20 h-20' : 'w-12 h-12'
          }`}
        >
          <ArrowDown
            className={`motion-safe:animate-bounce ${
              isPhone ? 'w-9 h-9 stroke-[2.25]' : 'w-6 h-6 stroke-[2.25]'
            }`}
          />
        </button>
      </div>
    </section>
  );
};
