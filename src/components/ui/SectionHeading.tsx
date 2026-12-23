import { motion } from 'motion/react';

interface SectionHeadingProps {
  kicker: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
}

export function SectionHeading({
  kicker,
  titlePrefix,
  titleAccent,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 flex flex-col items-center text-center"
    >
      <span className="font-mono-code mb-3.5 inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        {kicker}
      </span>
      <h2 className="font-display mb-2.5 pb-1 text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.28] font-extrabold">
        {titlePrefix} <span className="text-[var(--accent)]">{titleAccent}</span>
      </h2>
      <p className="max-w-[54ch] text-base text-[var(--text-muted)]">{subtitle}</p>
    </motion.div>
  );
}
