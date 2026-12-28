import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Tooltip } from '../ui/Tooltip';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] pt-12 pb-6 md:backdrop-blur-sm">
      <div className="relative z-10 mx-auto max-w-[1220px] px-6">
        <div className="flex flex-col items-center justify-between gap-5 pb-10 text-center sm:flex-row sm:text-left">
          <a
            href="#home"
            className="font-display inline-flex items-center gap-2.5 text-lg font-extrabold tracking-[0.14em] text-[var(--text)]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent-glow)]" />
            <span>UA</span>
          </a>

          <p className="font-mono-code text-xs uppercase tracking-[0.1em] text-[var(--text-muted)]">
            &copy; 2026 <strong className="text-[var(--text)]">Umer Azmi</strong> // Mumbai, India
          </p>

          <div className="flex items-center gap-2">
            {[
              { href: 'https://github.com/UmerAzmi', label: 'GitHub', icon: Github, external: true },
              {
                href: 'https://www.linkedin.com/in/umer-azmi-1181351a1/',
                label: 'LinkedIn',
                icon: Linkedin,
                external: true,
              },
              { href: 'mailto:umer.azmi0@gmail.com', label: 'Email', icon: Mail, external: false },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.external ? '_blank' : undefined}
                rel={s.external ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="flex h-9.5 w-9.5 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}

            <Tooltip content="Back to top">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top"
                className="flex h-9.5 w-9.5 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            </Tooltip>
          </div>
        </div>

      </div>

      {/* Full-width slow infinite editorial marquee */}
      <div
        aria-hidden="true"
        className="marquee-wrap marquee-fade-mask w-full overflow-hidden border-t border-[var(--border)] pt-4 select-none"
      >
        <div className="marquee-track items-center">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="font-display inline-flex shrink-0 items-center pr-12 text-[clamp(3.2rem,13vw,10.5rem)] leading-[0.88] font-extrabold tracking-[-0.04em] whitespace-nowrap text-[var(--watermark)] sm:pr-20"
            >
              UMER AZMI
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
