import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  Shield,
  ShieldCheck,
  Cpu,
  Smartphone,
  Eye,
  Bot,
  Lock,
  LineChart,
  Award,
  Terminal,
  Layers,
  Code2,
  ExternalLink,
  Server,
  Cloud,
  Trophy,
  CheckCircle2,
  X,
  Sparkles,
  Building2,
  Calendar,
  UserCheck,
  FileText
} from 'lucide-react';
import { ProjectItem, ModelType } from '../types/portfolio';
import { sound } from '../utils/audioSynth';

interface ScrollProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  onActivateModel: (model: ModelType) => void;
  activeModel: ModelType;
}

export const TARUN_PROJECTS: ProjectItem[] = [
  {
    id: 'muleshield',
    title: 'MuleShield',
    subtitle: 'AI-Powered Security & Fraud Detection Platform',
    client: 'Cybersecurity Innovation',
    year: '2026',
    category: 'Application Security & AI',
    modelTarget: 'cyber-skull',
    accentColor: '#38bdf8',
    awardBadge: '1st Prize Winner',
    awardBanner: {
      title: 'Winner – Chakravyuh CyberShield Hackathon',
      details: 'Organized by VISH in collaboration with NEP and IIEC · Hosted at VIT-AP University (27–31 October) · Individual Participation'
    },
    description:
      'A security-focused platform engineered to identify suspicious mule activities, detect intricate fraud patterns, and provide actionable threat mitigation to protect digital assets.',
    metrics: [
      '🏆 1st Prize Winner – Chakravyuh CyberShield Hackathon',
      'Intelligent Threat Pattern Identification',
      'Security-Focused Backend Architecture',
      'High-Throughput REST API Processing',
      'PostgreSQL Relational Storage'
    ],
    deliverables: [
      'Threat Heuristic Engine',
      'Fraud Analysis Pipeline',
      'Scalable Node.js Backend',
      'Interactive Incident Dashboard'
    ],
    role: 'Lead Cybersecurity & Backend Architect',
    technologies: ['JavaScript', 'Node.js', 'PostgreSQL', 'REST APIs', 'AI Threat Modeling'],
    focusAreas: [
      'Intelligent threat identification',
      'Security-focused backend architecture',
      'API integration & data processing',
      'Scalable application architecture'
    ]
  },
  {
    id: 'sentinel',
    title: 'Sentinel — AI SOC Analyst',
    subtitle: 'Autonomous Security Operations Center',
    client: 'Security Operations & Threat Defense',
    year: '2026',
    category: 'SecOps & Threat Detection',
    modelTarget: 'particle-self',
    accentColor: '#fbbf24',
    description:
      'An intelligent SOC platform designed to detect suspicious activities, identify brute-force attacks, ingest real-time security events, and provide unified visual incident visibility.',
    metrics: [
      'Automated Security Event Ingestion',
      'Real-time Brute-Force Attack Detection',
      'Centralized Incident Visibility Dashboard',
      'AI-Assisted Security Analysis Pipeline'
    ],
    deliverables: [
      'Event Log Parsing Engine',
      'Dynamic Threat Alert Generation',
      'FastAPI Microservice Backend',
      'Vite & React Security HUD'
    ],
    role: 'Cybersecurity Developer',
    technologies: ['Python', 'FastAPI', 'SQLite', 'React', 'Vite', 'OWASP Standards'],
    focusAreas: [
      'Security monitoring & alert generation',
      'Brute-force detection algorithms',
      'Centralized incident management',
      'AI-assisted triage integration'
    ]
  },
  {
    id: 'vittrace',
    title: 'VITTrace',
    subtitle: 'Smart Lost & Found Management System',
    client: 'VIT-AP University',
    year: '2025',
    category: 'Mobile & Cloud Infrastructure',
    modelTarget: 'neural-geode',
    accentColor: '#4ade80',
    description:
      'A native Android application built with Jetpack Compose designed to streamline lost-and-found management across university campuses with cloud verification and live synchronization.',
    metrics: [
      'Real-time Firebase Cloud Sync',
      'Item Discovery & Secure Claim Workflow',
      'Native Android Jetpack Compose UI',
      'Campus-wide Student Accessibility'
    ],
    deliverables: [
      'Android Native App Architecture',
      'Firebase Firestore Data Pipeline',
      'Firebase Storage Image Verification',
      'Search & Geospatial Location Tagging'
    ],
    role: 'Android & Cloud Engineer',
    technologies: ['Kotlin', 'Android Studio', 'Jetpack Compose', 'Firebase Firestore', 'Firebase Storage'],
    focusAreas: [
      'Report lost & found items',
      'Item discovery and secure tracking',
      'Firebase authentication & storage'
    ]
  },
  {
    id: 'retinai',
    title: 'RetinAI',
    subtitle: 'AI-Based Diabetic Retinopathy Screening',
    client: 'Smart India Hackathon 2026',
    year: '2026',
    category: 'Medical AI & Computer Vision',
    modelTarget: 'kinetic-core',
    accentColor: '#f59e0b',
    description:
      'An AI-powered retinal imaging platform developed for automated diabetic retinopathy screening, featuring twin clinician/patient portals and a high-accuracy computer vision pipeline.',
    metrics: [
      'Automated Retinal Image Analysis',
      'Clinical Doctor & Patient Portals',
      'High-Precision Medical Vision Pipeline',
      'National SIH 2026 Project'
    ],
    deliverables: [
      'Computer Vision Inference Pipeline',
      'Streamlit Clinical Diagnostics Dashboard',
      'Patient Screening History Tracker',
      'Medical Image Normalization'
    ],
    role: 'AI & Computer Vision Developer',
    technologies: ['Python', 'Streamlit', 'Machine Learning', 'Computer Vision', 'Deep Learning'],
    focusAreas: [
      'Retinal image analysis workflow',
      'Doctor & Patient Portals',
      'Screening dashboard & image processing'
    ]
  },
  {
    id: 'nexus-ai',
    title: 'Nexus AI',
    subtitle: 'Personal AI Assistant & Intelligent Automation',
    client: 'Agentic AI Systems',
    year: '2025',
    category: 'Agentic AI & Productivity',
    modelTarget: 'particle-self',
    accentColor: '#c8b6ff',
    description:
      'A JARVIS-inspired personal intelligence hub integrating conversational voice interaction, long-term memory, wake-word detection, PDF intelligence, coding assistance, and cybersecurity tooling.',
    metrics: [
      'Voice STT / TTS Pipeline',
      'Long-Term Memory & Context Graph',
      'Multi-Tool Cybersecurity Automation',
      'Local & Cloud LLM API Orchestration'
    ],
    deliverables: [
      'Voice Assistant Runtime',
      'Document Intelligence & PDF Search',
      'Cybersecurity Tool Execution Bridge',
      'React Conversational Interface'
    ],
    role: 'AI System Engineer',
    technologies: ['Python', 'React', 'AI/LLM APIs', 'JavaScript', 'Speech Recognition'],
    focusAreas: [
      'Voice interaction & Wake-word detection',
      'Long-term memory & PDF intelligence',
      'Cybersecurity automation & coding assistant'
    ]
  },
  {
    id: 'smart-parcel-locker',
    title: 'Smart Parcel Locker',
    subtitle: 'IoT Intelligent Parcel Management System',
    client: 'Embedded Systems & Hardware',
    year: '2025',
    category: 'IoT & Embedded Security',
    modelTarget: 'cyber-skull',
    accentColor: '#38bdf8',
    description:
      'A hardware-secured parcel delivery solution enabling safe package drop-offs without requiring the homeowner to be present, featuring QR verification, OTP access, and ESP32 connectivity.',
    metrics: [
      'Dual QR & OTP Cryptographic Authentication',
      'Automated Solenoid Locker Actuation',
      'ESP32 Fallback Hotspot Architecture',
      'Instant Owner Push Notification'
    ],
    deliverables: [
      'ESP32 Embedded C/C++ Firmware',
      'Keypad & Hardware Interfacing',
      'Notification Dispatch Flow',
      'Standalone Network Hotspot Routine'
    ],
    role: 'IoT & Hardware Security Engineer',
    technologies: ['ESP32', 'IoT', 'Embedded Systems', 'QR Authentication', 'OTP Security', 'Hardware'],
    focusAreas: [
      'QR & OTP based authentication',
      'Automated locker access control',
      'ESP32 hotspot fallback connectivity'
    ]
  },
  {
    id: 'exness-autotrader',
    title: 'Exness Autotrader',
    subtitle: 'Automated Trading & Market Monitoring',
    client: 'Quantitative FinTech',
    year: '2024',
    category: 'Algorithmic Systems & APIs',
    modelTarget: 'neural-geode',
    accentColor: '#fbbf24',
    description:
      'A Python-based trading automation platform interfacing directly with MetaTrader 5 for real-time market monitoring, algorithmic strategy execution, and mobile companion tracking.',
    metrics: [
      'MetaTrader 5 API Bridge',
      'Automated Execution Engine',
      'Microsecond Latency Market Feeds',
      'Android Companion App with Retrofit'
    ],
    deliverables: [
      'MT5 Trading Daemon',
      'FastAPI & Flask REST Service',
      'Android Monitoring Client (Kotlin)',
      'Risk Management Safeguards'
    ],
    role: 'Algorithm & Backend Engineer',
    technologies: ['Python', 'MetaTrader 5', 'FastAPI', 'Flask', 'Kotlin', 'Retrofit'],
    focusAreas: [
      'Trading API integration & algorithmic execution',
      'Real-time market telemetry monitoring',
      'Android mobile client integration'
    ]
  }
];

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  badge?: string;
  institution?: string;
  participation?: string;
  dates?: string;
  organizer?: string;
  iconName: 'google' | 'cisco' | 'oracle' | 'ceh' | 'comptia' | 'cyber' | 'aws' | 'trophy' | 'blockchain';
  accentColor: string;
  skills: string[];
  summary: string;
  badgeImage?: string;
  certificatePdf?: string;
  certificateImage?: string;
  issuedDate?: string;
  validity?: string;
  certificateId?: string;
  courseHours?: string;
  verificationUrl?: string;
}

export const TARUN_CREDENTIALS: CredentialItem[] = [
  {
    id: 'chakravyuh-hackathon',
    title: 'First Prize Winner – Chakravyuh CyberShield Hackathon',
    issuer: 'VISH in collaboration with NEP and IIEC',
    category: 'Hackathon Championship',
    badge: '🏆 1st Prize Winner',
    certificateImage: `${import.meta.env.BASE_URL}assets/aistudio/APCRDA_Certificate_Particpants_bcd2c4b5.png`,
    institution: 'VIT-AP University',
    participation: 'Individual',
    dates: '27–31 October',
    organizer: 'Organized by VISH in collaboration with NEP and IIEC',
    iconName: 'trophy',
    accentColor: '#fbbf24',
    summary: 'Awarded First Prize in competitive cybersecurity and threat defense hackathon hosted at VIT-AP University. Recognized for innovative autonomous fraud defense and application security.',
    skills: ['Cybersecurity Defense', 'Threat Pattern Analysis', 'System Architecture', 'Rapid Prototyping']
  },
  {
    id: 'hedera-certified-foundation',
    title: 'Hedera Certified Foundation (HCF)',
    issuer: 'IDS · Bharat Blockchain Network · Hyperledger · VIT-AP',
    category: 'Blockchain & Distributed Ledger Technology',
    badge: 'Certified Foundation',
    certificateImage: `${import.meta.env.BASE_URL}assets/aistudio/c6775ae3-224e-4306-b2b3-0dd1249951d4_c1795d95.jpg`,
    institution: 'VIT-AP University',
    organizer: 'Intuitive Data Solutions (IDS) & Bharat Blockchain Network',
    iconName: 'blockchain',
    accentColor: '#6366f1',
    summary: 'Completed the Hedera Certified Foundation (HCF) program, demonstrating strong understanding of blockchain technologies, decentralized applications (DApps), Hedera network services, and enterprise distributed ledger solutions.',
    skills: ['Hedera Hashgraph', 'Blockchain Architecture', 'DApps', 'Distributed Ledger', 'Web3 Protocols']
  },
  {
    id: 'hedera-certified-developer',
    title: 'Hedera Certified Developer Associate (HCDA)',
    issuer: 'IDS · Bharat Blockchain Network · Hyperledger · VIT-AP',
    category: 'Web3 & Decentralized Application Engineering',
    badge: 'Developer Associate',
    certificateImage: `${import.meta.env.BASE_URL}assets/aistudio/b0c58ec3-5bf4-48a0-aa59-c7eaf4ce3af8_d19cb16e.jpg`,
    institution: 'VIT-AP University',
    organizer: 'Intuitive Data Solutions (IDS) & Bharat Blockchain Network',
    iconName: 'blockchain',
    accentColor: '#8b5cf6',
    summary: 'Completed the Hedera Certified Developer Associate (HCDA) program, demonstrating hands-on technical proficiency in building decentralized applications, smart contract execution, Hedera services integration, and Web3 solutions.',
    skills: ['Smart Contracts', 'Hedera Token Service', 'DApp Engineering', 'Web3 Development', 'Consensus Algorithms']
  },
  {
    id: 'cisco-jr-analyst',
    title: 'Cisco – Junior Cybersecurity Analyst Career Path',
    issuer: 'Cisco Networking Academy',
    category: 'Security Operations & Threat Defense',
    badge: 'Verified Career Path',
    badgeImage: `${import.meta.env.BASE_URL}assets/aistudio/junior-cybersecurity-analyst-career-path.1_26fad756.png`,
    certificatePdf: `${import.meta.env.BASE_URL}assets/aistudio/JuniorCybersecurityAnalystUpdate20261104-20-hflm2l_881a1eb2.pdf`,
    issuedDate: 'September 10, 2026',
    iconName: 'cisco',
    accentColor: '#0284c7',
    summary: 'Comprehensive Cisco career path credential certifying Junior SOC analyst capabilities, threat intelligence gathering, endpoint vulnerability management, and incident response execution.',
    skills: ['SOC Analysis', 'Threat Intelligence', 'Network Defense', 'Incident Mitigation']
  },
  {
    id: 'cisco-intro-cyber',
    title: 'Cisco – Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    category: 'Network Security & Threat Defense',
    badge: 'Verified Credential',
    badgeImage: `${import.meta.env.BASE_URL}assets/aistudio/introduction-to-cybersecurity_b71d80e5.png`,
    certificatePdf: `${import.meta.env.BASE_URL}assets/aistudio/I2CSUpdate20261104-20-zizd3o_b80fd22d.pdf`,
    issuedDate: 'January 21, 2026',
    iconName: 'cisco',
    accentColor: '#38bdf8',
    summary: 'Fundamental Cisco certification validating network security principles, threat mitigation, cryptographic basics, and system vulnerability assessment.',
    skills: ['Network Security', 'Threat Vectors', 'Protocol Analysis', 'Perimeter Defense']
  },
  {
    id: 'cisco-ethical-hacker',
    title: 'Cisco – Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    category: 'Offensive Security & Penetration Testing',
    badge: 'Verified Credential',
    badgeImage: `${import.meta.env.BASE_URL}assets/aistudio/ethical-hacker_a8b2a419.png`,
    certificatePdf: `${import.meta.env.BASE_URL}assets/aistudio/EthicalHackerUpdate20261104-20-m59112_590dd3fa.pdf`,
    issuedDate: 'September 10, 2026',
    iconName: 'cisco',
    accentColor: '#06b6d4',
    summary: 'Official Cisco certification covering ethical hacking methodologies, reconnaissance techniques, vulnerability scanning, system exploitation safeguards, and defensive remediation.',
    skills: ['Ethical Hacking', 'Penetration Testing', 'Vulnerability Assessment', 'Exploit Analysis']
  },
  {
    id: 'amazon-aws-cert',
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'AWS Academy (Amazon Web Services)',
    category: 'Cloud Infrastructure & Security Architecture',
    badge: 'Trained & Verified',
    badgeImage: `${import.meta.env.BASE_URL}assets/aistudio/aws-academy-graduate-cloud-foundations-training-bad_1bd61ef6.png`,
    certificatePdf: `${import.meta.env.BASE_URL}assets/aistudio/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20261104-20-xc4osa_25aadfc1.pdf`,
    issuedDate: 'September 22, 2026',
    courseHours: '20 Hours',
    verificationUrl: 'https://www.credly.com/go/6sPZmPY5',
    iconName: 'aws',
    accentColor: '#f59e0b',
    summary: 'Official AWS Academy credential certifying cloud computing fundamentals, AWS security architecture, Amazon S3 storage, CloudFront CDN distribution, and global cloud infrastructure.',
    skills: ['Amazon S3', 'AWS CloudFront CDN', 'IAM & Cloud Security', 'Cloud Architecture']
  },
  {
    id: 'aws-certified-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud Architecture & Global Infrastructure',
    badge: 'AWS Certified',
    badgeImage: `${import.meta.env.BASE_URL}assets/aistudio/aws-certified-cloud-practitioner_9a183b4b.png`,
    certificatePdf: `${import.meta.env.BASE_URL}assets/aistudio/AWS_Certified_Cloud_Practitioner_certificate_b3853d4e.pdf`,
    issuedDate: 'November 6, 2026',
    validity: 'November 6, 2029',
    certificateId: 'b990fb37d94948d0b287dc4e8229fe7b',
    verificationUrl: 'https://aws.amazon.com/verification',
    iconName: 'aws',
    accentColor: '#f59e0b',
    summary: 'Industry-recognized certification validating comprehensive knowledge of the AWS Cloud platform, core infrastructure services, security governance, architecture principles, and cloud pricing models.',
    skills: ['AWS Core Services', 'Cloud Architecture', 'IAM & Security Governance', 'Well-Architected Framework', 'Cloud Billing & Economics']
  },
  {
    id: 'google-techspirit',
    title: 'Google TechSpirit',
    issuer: 'Google',
    category: 'Technology & Problem Solving',
    iconName: 'google',
    accentColor: '#fbbf24',
    summary: 'Certified recognition by Google TechSpirit evaluating engineering problem-solving, modern software architectures, and technology innovation.',
    skills: ['Software Design', 'Algorithmic Thinking', 'Modern Web Technologies']
  },
  {
    id: 'oracle-agentic-ai',
    title: 'Oracle Certified Foundations Associate – Agentic AI',
    issuer: 'Oracle University',
    category: 'Artificial Intelligence & Agentic Systems',
    badge: 'Oracle Certified',
    badgeImage: `${import.meta.env.BASE_URL}assets/aistudio/AAI26OFA_b79a4c46.jpg`,
    certificatePdf: `${import.meta.env.BASE_URL}assets/aistudio/eCertificate_38797055.pdf`,
    issuedDate: 'August 04, 2026',
    validity: 'August 04, 2028',
    certificateId: '330215703AAI26OFA',
    iconName: 'oracle',
    accentColor: '#f97316',
    summary: 'Official Oracle Certified Foundations Associate accreditation recognizing proficiency in Agentic AI architectures, autonomous agent workflows, LLM orchestration, and intelligent enterprise systems.',
    skills: ['Agentic AI', 'Autonomous Agents', 'LLM Architectures', 'Oracle AI Services']
  },
  {
    id: 'ceh-v13-iso',
    title: 'CEHv13 ISO',
    issuer: 'EC-Council / ISO',
    category: 'Ethical Hacking & Penetration Testing',
    iconName: 'ceh',
    accentColor: '#4ade80',
    summary: 'Advanced ethical hacking curriculum aligned with ISO standards, covering offensive security tactics, vulnerability assessments, and penetration testing methods.',
    skills: ['Ethical Hacking', 'Penetration Testing', 'Vulnerability Assessment', 'ISO Security Standards']
  },
  {
    id: 'comptia-security-plus',
    title: 'CompTIA Security+',
    issuer: 'CompTIA',
    category: 'Global Core Cybersecurity',
    iconName: 'comptia',
    accentColor: '#f43f5e',
    summary: 'Globally recognized security benchmark validating foundational enterprise defense, risk management, incident response, and identity access architecture.',
    skills: ['Security Operations', 'Threat Detection', 'Access Control', 'Risk Governance']
  },
  {
    id: 'cybersecurity-cert',
    title: 'Cybersecurity Certificate',
    issuer: 'Cybersecurity Program',
    category: 'Information Security & Defensive Controls',
    iconName: 'cyber',
    accentColor: '#a855f7',
    summary: 'Professional cybersecurity certification validating practical skills in system hardening, vulnerability remediation, defensive controls, and OWASP standards.',
    skills: ['System Hardening', 'Vulnerability Remediation', 'Defense-in-Depth', 'OWASP Compliance']
  }
];

export const ScrollProjects: React.FC<ScrollProjectsProps> = ({
  onSelectProject,
  onActivateModel,
  activeModel
}) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const savedScrollPosRef = useRef<number>(0);
  const activeCredentialIdRef = useRef<string | null>(null);

  const handleOpenCredential = (credential: CredentialItem) => {
    sound.playClick();
    savedScrollPosRef.current = window.scrollY;
    activeCredentialIdRef.current = credential.id;
    setSelectedCredential(credential);

    // Browser back navigation support without full page reload
    try {
      window.history.pushState(
        { credentialId: credential.id },
        '',
        `#credential-${credential.id}`
      );
    } catch {
      // Ignore if pushState fails in restricted sandbox
    }
  };

  const handleCloseCredential = () => {
    sound.playClick();
    setSelectedCredential(null);

    // Clean up hash if set by pushState
    if (window.location.hash.startsWith('#credential')) {
      try {
        window.history.back();
      } catch {
        // Fallback
      }
    }
  };

  // Browser Back/Forward navigation support (popstate)
  useEffect(() => {
    const handlePopState = () => {
      if (selectedCredential) {
        setSelectedCredential(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [selectedCredential]);

  // Keyboard Escape key support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCredential) {
        handleCloseCredential();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCredential]);

  // Preserve and restore exact scroll position to the selected credential card
  useEffect(() => {
    if (!selectedCredential && activeCredentialIdRef.current) {
      const targetId = activeCredentialIdRef.current;
      requestAnimationFrame(() => {
        const cardEl = document.getElementById(`credential-card-${targetId}`);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else if (savedScrollPosRef.current) {
          window.scrollTo({ top: savedScrollPosRef.current, behavior: 'instant' });
        }
      });
    }
  }, [selectedCredential]);

  const filteredProjects = TARUN_PROJECTS.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'security') return p.category.includes('Security') || p.category.includes('SecOps');
    if (filter === 'ai') return p.category.includes('AI') || p.category.includes('Vision');
    if (filter === 'mobile-iot') return p.category.includes('Mobile') || p.category.includes('IoT') || p.category.includes('Algorithmic');
    return true;
  });

  return (
    <section id="showcase" className="relative z-20 w-full max-w-6xl mx-auto px-4 md:px-8 py-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-400 font-mono-code mb-2">
            <span>01</span>
            <span>/</span>
            <span>ENGINEERING PORTFOLIO</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight">
            Featured Systems & Applications.
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Real-world systems spanning Cybersecurity, AI agents, mobile applications, and cloud architecture. Click any project to inspect technical details and switch the 3D viewport.
          </p>
        </div>

        {/* Filter controls conforming to zero-pill rules (functional segmented buttons) */}
        <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-xl">
          <button
            onClick={() => {
              sound.playClick();
              setFilter('all');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              filter === 'all' ? 'bg-amber-400 text-black shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({TARUN_PROJECTS.length})
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setFilter('security');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              filter === 'security' ? 'bg-amber-400 text-black shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Cybersecurity
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setFilter('ai');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              filter === 'ai' ? 'bg-amber-400 text-black shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            AI & Agents
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setFilter('mobile-iot');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              filter === 'mobile-iot' ? 'bg-amber-400 text-black shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Mobile & IoT
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map(project => {
          const isActive = activeModel === project.modelTarget;
          return (
            <div
              key={project.id}
              onClick={() => {
                sound.playClick();
                onActivateModel(project.modelTarget);
              }}
              className={`group relative p-6 md:p-8 rounded-2xl border transition-all cursor-pointer backdrop-blur-xl ${
                isActive
                  ? 'bg-zinc-900/90 border-amber-400/60 shadow-[0_0_30px_rgba(251,191,36,0.12)]'
                  : 'bg-zinc-950/70 border-white/10 hover:border-white/25 hover:bg-zinc-900/60'
              }`}
            >
              {/* Top metadata */}
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono-code mb-4">
                <span>{project.client}</span>
                <span>{project.year}</span>
              </div>

              {/* Title & subtitle */}
              <div className="flex flex-wrap items-center gap-2.5 mb-1">
                <h3 className="font-display text-2xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors">
                  {project.title}
                </h3>
                {project.awardBadge && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/40 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.18)] text-xs font-semibold font-mono-code tracking-tight">
                    <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{project.awardBadge}</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-400 font-medium mb-4">{project.subtitle}</p>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed mb-4">{project.description}</p>

              {/* Award banner below project description */}
              {project.awardBanner && (
                <div className="mb-5 p-3 rounded-xl bg-gradient-to-r from-amber-400/10 via-amber-400/5 to-transparent border border-amber-400/30 shadow-[0_0_20px_rgba(251,191,36,0.1)]">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300 tracking-tight">
                    <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{project.awardBanner.title}</span>
                  </div>
                  {project.awardBanner.details && (
                    <p className="mt-1 text-[11px] text-slate-300 font-mono-code leading-relaxed">
                      {project.awardBanner.details}
                    </p>
                  )}
                </div>
              )}

              {/* Tech Stack list (clean unboxed text with separators) */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-amber-300/90 font-mono-code mb-5">
                {project.technologies.map((tech, idx) => (
                  <React.Fragment key={idx}>
                    <span>{tech}</span>
                    {idx < project.technologies.length - 1 && <span className="text-white/20">·</span>}
                  </React.Fragment>
                ))}
              </div>

              {/* Key metrics list */}
              <div className="space-y-1.5 py-4 border-y border-white/10 mb-6 text-xs text-slate-300 font-mono-code">
                {project.metrics.slice(0, 3).map((metric, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    sound.playClick();
                    onActivateModel(project.modelTarget);
                  }}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                    isActive
                      ? 'bg-amber-400 text-black border-amber-400'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:text-white'
                  }`}
                >
                  {isActive ? '● Active in 3D Viewport' : 'Switch 3D Viewport'}
                </button>

                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    sound.playClick();
                    onSelectProject(project);
                  }}
                  className="flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-amber-300 transition-colors"
                >
                  <span>Full Architecture</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Technical Skills Section */}
      <div id="skills" className="mt-28 pt-16 border-t border-white/10">
        <div className="flex items-center gap-2 text-xs text-amber-400 font-mono-code mb-2">
          <span>02</span>
          <span>/</span>
          <span>TECHNICAL ARSENAL</span>
        </div>
        <h2 className="font-display text-3xl font-bold text-white tracking-tight mb-8">
          Core Competencies & Technologies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Col 1: Cybersecurity */}
          <div className="p-6 rounded-2xl bg-zinc-950/80 border border-white/10 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono-code mb-3">
              <Shield className="w-4 h-4" />
              <span>CYBERSECURITY & DEFENSE</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Network Security & Protocol Analysis</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Vulnerability Assessment & Pen-testing</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Threat Detection & Security Monitoring</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Linux Hardening & Ethical Hacking</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>OWASP Top 10 & AppSec Best Practices</span>
              </li>
            </ul>
          </div>

          {/* Col 2: AI & Software Engineering */}
          <div className="p-6 rounded-2xl bg-zinc-950/80 border border-white/10 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs text-amber-400 font-mono-code mb-3">
              <Bot className="w-4 h-4" />
              <span>AI & SOFTWARE DEVELOPMENT</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>AI Agents & Intelligent Automation</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Python, Java, Kotlin, JavaScript, SQL</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>FastAPI, Node.js, Express, REST APIs</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>React.js, Vite, Tailwind CSS</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Android Development (Jetpack Compose)</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Cloud & Tools */}
          <div className="p-6 rounded-2xl bg-zinc-950/80 border border-white/10 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono-code mb-3">
              <Cloud className="w-4 h-4" />
              <span>CLOUD, DEVOPS & TOOLS</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Amazon Web Services (S3, CloudFront, IAM)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Firebase (Firestore, Storage, Auth)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Kali Linux, Ubuntu, VirtualBox</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Postman, Cisco Packet Tracer, Git</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Docker Fundamentals & MetaTrader 5</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Certifications & Professional Accreditations */}
      <div id="certifications" className="mt-28 pt-16 border-t border-white/10">
        <div className="flex items-center gap-2 text-xs text-amber-400 font-mono-code mb-2">
          <span>03</span>
          <span>/</span>
          <span>VERIFIED CREDENTIALS</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white tracking-tight">
              Certifications & Hackathon Achievements
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-xl leading-relaxed">
              Verified cybersecurity accreditations, AI engineering credentials, and hackathon championship honours. Click any card to inspect credential details.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono-code shrink-0">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{TARUN_CREDENTIALS.length} Verified Credentials</span>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Spotlight Card: Chakravyuh CyberShield Hackathon First Prize */}
          {(() => {
            const hackathon = TARUN_CREDENTIALS.find(c => c.id === 'chakravyuh-hackathon')!;
            return (
              <div
                key={hackathon.id}
                id={`credential-card-${hackathon.id}`}
                onClick={() => handleOpenCredential(hackathon)}
                className="group col-span-1 md:col-span-2 lg:col-span-3 p-6 md:p-7 rounded-2xl bg-gradient-to-r from-amber-400/10 via-zinc-950/90 to-zinc-950/90 border border-amber-400/40 hover:border-amber-400/70 shadow-[0_0_25px_rgba(251,191,36,0.12)] hover:shadow-[0_0_35px_rgba(251,191,36,0.2)] transition-all duration-300 hover:-translate-y-1 cursor-pointer backdrop-blur-xl relative overflow-hidden"
              >
                {/* Subtle gold sheen background */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 font-mono-code text-xs font-bold tracking-tight shadow-[0_0_15px_rgba(251,191,36,0.25)]">
                        <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>1st Prize Winner</span>
                      </span>
                      <span className="text-xs text-amber-400/80 font-mono-code">
                        Hackathon Championship
                      </span>
                      {hackathon.certificateImage && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono-code text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                          Certificate Attached
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl md:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors tracking-tight">
                      {hackathon.title}
                    </h3>

                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      {hackathon.summary}
                    </p>

                    {/* Verified Event Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 pt-2 text-xs font-mono-code">
                      <div className="p-2.5 rounded-lg bg-black/60 border border-white/5">
                        <span className="text-slate-400 block text-[10px]">HOST INSTITUTION</span>
                        <span className="text-white font-medium">{hackathon.institution}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/60 border border-white/5">
                        <span className="text-slate-400 block text-[10px]">PARTICIPATION</span>
                        <span className="text-amber-300 font-medium">{hackathon.participation}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/60 border border-white/5">
                        <span className="text-slate-400 block text-[10px]">EVENT DATES</span>
                        <span className="text-white font-medium">{hackathon.dates}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/60 border border-white/5">
                        <span className="text-slate-400 block text-[10px]">COLLABORATION</span>
                        <span className="text-white font-medium truncate">NEP & IIEC</span>
                      </div>
                    </div>
                  </div>

                  {/* Right side award seal & CTA */}
                  <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/10">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
                      <Trophy className="w-7 h-7 md:w-8 md:h-8" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 group-hover:translate-x-0.5 transition-transform">
                      <span>Inspect Credential</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Individual Certification Cards */}
          {TARUN_CREDENTIALS.filter(c => c.id !== 'chakravyuh-hackathon').map(item => {
            const getIcon = () => {
              switch (item.iconName) {
                case 'google':
                  return <Sparkles className="w-5 h-5 text-amber-400" />;
                case 'cisco':
                  return <Terminal className="w-5 h-5 text-cyan-400" />;
                case 'oracle':
                  return <Bot className="w-5 h-5 text-orange-400" />;
                case 'ceh':
                  return <Lock className="w-5 h-5 text-emerald-400" />;
                case 'comptia':
                  return <ShieldCheck className="w-5 h-5 text-rose-400" />;
                case 'cyber':
                  return <Shield className="w-5 h-5 text-purple-400" />;
                case 'aws':
                  return <Cloud className="w-5 h-5 text-amber-400" />;
                case 'blockchain':
                  return <Layers className="w-5 h-5 text-indigo-400" />;
                default:
                  return <Award className="w-5 h-5 text-amber-400" />;
              }
            };

            return (
              <div
                key={item.id}
                id={`credential-card-${item.id}`}
                onClick={() => handleOpenCredential(item)}
                className="group flex flex-col justify-between p-5 md:p-6 rounded-2xl bg-zinc-950/80 border border-white/10 hover:border-amber-400/40 hover:bg-zinc-900/80 shadow-lg hover:shadow-[0_0_20px_rgba(251,191,36,0.1)] transition-all duration-300 hover:-translate-y-1 cursor-pointer backdrop-blur-xl"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    {item.badgeImage ? (
                      <div className="w-12 h-12 p-1 rounded-xl bg-white/5 border border-white/10 group-hover:border-amber-400/30 transition-colors flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                        <img
                          src={item.badgeImage}
                          alt={item.title}
                          className="w-full h-full object-contain filter drop-shadow"
                          loading="lazy"
                        />
                      </div>
                    ) : item.certificateImage ? (
                      <div className="w-12 h-12 p-0.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-indigo-400/50 transition-colors flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                        <img
                          src={item.certificateImage}
                          alt={item.title}
                          className="w-full h-full object-cover rounded-lg filter drop-shadow"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-amber-400/30 transition-colors">
                        {getIcon()}
                      </div>
                    )}
                    <div className="flex flex-col items-end text-right">
                      <span className="text-[11px] font-mono-code text-slate-400 truncate max-w-[140px]">
                        {item.issuer}
                      </span>
                      {item.issuedDate && (
                        <span className="text-[10px] font-mono-code text-amber-400/80">
                          {item.issuedDate}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-base font-bold text-white group-hover:text-amber-300 transition-colors mb-1.5 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 mb-4 font-mono-code">
                    {item.category}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono-code">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5 text-[11px] text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verified</span>
                    </span>
                    {item.certificatePdf && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-amber-400/90 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
                        PDF
                      </span>
                    )}
                    {item.certificateImage && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-indigo-400/90 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-400/20">
                        Certificate
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-amber-300 group-hover:translate-x-0.5 transition-transform text-xs font-semibold">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Credential Inspection Detail View Modal */}
        {selectedCredential && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseCredential();
              }
            }}
          >
            <div
              className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-zinc-950 border border-amber-400/40 shadow-[0_0_50px_rgba(0,0,0,0.85)] overflow-hidden text-slate-100 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sticky Top-Right Header Bar with prominent Back button */}
              <div className="sticky top-0 z-30 flex items-center justify-between p-4 sm:p-5 border-b border-amber-400/20 bg-zinc-950/95 backdrop-blur-md">
                <div className="flex items-center gap-3 pr-2 min-w-0">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 shrink-0">
                    {selectedCredential.iconName === 'trophy' ? (
                      <Trophy className="w-5 h-5 text-amber-400" />
                    ) : (
                      <Award className="w-5 h-5 text-amber-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-tight truncate">
                      Credential Verification
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-mono-code truncate">
                      {selectedCredential.issuer} · {selectedCredential.category}
                    </p>
                  </div>
                </div>

                {/* Fixed/Sticky Top-Right "← Back to Credentials" Button */}
                <button
                  onClick={handleCloseCredential}
                  aria-label="Back to Credentials"
                  className="group/back shrink-0 inline-flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-amber-400/10 hover:bg-amber-400 border border-amber-400/40 hover:border-amber-400 text-amber-300 hover:text-black font-semibold text-xs sm:text-sm shadow-[0_0_15px_rgba(251,191,36,0.15)] hover:shadow-[0_0_20px_rgba(251,191,36,0.35)] transition-all duration-200 cursor-pointer active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover/back:-translate-x-1" />
                  <span className="font-mono-code font-bold whitespace-nowrap">
                    Back to Credentials
                  </span>
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
                {/* Credential Artwork or Official Badge Display */}
                <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-zinc-900 to-black border border-amber-400/30 shadow-[0_0_30px_rgba(251,191,36,0.1)] relative overflow-hidden text-center">
                  {/* Decorative corner accents */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-amber-400/60" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-amber-400/60" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-amber-400/60" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-amber-400/60" />

                  {/* Central Badge Graphic, Certificate Image or Holographic Seal */}
                  {selectedCredential.certificateImage ? (
                    <div
                      className={`relative w-full max-w-2xl mx-auto mb-4 rounded-xl overflow-hidden bg-black/80 ${
                        selectedCredential.iconName === 'trophy'
                          ? 'border border-amber-400/40 shadow-[0_0_30px_rgba(251,191,36,0.22)]'
                          : 'border border-indigo-400/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]'
                      }`}
                    >
                      <img
                        src={selectedCredential.certificateImage}
                        alt={selectedCredential.title}
                        className="w-full h-auto max-h-[420px] object-contain mx-auto"
                      />
                    </div>
                  ) : selectedCredential.badgeImage ? (
                    <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 p-2.5 rounded-2xl bg-black/70 border border-amber-400/40 flex items-center justify-center shadow-[0_0_25px_rgba(251,191,36,0.25)]">
                      <img
                        src={selectedCredential.badgeImage}
                        alt={selectedCredential.title}
                        className="w-full h-full object-contain filter drop-shadow-lg"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-full bg-gradient-to-tr from-amber-500/20 via-yellow-400/20 to-amber-200/20 border-2 border-amber-400/50 flex items-center justify-center text-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.25)]">
                      {selectedCredential.iconName === 'trophy' ? (
                        <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
                      ) : (
                        <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
                      )}
                    </div>
                  )}

                  <span className="text-[11px] font-mono-code font-bold tracking-widest uppercase text-amber-400 block mb-1">
                    {selectedCredential.badge || 'VERIFIED PROFESSIONAL CREDENTIAL'}
                  </span>

                  <h4 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                    {selectedCredential.title}
                  </h4>

                  <p className="text-xs text-slate-300 font-mono-code mb-2">
                    Awarded To: <span className="text-white font-semibold">Tarun C L</span> · VIT-AP University
                  </p>

                  {/* Issued Date, Validity & ID Pills */}
                  {(selectedCredential.issuedDate || selectedCredential.courseHours || selectedCredential.validity || selectedCredential.certificateId) && (
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-3 text-xs font-mono-code">
                      {selectedCredential.issuedDate && (
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-amber-300">
                          Issued: {selectedCredential.issuedDate}
                        </span>
                      )}
                      {selectedCredential.validity && (
                        <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                          Valid Until: {selectedCredential.validity}
                        </span>
                      )}
                      {selectedCredential.courseHours && (
                        <span className="px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-sky-300">
                          Duration: {selectedCredential.courseHours}
                        </span>
                      )}
                      {selectedCredential.certificateId && (
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                          ID: {selectedCredential.certificateId}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed mb-4">
                    {selectedCredential.summary}
                  </p>

                  {/* Actions: View Certificate PDF/Image & Verify on Credly */}
                  {(selectedCredential.certificatePdf || selectedCredential.certificateImage || selectedCredential.verificationUrl) && (
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      {selectedCredential.certificatePdf && (
                        <a
                          href={selectedCredential.certificatePdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 text-black font-semibold text-xs hover:bg-amber-300 transition-colors shadow-[0_0_20px_rgba(251,191,36,0.25)]"
                        >
                          <FileText className="w-4 h-4" />
                          <span>View Official Certificate (PDF)</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {selectedCredential.certificateImage && (
                        <a
                          href={selectedCredential.certificateImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 text-black font-semibold text-xs hover:bg-amber-300 transition-colors shadow-[0_0_20px_rgba(251,191,36,0.25)]"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>View Full Certificate Image</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {selectedCredential.verificationUrl && (
                        <a
                          href={selectedCredential.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs transition-colors border border-white/10"
                        >
                          <ExternalLink className="w-4 h-4 text-amber-400" />
                          <span>
                            {selectedCredential.verificationUrl.includes('credly.com')
                              ? 'Verify on Credly'
                              : selectedCredential.verificationUrl.includes('aws.amazon.com')
                              ? 'Verify on AWS'
                              : 'Verify Credential'}
                          </span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Additional Event / Institution Details if available */}
                {selectedCredential.institution && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono-code">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-slate-400 block mb-1">HOST INSTITUTION</span>
                      <span className="text-white font-medium">{selectedCredential.institution}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-slate-400 block mb-1">PARTICIPATION & DATES</span>
                      <span className="text-amber-300 font-medium">
                        {selectedCredential.participation} · {selectedCredential.dates}
                      </span>
                    </div>
                  </div>
                )}

                {selectedCredential.organizer && (
                  <div className="p-3 rounded-xl bg-amber-400/5 border border-amber-400/20 text-xs font-mono-code text-slate-300">
                    <span className="text-amber-400 font-semibold block mb-0.5">ORGANIZED BY:</span>
                    <span>{selectedCredential.organizer}</span>
                  </div>
                )}

                {/* Verified Competencies */}
                <div>
                  <h5 className="text-xs text-slate-400 font-mono-code mb-2 uppercase tracking-wider">
                    Core Competencies Validated
                  </h5>
                  <div className="flex flex-wrap gap-2 text-xs font-mono-code">
                    {selectedCredential.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-amber-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Modal Footer */}
              <div className="sticky bottom-0 z-20 p-4 border-t border-white/10 bg-zinc-950/95 backdrop-blur-md flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono-code flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Authenticated Developer Credential</span>
                </span>
                <button
                  onClick={handleCloseCredential}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400/10 hover:bg-amber-400 border border-amber-400/30 hover:border-amber-400 text-amber-300 hover:text-black font-medium transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Credentials</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
