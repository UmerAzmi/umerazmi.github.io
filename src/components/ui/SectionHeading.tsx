import { motion } from 'motion/react';
import { IndustrialMark } from './IndustrialMark';

interface SectionHeadingProps {
  index?: string;
  kicker: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  curve?: 'wave' | 'ramp' | 'pulse' | 'step';
  curveLabel?: string;
}

export function SectionHeading({
  index,
  kicker,
  titlePrefix,
  titleAccent,
  subtitle,
  curve,
  curveLabel,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 flex flex-col gap-5 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-[640px]">
        <div className="font-mono-code mb-3 inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          {index && (
            <>
              <span className="text-[var(--text-subtle)]">{index}</span>
              <span className="h-px w-6 bg-[var(--accent-border)]" aria-hidden="true" />
            </>
          )}
          <span>{kicker}</span>
        </div>
        <h2 className="font-display mb-2.5 pb-1 text-[clamp(2.05rem,3.9vw,3.1rem)] leading-[1.22] font-extrabold">
          {titlePrefix} <span className="text-[var(--accent)]">{titleAccent}</span>
        </h2>
        <p className="max-w-[56ch] text-base leading-relaxed text-[var(--text-muted)]">
          {subtitle}
        </p>
      </div>

      {curve && (
        <div className="hidden shrink-0 md:block">
          <IndustrialMark variant={curve} label={curveLabel} />
        </div>
      )}
    </motion.div>
  );
}
