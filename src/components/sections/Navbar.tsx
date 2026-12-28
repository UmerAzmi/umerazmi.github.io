import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import {
  Copy,
  Mail,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Github,
  Linkedin,
  Send,
  Instagram,
} from 'lucide-react';
import type { ThemeMode } from '../../types/portfolio';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Dropdown } from '../ui/Dropdown';
import { cn } from '../../lib/utils';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: (next: ThemeMode, coords: { x: number; y: number }) => void;
  onCopyEmail: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onCopyEmail,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[1100] h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hover)]"
      />

      <header className="pointer-events-none fixed top-3.5 right-0 left-0 z-[900] px-4 sm:px-6">
        <div
          className={cn(
            'pointer-events-auto mx-auto flex h-[58px] max-w-[1220px] items-center justify-between gap-3 rounded-full border bg-[var(--surface-glass)] pr-2.5 pl-5 backdrop-blur-md transition-all duration-300 md:backdrop-blur-xl md:backdrop-saturate-150',
            scrolled
              ? 'border-[var(--border-strong)] shadow-[var(--shadow-md)]'
              : 'border-[var(--border)] shadow-[var(--shadow-sm)]'
          )}
        >
          <motion.a
            href="#home"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Umer Azmi Home"
            className="font-display inline-flex shrink-0 items-center gap-2.5 text-lg font-extrabold tracking-[0.12em] text-[var(--text)]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]" />
            <span>UA</span>
          </motion.a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)]/60 p-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    'relative rounded-full px-2.5 py-1.5 text-[0.82rem] font-medium whitespace-nowrap transition-colors duration-200 xl:px-3.5',
                    isActive
                      ? 'text-[var(--accent-fg)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[var(--accent)] shadow-[0_4px_14px_var(--accent-glow)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden lg:block">
              <Dropdown triggerLabel="Connect">
                {(close) => (
                  <div>
                    <div className="font-mono-code px-2.5 pt-1.5 pb-1 text-[0.68rem] font-semibold uppercase tracking-widest text-[var(--text-subtle)]">
                      Quick Actions
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onCopyEmail();
                        close();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                    >
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </button>
                    <a
                      href="mailto:umer.azmi0@gmail.com"
                      role="menuitem"
                      onClick={close}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email Directly</span>
                    </a>
                    <div className="my-1.5 h-px bg-[var(--border)]" role="separator" />
                    <a
                      href="https://github.com/UmerAzmi"
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={close}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Github className="h-4 w-4" /> GitHub
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/umer-azmi-1181351a1/"
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={close}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Linkedin className="h-4 w-4" /> LinkedIn
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                    </a>
                    <a
                      href="https://t.me/UmerAzmi"
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={close}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Send className="h-4 w-4" /> Telegram
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </div>
                )}
              </Dropdown>
            </div>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <motion.button
              type="button"
              onClick={() => setDrawerOpen(true)}
              whileTap={{ scale: 0.92 }}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="flex h-9.5 w-9.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)] lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" />
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[980] bg-[var(--scrim)] backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '105%' }}
              animate={{ x: 0 }}
              exit={{ x: '105%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              aria-label="Mobile navigation"
              className="fixed top-3 right-3 bottom-3 z-[990] flex w-[min(320px,calc(100vw-24px))] flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-solid)] p-5 shadow-[var(--shadow-lg)]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <a
                    href="#home"
                    onClick={() => setDrawerOpen(false)}
                    className="font-display inline-flex items-center gap-2.5 text-lg font-extrabold text-[var(--text)]"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                    <span>Umer Azmi</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1.5" aria-label="Mobile links">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setDrawerOpen(false)}
                        className={cn(
                          'font-display flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-semibold transition-colors',
                          isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]'
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="h-4 w-4 opacity-60" />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onCopyEmail();
                    setDrawerOpen(false);
                  }}
                  className="font-display inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-fg)] shadow-[0_6px_20px_var(--accent-glow)]"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Email</span>
                </button>
                <div className="flex items-center gap-2">
                  {[
                    { href: 'https://github.com/UmerAzmi', label: 'GitHub', icon: Github },
                    { href: 'https://www.linkedin.com/in/umer-azmi-1181351a1/', label: 'LinkedIn', icon: Linkedin },
                    { href: 'https://t.me/UmerAzmi', label: 'Telegram', icon: Send },
                    { href: 'https://www.instagram.com/umer.azmi', label: 'Instagram', icon: Instagram },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
