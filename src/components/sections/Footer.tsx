import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Tooltip } from '../ui/Tooltip';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-alt)] py-9">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <a
          href="#home"
          className="font-display inline-flex items-center gap-2.5 text-lg font-extrabold tracking-wider text-[var(--text)]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span>UA</span>
        </a>

        <p className="text-sm text-[var(--text-muted)]">
          &copy; 2026 <strong className="text-[var(--text)]">Umer Azmi</strong>. Built in Mumbai.
        </p>

        <div className="flex items-center gap-2.5">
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
              className="flex h-9.5 w-9.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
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
              className="flex h-9.5 w-9.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          </Tooltip>
        </div>
      </div>
    </footer>
  );
}
