import React, { useEffect, useState } from 'react';
import { X, Send, Check, Mail, Github, Linkedin, ExternalLink, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { sound } from '../utils/audioSynth';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TARGET_EMAIL = 'cltaruncl@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Cybersecurity & Software Engineering');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  const emailSubjectLine = `[Portfolio Inquiry] ${subject}${trimmedName ? ` — ${trimmedName}` : ''}`;
  const emailBodyText = [
    `Name: ${trimmedName || 'Not provided'}`,
    `Email: ${trimmedEmail || 'Not provided'}`,
    `Topic: ${subject}`,
    '',
    'Message:',
    trimmedMessage || ''
  ].join('\n');

  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(emailSubjectLine)}&body=${encodeURIComponent(emailBodyText)}`;
  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TARGET_EMAIL)}&su=${encodeURIComponent(emailSubjectLine)}&body=${encodeURIComponent(emailBodyText)}`;

  const handleCloseAndReset = () => {
    sound.playClick();
    if (isSubmitted) {
      setName('');
      setEmail('');
      setMessage('');
      setIsSubmitted(false);
    }
    setErrorMessage(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedName || !trimmedEmail || !trimmedMessage || isSending) return;

    setIsSending(true);
    setErrorMessage(null);

    try {
      // Use FormSubmit's standard HTML POST endpoint. Unlike fetch/AJAX,
      // a browser form POST does not depend on cross-origin response access.
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = `https://formsubmit.co/${TARGET_EMAIL}`;
      form.target = '_blank';
      form.style.display = 'none';

      const fields: Record<string, string> = {
        name: trimmedName,
        email: trimmedEmail,
        topic: subject,
        message: trimmedMessage,
        _subject: emailSubjectLine,
        _replyto: trimmedEmail,
        _template: 'table',
        _captcha: 'false'
      };

      Object.entries(fields).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      form.remove();

      sound.playPulseWave();
      setIsSubmitted(true);
    } catch {
      setErrorMessage(
        'Could not open the FormSubmit submission. Please use the Gmail or email-app option below.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleCloseAndReset();
        }
      }}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-zinc-950 border border-white/10 shadow-2xl overflow-hidden text-slate-100 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/[0.02]">
          <div>
            <h3 className="font-display text-xl font-bold text-white tracking-tight">
              Connect with Tarun C L
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Cybersecurity Developer · Software Engineer · AI Enthusiast
            </p>
          </div>

          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Close contact dialog"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Direct Channels Strip */}
        <div className="px-6 py-4 bg-zinc-900/50 border-b border-white/5 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-mono-code flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              Direct Email:
            </span>
            <a
              href={`mailto:${TARGET_EMAIL}`}
              className="text-amber-300 hover:text-amber-200 font-mono-code transition-colors"
            >
              {TARGET_EMAIL}
            </a>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-mono-code flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              University & Location:
            </span>
            <span className="text-slate-300">VIT-AP University, India</span>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-white/5">
            <a
              href="https://github.com/taruncl-cloud"
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playHover()}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition-colors font-mono-code"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/tarun-cl-96076031b/"
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playHover()}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition-colors font-mono-code"
            >
              <Linkedin className="w-3.5 h-3.5 text-sky-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://taruncl-cloud.github.io/tarun-portfolio-2026-/#skills"
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playHover()}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 border border-amber-400/20 transition-colors font-mono-code"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Portfolio</span>
            </a>
          </div>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-display text-lg font-bold text-white">Message Submitted</h4>
            <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
              FormSubmit has opened in a new tab to process your message to <span className="text-amber-300 font-mono-code">{TARGET_EMAIL}</span>. If FormSubmit asks you to activate the form, complete that step. Your reply address is <span className="text-white font-mono-code">{trimmedEmail}</span>.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>Also Open in Email App</span>
              </a>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="px-5 py-2 text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 font-mono-code mb-1">Your Name</label>
              <input
                type="text"
                required
                disabled={isSending}
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Dr. Rajesh Kumar / Hiring Manager"
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white placeholder-zinc-600 focus:border-amber-400 outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono-code mb-1">Your Email</label>
              <input
                type="email"
                required
                disabled={isSending}
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="contact@company.com"
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white placeholder-zinc-600 focus:border-amber-400 outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono-code mb-1">Topic / Collaboration</label>
              <select
                disabled={isSending}
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white focus:border-amber-400 outline-none disabled:opacity-60"
              >
                <option value="Cybersecurity & Software Engineering">Cybersecurity & Software Role</option>
                <option value="AI / Agentic Systems Collaboration">AI & Agentic Systems Research</option>
                <option value="Cloud & AWS Architecture">Cloud Architecture & Deployment</option>
                <option value="Hackathon / Project Opportunity">Project / SIH Hackathon Collaboration</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 font-mono-code mb-1">Message</label>
              <textarea
                rows={3}
                required
                disabled={isSending}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Write your note or project requirements..."
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white placeholder-zinc-600 focus:border-amber-400 outline-none resize-none disabled:opacity-60"
              />
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 space-y-2.5">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] leading-relaxed">{errorMessage}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-black font-semibold text-[11px] hover:bg-amber-300 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send via Gmail</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium text-[11px] transition-colors border border-white/10"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                    <span>Open Email App</span>
                  </a>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={gmailComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono-code text-slate-400 hover:text-amber-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Compose in Gmail</span>
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCloseAndReset}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="flex items-center gap-2 px-5 py-2 text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 disabled:opacity-70 rounded-lg transition-colors shadow-[0_0_20px_rgba(251,191,36,0.2)] cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send to Tarun</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
