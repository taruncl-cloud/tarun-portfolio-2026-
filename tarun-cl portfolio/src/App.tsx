import React, { useState, useEffect, useRef } from 'react';
import { ThreeCanvas } from './components/ThreeCanvas';
import { TopNavigation } from './components/TopNavigation';
import { HeroSection } from './components/HeroSection';
import { ScrollProjects } from './components/ScrollProjects';
import { ShaderLabSection } from './components/ShaderLabSection';
import { AwsDeploymentHub } from './components/AwsDeploymentHub';
import { MasterPromptModal } from './components/MasterPromptModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';
import { ParticleConfig, ModelType, ProjectItem } from './types/portfolio';
import { sound } from './utils/audioSynth';
import { Cloud, Sparkles, Mail, ArrowUpRight, X } from 'lucide-react';

const CONTACT_POPUP_SESSION_KEY = 'tarun_portfolio_contact_popup_shown';

const isPhoneDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  return (
    /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Windows Phone/i.test(
      navigator.userAgent
    ) ||
    (navigator.maxTouchPoints > 1 && Math.min(window.screen.width, window.screen.height) < 768)
  );
};

export default function App() {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isPhone] = useState<boolean>(() => isPhoneDevice());

  // Particle configuration
  const [config, setConfig] = useState<ParticleConfig>({
    model: 'particle-self',
    particleCount: 36000,
    particleSize: 0.036,
    dispersionForce: 1.2,
    dispersionRadius: 0.9,
    noiseSpeed: 0.8,
    noiseScale: 0.02,
    theme: 'violet-gold',
    wireframeMode: false,
    autoRotate: true,
    cameraFov: 40
  });

  // Modal states
  const [isAwsModalOpen, setIsAwsModalOpen] = useState<boolean>(false);
  const [isPromptModalOpen, setIsPromptModalOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);

  // One-time-per-session bottom contact reminder popup state
  const [showContactPopup, setShowContactPopup] = useState<boolean>(false);
  const hasShownContactPopupRef = useRef<boolean>(false);
  const isContactModalOpenRef = useRef<boolean>(false);

  // Check if the popup was already shown during this visit/session
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CONTACT_POPUP_SESSION_KEY) === 'true') {
        hasShownContactPopupRef.current = true;
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  // Keep ref in sync and hide popup if ContactModal opens
  useEffect(() => {
    isContactModalOpenRef.current = isContactModalOpen;
    if (isContactModalOpen) {
      setShowContactPopup(false);
    }
  }, [isContactModalOpen]);

  // Track scroll progress for 3D camera choreography & bottom contact reminder trigger
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / totalScroll));
        setScrollProgress(progress);
      }

      // Track active section
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight * 0.7) {
        setActiveSection('hero');
      } else if (scrollY < window.innerHeight * 2.2) {
        setActiveSection('showcase');
      } else {
        setActiveSection('lab');
      }

      // Show contact reminder popup once per session when reaching the bottom
      if (!hasShownContactPopupRef.current && !isContactModalOpenRef.current) {
        const distanceFromBottom =
          document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
        if (window.scrollY > 200 && distanceFromBottom <= 90) {
          hasShownContactPopupRef.current = true;
          try {
            window.sessionStorage.setItem(CONTACT_POPUP_SESSION_KEY, 'true');
          } catch {
            // Ignore storage access errors
          }
          setShowContactPopup(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [pulseTrigger, setPulseTrigger] = useState<number>(0);

  const handleUpdateConfig = (partial: Partial<ParticleConfig>) => {
    setConfig(prev => ({ ...prev, ...partial }));
  };

  const handleSelectModel = (model: ModelType) => {
    handleUpdateConfig({ model });
  };

  const handleTriggerPulse = () => {
    sound.playPulseWave();
    setPulseTrigger(prev => prev + 1);
  };

  const handleDismissContactPopup = () => {
    sound.playClick();
    setShowContactPopup(false);
  };

  const handleOpenContactFromPopup = () => {
    sound.playClick();
    setShowContactPopup(false);
    setIsContactModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#050507] text-slate-100 font-sans selection:bg-amber-400 selection:text-black">
      {/* 3D WebGL Canvas Layer (Fixed background with pointer events) */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <ThreeCanvas
          config={config}
          scrollProgress={scrollProgress}
          pulseTrigger={pulseTrigger}
          onClickPulse={handleTriggerPulse}
        />
      </div>

      {/* Top Navigation */}
      <TopNavigation
        onOpenAwsDeploy={() => setIsAwsModalOpen(true)}
        onOpenPromptModal={() => setIsPromptModalOpen(true)}
        onOpenContactModal={() => setIsContactModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Scrollable Content Container */}
      <main className="relative z-10">
        {/* Hero Section matching the reference layout */}
        <HeroSection
          onSelectModel={handleSelectModel}
          currentModel={config.model}
          onOpenPromptModal={() => setIsPromptModalOpen(true)}
          onOpenAwsDeploy={() => setIsAwsModalOpen(true)}
          config={config}
          onChangeConfig={handleUpdateConfig}
          onTriggerPulse={handleTriggerPulse}
          scrollProgress={scrollProgress}
        />

        {/* Selected 3D Works & Case Studies */}
        <ScrollProjects
          onSelectProject={project => setSelectedCaseStudy(project)}
          onActivateModel={handleSelectModel}
          activeModel={config.model}
        />

        {/* Particle Engine & AWS S3/CloudFront Architecture Breakdown */}
        <ShaderLabSection
          onOpenAwsDeploy={() => setIsAwsModalOpen(true)}
          onOpenPromptModal={() => setIsPromptModalOpen(true)}
          particleCount={config.particleCount}
        />

        {/* Minimal Editorial Footer */}
        <footer className="relative z-20 border-t border-white/10 py-12 px-4 md:px-8 bg-black/80 backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <span className="font-display font-bold text-white text-sm">TARUN C L</span>
              <span className="hidden sm:inline">·</span>
              <span>B.Tech CSE (Cybersecurity) · VIT-AP University</span>
              <span className="hidden sm:inline">·</span>
              <span className="text-amber-400 font-mono-code">"Think. Build. Secure."</span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://github.com/taruncl-cloud"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/tarun-cl-96076031b/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <button
                onClick={() => {
                  sound.playClick();
                  setIsPromptModalOpen(true);
                }}
                className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Prompt Generator</span>
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  setIsAwsModalOpen(true);
                }}
                className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
              >
                <Cloud className="w-3.5 h-3.5 text-cyan-400" />
                <span>AWS S3 + CloudFront</span>
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* One-time Bottom Contact Reminder Popup */}
      <div
        role="dialog"
        aria-label="Contact reminder"
        aria-hidden={!showContactPopup}
        className={`fixed z-40 transition-all duration-300 ease-out ${
          showContactPopup
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        } ${
          isPhone
            ? 'bottom-8 right-8 left-8 max-w-xl ml-auto'
            : 'bottom-6 right-6 w-[calc(100%-2rem)] max-w-sm'
        }`}
      >
        <div className="relative flex items-start gap-3 p-4 rounded-2xl bg-zinc-950/95 border border-amber-400/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
          <button
            type="button"
            tabIndex={showContactPopup ? 0 : -1}
            onClick={handleOpenContactFromPopup}
            className="flex-1 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
          >
            <div className="flex items-start gap-3">
              <div
                className={`shrink-0 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 mt-0.5 ${
                  isPhone ? 'w-12 h-12' : 'w-9 h-9'
                }`}
              >
                <Mail className={isPhone ? 'w-6 h-6' : 'w-4 h-4'} />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`font-semibold text-white leading-snug group-hover:text-amber-200 transition-colors ${
                    isPhone ? 'text-xl' : 'text-sm'
                  }`}
                >
                  Interested in working together? Let's get in touch!
                </p>
                <span
                  className={`mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-amber-400 group-hover:bg-amber-300 text-black font-bold transition-colors whitespace-nowrap shadow-[0_0_20px_rgba(251,191,36,0.2)] ${
                    isPhone ? 'px-5 py-2.5 text-base' : 'px-3.5 py-1.5 text-xs'
                  }`}
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className={isPhone ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
                </span>
              </div>
            </div>
          </button>

          <button
            type="button"
            tabIndex={showContactPopup ? 0 : -1}
            onClick={handleDismissContactPopup}
            aria-label="Close contact reminder"
            title="Close"
            className={`shrink-0 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              isPhone ? 'w-11 h-11' : 'w-8 h-8'
            }`}
          >
            <X className={isPhone ? 'w-6 h-6' : 'w-4 h-4'} />
          </button>
        </div>
      </div>

      {/* Modals */}
      <AwsDeploymentHub
        isOpen={isAwsModalOpen}
        onClose={() => setIsAwsModalOpen(false)}
      />

      <MasterPromptModal
        isOpen={isPromptModalOpen}
        onClose={() => setIsPromptModalOpen(false)}
      />

      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}
