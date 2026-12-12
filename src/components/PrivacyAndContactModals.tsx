import React, { useEffect, useState } from 'react';
import { Check, Copy, FileText, Mail, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PrivacyTrustSectionProps {
  onOpenPrivacy: () => void;
  onOpenContact: () => void;
}

export const PrivacyTrustSection: React.FC<PrivacyTrustSectionProps> = ({
  onOpenPrivacy,
  onOpenContact,
}) => {
  return (
    <section
      id="privacy"
      className="relative py-16 lg:py-20 bg-[#080D1B] border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-cyan-400">Privacy &amp; Transparency</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Clear permissions, honest documentation.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              Review our dedicated Privacy Policy page for clear documentation on website behavior,
              Android permission scope, external download links, and support contact details.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <a
              href="#privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacy();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FileText className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <span>Read Privacy Policy</span>
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-200 hover:text-white bg-transparent hover:bg-slate-900/70 border border-slate-800 hover:border-slate-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [locked]);
}

const CONTACT_TOPICS = [
  'Installation Help',
  'Device Compatibility',
  'Bug Report',
  'Privacy & General Inquiry',
] as const;

export const ContactModal: React.FC<ModalProps> = ({ open, onClose }) => {
  useBodyScrollLock(open);

  const [topic, setTopic] = useState<(typeof CONTACT_TOPICS)[number]>('Installation Help');
  const [deviceModel, setDeviceModel] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentNotice, setSentNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const email = SITE_CONFIG.contactEmail;

  const buildMailtoHref = () => {
    const subject = `[AIM FORGE PRO] ${topic}`;
    const bodyLines = [
      `Topic: ${topic}`,
      deviceModel.trim() ? `Device Model: ${deviceModel.trim()}` : null,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);

    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim().length < 5) {
      setError('Please enter a short message (at least 5 characters) before sending.');
      return;
    }

    setError('');
    setSentNotice(true);

    // Trigger native email client safely via anchor click
    const link = document.createElement('a');
    link.href = buildMailtoHref();
    link.click();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleClose = () => {
    setError('');
    setSentNotice(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B1120] border border-slate-700/80 p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="contact-modal-title" className="font-display text-xl font-bold text-white">
              Contact {SITE_CONFIG.brandName}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Send a message or email our support inbox directly
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Contact dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Direct Clickable Email + Copy Action */}
        <div className="mt-5 rounded-xl bg-[#060911] border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-slate-400">Direct Support Email</p>
            <a
              href={`mailto:${email}?subject=${encodeURIComponent('AIM FORGE PRO Support Inquiry')}`}
              className="mt-1 inline-block font-mono text-sm text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
            >
              {email}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>

        {/* Message Composer Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300 mb-1.5">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value as (typeof CONTACT_TOPICS)[number])}
              className="w-full rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400/70 px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
            >
              {CONTACT_TOPICS.map((item) => (
                <option key={item} value={item} className="bg-[#0B1120] text-white">
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-device" className="block text-xs font-medium text-slate-300 mb-1.5">
              Android Device Model <span className="text-slate-500">(optional)</span>
            </label>
            <input
              id="contact-device"
              type="text"
              value={deviceModel}
              onChange={(e) => setDeviceModel(e.target.value)}
              placeholder="e.g., Redmi Note 13, Samsung A55, Poco X6"
              className="w-full rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError('');
              }}
              placeholder="Describe your question, installation issue, or device feedback..."
              className="w-full rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors resize-y"
            />
            {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
          </div>

          {sentNotice && (
            <div className="rounded-xl bg-blue-500/12 border border-blue-400/35 p-3.5 text-xs leading-relaxed text-slate-200">
              Your default email app was opened with your pre-filled message to{' '}
              <span className="font-mono text-cyan-300">{email}</span>. If nothing opened, click the
              email link above or copy the address to send from Gmail directly.
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white bg-transparent hover:bg-slate-800/70 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
