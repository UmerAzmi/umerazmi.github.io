import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Send,
  Linkedin,
  Github,
  Copy,
  Check,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/SectionHeading';
import { Dropdown } from '../ui/Dropdown';
import { Tooltip } from '../ui/Tooltip';
import { cn } from '../../lib/utils';

const TOPIC_OPTIONS = [
  'Project Inquiry',
  'Full-Time / Role Opportunity',
  'Freelance Web Development',
  'Data / Python Automation',
  'General Collaboration',
];

interface ContactProps {
  onCopyEmail: () => void;
  onNotify: (text: string, variant?: 'default' | 'success' | 'error') => void;
}

export function Contact({ onCopyEmail, onNotify }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const nameValid = name.trim().length >= 2;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const msgValid = message.trim().length >= 10;

  function handleCopy() {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('idle');
    setTouched({ name: true, email: true, message: true });

    if (!nameValid || !emailValid || !msgValid) {
      onNotify('Please check the highlighted form fields', 'error');
      return;
    }

    setSubmitting(true);
    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('email', email.trim());
    formData.append('subject', subject.trim() || topic);
    formData.append('message', message.trim());

    try {
      const res = await fetch('https://formspree.io/f/maqdrpbd', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setTopic(TOPIC_OPTIONS[0]);
        setTouched({ name: false, email: false, message: false });
        onNotify('Message sent successfully', 'success');
      } else {
        setStatus('error');
        onNotify('Unable to send message right now', 'error');
      }
    } catch {
      setStatus('error');
      onNotify('Network error while sending message', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="pt-20 pb-20 lg:pt-22 lg:pb-24">
      <div className="mx-auto max-w-[1220px] px-6">
        <SectionHeading
          index="06"
          kicker="Let's talk"
          titlePrefix="Get In"
          titleAccent="Touch"
          subtitle="Have a project, freelance inquiry, or opportunity in mind? Send a message or reach out directly."
          curve="pulse"
          curveLabel="DIRECT LINE"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          {/* Quick Connect Cards */}
          <div className="flex flex-col gap-3.5">
            <SpotlightCard className="p-4.5" delay={0}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-code text-[0.7rem] uppercase tracking-wider text-[var(--text-subtle)]">
                      Email
                    </div>
                    <a
                      href="mailto:umer.azmi0@gmail.com"
                      className="block truncate text-[0.95rem] font-semibold transition-colors hover:text-[var(--accent)]"
                    >
                      umer.azmi0@gmail.com
                    </a>
                  </div>
                </div>
                <Tooltip content={copied ? 'Copied!' : 'Copy email'}>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                  >
                    {copied ? <Check className="h-4 w-4 text-[var(--success)]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </Tooltip>
              </div>
            </SpotlightCard>

            {[
              { label: 'Telegram', value: '@UmerAzmi', href: 'https://t.me/UmerAzmi', icon: Send },
              {
                label: 'LinkedIn',
                value: 'Umer Azmi',
                href: 'https://www.linkedin.com/in/umer-azmi-1181351a1/',
                icon: Linkedin,
              },
              {
                label: 'GitHub',
                value: 'github.com/UmerAzmi',
                href: 'https://github.com/UmerAzmi',
                icon: Github,
              },
            ].map((item, idx) => (
              <SpotlightCard key={item.label} className="p-4.5" delay={(idx + 1) * 0.05}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono-code text-[0.7rem] uppercase tracking-wider text-[var(--text-subtle)]">
                        {item.label}
                      </div>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate text-[0.95rem] font-semibold transition-colors hover:text-[var(--accent)]"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                  <Tooltip content={`Open ${item.label}`}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.label}`}
                      className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Tooltip>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Form */}
          <SpotlightCard className="p-6 sm:p-7" delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4.5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                    placeholder="Your name"
                    autoComplete="name"
                    className={cn(
                      'w-full rounded-xl border bg-[var(--surface-2)] px-3.5 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:bg-[var(--surface)] focus:outline-none sm:text-sm',
                      touched.name && !nameValid
                        ? 'border-[var(--danger)] ring-2 ring-[var(--danger-soft)]'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]'
                    )}
                  />
                  {touched.name && !nameValid && (
                    <span className="text-xs text-[var(--danger)]">Please enter your name.</span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={cn(
                      'w-full rounded-xl border bg-[var(--surface-2)] px-3.5 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:bg-[var(--surface)] focus:outline-none sm:text-sm',
                      touched.email && !emailValid
                        ? 'border-[var(--danger)] ring-2 ring-[var(--danger-soft)]'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]'
                    )}
                  />
                  {touched.email && !emailValid && (
                    <span className="text-xs text-[var(--danger)]">
                      Please enter a valid email address.
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Inquiry Type
                  </span>
                  <Dropdown
                    align="left"
                    triggerLabel={topic}
                    triggerClassName="w-full h-[42px] rounded-xl border-[var(--border-strong)] px-3.5 font-normal"
                    menuClassName="w-full min-w-[220px]"
                  >
                    {(close) => (
                      <div>
                        {TOPIC_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setTopic(opt);
                              if (!subject.trim() || TOPIC_OPTIONS.includes(subject)) {
                                setSubject(opt);
                              }
                              close();
                            }}
                            className={cn(
                              'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                              topic === opt
                                ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                                : 'text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--text)]'
                            )}
                          >
                            <span>{opt}</span>
                            {topic === opt && <Check className="h-3.5 w-3.5 shrink-0" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </Dropdown>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project inquiry, role, collaboration..."
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:ring-2 focus:ring-[var(--accent-soft)] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-msg"
                  className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                  placeholder="Tell me about your project, timeline, or opportunity."
                  className={cn(
                    'min-h-[120px] w-full resize-y rounded-xl border bg-[var(--surface-2)] px-3.5 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:bg-[var(--surface)] focus:outline-none sm:text-sm',
                    touched.message && !msgValid
                      ? 'border-[var(--danger)] ring-2 ring-[var(--danger-soft)]'
                      : 'border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]'
                  )}
                />
                {touched.message && !msgValid && (
                  <span className="text-xs text-[var(--danger)]">
                    Please enter a short message (at least 10 characters).
                  </span>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="font-display inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-fg)] shadow-[0_6px_20px_var(--accent-glow)] transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--success-border)] bg-[var(--success-soft)] px-4 py-3 text-sm text-[var(--success)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                    <div>
                      <strong>Message sent.</strong> Thanks for reaching out, I&apos;ll get back to you soon.
                    </div>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-soft)] px-4 py-3 text-sm text-[var(--danger)]"
                  >
                    <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                    <div>
                      Something went wrong sending your message. Please email{' '}
                      <a href="mailto:umer.azmi0@gmail.com" className="underline">
                        umer.azmi0@gmail.com
                      </a>{' '}
                      directly.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
