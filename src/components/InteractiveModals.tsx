import { useState, useEffect, type FormEvent } from 'react';
import { X, Check, Copy, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EDITORIAL_EASE } from './MotionPrimitives';
import type { NavSection } from './Header';
import type { TranslationContent } from '../i18n/translations';

interface ProposalModalProps {
  open: boolean;
  t: TranslationContent['modals']['proposal'];
  onClose: () => void;
}

export function ProposalModal({ open, t, onClose }: ProposalModalProps) {
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [volumeIndex, setVolumeIndex] = useState(1);
  const [goalIndex, setGoalIndex] = useState(0);
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setError('');
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (company.trim().length < 2) {
      setError(t.errorCompany);
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.errorEmail);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proposal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="w-full max-w-2xl bg-[#0c0c0c] border border-[#262626] p-7 sm:p-8 relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-[#888888] hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h2
          id="proposal-modal-title"
          className="font-display text-2xl sm:text-[28px] font-semibold text-white tracking-tight"
        >
          {t.titlePrefix}
          <span className="text-[#b0f127]">{t.titleAccent}</span>
        </h2>
        <p className="mt-2 text-[14px] text-[#a8a8a8] leading-relaxed">{t.subtitle}</p>

        {submitted ? (
          <div className="mt-6 border border-[#b0f127]/40 bg-[#101408] p-6">
            <div className="flex items-center gap-2.5 text-[#b0f127] font-display font-semibold text-[16px]">
              <Check className="w-5 h-5" />
              <span>{t.successTitle}</span>
            </div>
            <p className="mt-2.5 text-[14px] text-[#d0d0d0] leading-relaxed">{t.successBody}</p>
            <div className="mt-4 pt-4 border-t border-[#242e12] text-[12.5px] text-[#9e9e9e] flex flex-wrap gap-x-4 gap-y-1">
              <span>{t.segments[segmentIndex]}</span>
              <span aria-hidden="true">·</span>
              <span>{t.volumes[volumeIndex]}</span>
              <span aria-hidden="true">·</span>
              <span>{t.goals[goalIndex]}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setCompany('');
                setEmail('');
              }}
              className="mt-5 border border-[#6e6e6e] hover:border-white text-white text-[13px] font-medium px-5 py-2.5 transition-colors cursor-pointer"
            >
              {t.newRequestBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {/* Segmento */}
            <div>
              <span className="block text-[13px] font-medium text-white mb-2.5">
                {t.segmentLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {t.segments.map((seg, idx) => (
                  <button
                    key={seg}
                    type="button"
                    onClick={() => setSegmentIndex(idx)}
                    className={`px-3.5 py-2 text-[12.5px] border transition-colors cursor-pointer ${
                      segmentIndex === idx
                        ? 'bg-[#b0f127] border-[#b0f127] text-[#060606] font-semibold'
                        : 'bg-[#080808] border-[#262626] text-[#c4c4c4] hover:border-[#555555] hover:text-white'
                    }`}
                  >
                    {seg}
                  </button>
                ))}
              </div>
            </div>

            {/* Volume mensal */}
            <div>
              <span className="block text-[13px] font-medium text-white mb-2.5">
                {t.volumeLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {t.volumes.map((vol, idx) => (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => setVolumeIndex(idx)}
                    className={`px-3.5 py-2 text-[12.5px] border transition-colors tabular-nums cursor-pointer ${
                      volumeIndex === idx
                        ? 'bg-[#b0f127] border-[#b0f127] text-[#060606] font-semibold'
                        : 'bg-[#080808] border-[#262626] text-[#c4c4c4] hover:border-[#555555] hover:text-white'
                    }`}
                  >
                    {vol}
                  </button>
                ))}
              </div>
            </div>

            {/* Objetivo */}
            <div>
              <span className="block text-[13px] font-medium text-white mb-2.5">
                {t.goalLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {t.goals.map((goal, idx) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setGoalIndex(idx)}
                    className={`px-3.5 py-2 text-[12.5px] border transition-colors cursor-pointer ${
                      goalIndex === idx
                        ? 'bg-[#b0f127] border-[#b0f127] text-[#060606] font-semibold'
                        : 'bg-[#080808] border-[#262626] text-[#c4c4c4] hover:border-[#555555] hover:text-white'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            {/* Company + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label htmlFor="prop-company" className="block text-[12.5px] text-[#c8c8c8] mb-1.5">
                  {t.companyLabel}
                </label>
                <input
                  id="prop-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.companyPlaceholder}
                  className="w-full bg-[#060606] border border-[#2e2e2e] focus:border-[#b0f127] focus:outline-none px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666]"
                />
              </div>
              <div>
                <label htmlFor="prop-email" className="block text-[12.5px] text-[#c8c8c8] mb-1.5">
                  {t.emailLabel}
                </label>
                <input
                  id="prop-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="w-full bg-[#060606] border border-[#2e2e2e] focus:border-[#b0f127] focus:outline-none px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666]"
                />
              </div>
            </div>

            {error && <p className="text-[13px] text-red-400">{error}</p>}

            <div className="pt-1">
              <button
                type="submit"
                className="w-full bg-[#b0f127] hover:bg-[#c0fb42] text-[#060606] font-semibold text-[14px] py-3.5 px-6 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.submitBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="mt-2.5 text-[11.5px] text-[#7c7c7c] text-center">{t.footnote}</p>
            </div>
          </form>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type CodeLang = 'node' | 'curl' | 'python';

const CODE_SNIPPETS: Record<CodeLang, string> = {
  node: `const res = await fetch('https://api.pagcoin.io/v1/payouts', {
  method: 'POST',
  headers: {
    Authorization: \`Bearer \${PAGCOIN_KEY}\`,
    'Idempotency-Key': '8f2a-19c0',
  },
  body: JSON.stringify({
    amount_brl: 1248000,
    settle_asset: 'USDT',
    account: 'unidade_leste',
  }),
});`,
  curl: `curl -X POST https://api.pagcoin.io/v1/payouts \\
  -H "Authorization: Bearer $PAGCOIN_KEY" \\
  -H "Idempotency-Key: 8f2a-19c0" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount_brl": 1248000,
    "settle_asset": "USDT",
    "account": "unidade_leste"
  }'`,
  python: `import requests

res = requests.post(
    "https://api.pagcoin.io/v1/payouts",
    headers={
        "Authorization": f"Bearer {PAGCOIN_KEY}",
        "Idempotency-Key": "8f2a-19c0",
    },
    json={
        "amount_brl": 1248000,
        "settle_asset": "USDT",
        "account": "unidade_leste",
    },
)`,
};

interface ApiDocsModalProps {
  open: boolean;
  t: TranslationContent['modals']['apiDocs'];
  onClose: () => void;
  onOpenProposal: () => void;
}

export function ApiDocsModal({ open, t, onClose, onOpenProposal }: ApiDocsModalProps) {
  const [lang, setLang] = useState<CodeLang>('node');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(CODE_SNIPPETS[lang]).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="apidocs-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="w-full max-w-2xl bg-[#0c0c0c] border border-[#262626] p-7 sm:p-8 relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-[#888888] hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h2
          id="apidocs-modal-title"
          className="font-display text-2xl sm:text-[28px] font-semibold text-white tracking-tight"
        >
          {t.titlePrefix}
          <span className="text-[#b0f127]">{t.titleAccent}</span>
        </h2>
        <p className="mt-2 text-[14px] text-[#a8a8a8]">{t.subtitle}</p>

        {/* Code Switcher Bar */}
        <div className="mt-6 border border-[#242424] bg-[#060606]">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1f1f1f]">
            <div className="flex items-center gap-2">
              {(
                [
                  { id: 'node', label: 'Node' },
                  { id: 'curl', label: 'cURL' },
                  { id: 'python', label: 'Python' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLang(tab.id)}
                  className={`relative px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                    lang === tab.id ? 'text-[#060606]' : 'text-[#9e9e9e] hover:text-white'
                  }`}
                >
                  {lang === tab.id && (
                    <motion.span
                      layoutId="api-lang-tab"
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 bg-[#b0f127]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-[12px] text-[#c8c8c8] hover:text-[#b0f127] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#b0f127]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.copiedBtn : t.copyBtn}</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.pre
              key={lang}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
              className="p-4 text-[12.5px] leading-relaxed font-mono text-[#d8d8d8] overflow-x-auto"
            >
              <code>{CODE_SNIPPETS[lang]}</code>
            </motion.pre>
          </AnimatePresence>

          <div className="px-4 py-3 border-t border-[#1f1f1f] bg-[#0a0d06] flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono">
            <span className="text-[#b0f127] font-semibold">{t.responseLabel}</span>
            <span className="text-[#c8c8c8]">
              payoutId: &quot;onc_4054&quot; · rate: 5.6362 · status: &quot;accepted&quot;
            </span>
          </div>
        </div>

        <ul className="mt-5 space-y-2 text-[13px] text-[#c8c8c8]">
          {t.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#b0f127] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenProposal();
            }}
            className="w-full bg-[#b0f127] hover:bg-[#c0fb42] text-[#060606] font-semibold text-[14px] py-3.5 px-5 transition-colors cursor-pointer"
          >
            {t.proposalCta}
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface SectionModalProps {
  section: Exclude<NavSection, 'home'> | null;
  t: TranslationContent['modals']['sections'];
  onClose: () => void;
  onOpenProposal: () => void;
}

export function SectionModal({ section, t, onClose, onOpenProposal }: SectionModalProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setError('');
    setSent(false);
  }, [section]);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.contact.errEmail);
      return;
    }
    if (message.trim().length < 6) {
      setError(t.contact.errMsg);
      return;
    }
    setError('');
    setSent(true);
    setEmail('');
    setMessage('');
  };

  return (
    <AnimatePresence>
      {section && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="w-full max-w-lg bg-[#0c0c0c] border border-[#262626] p-7 relative"
            onClick={(e) => e.stopPropagation()}
          >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-[#888888] hover:text-white transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {section === 'contact' ? (
          <div>
            <h2 className="font-display text-2xl font-semibold text-white tracking-tight">
              {t.contact.title}{' '}
              <span className="text-[#b0f127]">{t.contact.accent}</span>
            </h2>
            <p className="mt-2 text-[14px] text-[#a8a8a8]">{t.contact.body}</p>

            {sent ? (
              <div className="mt-6 border border-[#b0f127]/40 bg-[#101408] p-4 text-[14px] text-[#d4d4d4]">
                {t.contact.sentText}
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label htmlFor="contact-email" className="block text-[13px] text-[#c8c8c8] mb-1.5">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full bg-[#060606] border border-[#2e2e2e] focus:border-[#b0f127] focus:outline-none px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block text-[13px] text-[#c8c8c8] mb-1.5">
                    {t.contact.msgLabel}
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.msgPlaceholder}
                    className="w-full bg-[#060606] border border-[#2e2e2e] focus:border-[#b0f127] focus:outline-none px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666666] resize-none"
                  />
                </div>
                {error && <p className="text-[13px] text-red-400">{error}</p>}
                <button
                  type="submit"
                  className="w-full bg-[#b0f127] hover:bg-[#c0fb42] text-[#060606] font-medium text-[14px] py-3 transition-colors cursor-pointer"
                >
                  {t.contact.submitBtn}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div>
            <h2 className="font-display text-2xl font-semibold text-white tracking-tight">
              {t[section].title} <span className="text-[#b0f127]">{t[section].accent}</span>
            </h2>
            <p className="mt-2.5 text-[14px] text-[#a8a8a8] leading-relaxed">{t[section].body}</p>
            <div className="mt-6 space-y-4">
              {t[section].items.map((item) => (
                <div key={item.heading} className="border border-[#202020] bg-[#080808] p-4">
                  <h3 className="font-display text-[15px] font-medium text-white">
                    {item.heading}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#9c9c9c] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenProposal();
              }}
              className="mt-6 bg-[#b0f127] hover:bg-[#c0fb42] text-[#060606] font-medium text-[14px] px-7 py-3 transition-colors cursor-pointer"
            >
              {t.ctaBtn}
            </button>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
