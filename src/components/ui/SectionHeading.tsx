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
      className="mb-10 border-b border-[var(--border)] pb-7 md:mb-12 md:pb-8"
    >
      <div className="flex items-end justify-between gap-3 sm:gap-5">
        <div className="min-w-0 max-w-[640px]">
          <div className="font-mono-code mb-2.5 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] sm:mb-3 sm:gap-2.5 sm:text-[0.72rem]">
            {index && (
              <>
                <span className="text-[var(--text-subtle)]">{index}</span>
                <span className="h-px w-5 bg-[var(--accent-border)] sm:w-6" aria-hidden="true" />
              </>
            )}
            <span>{kicker}</span>
          </div>
          <h2 className="font-display mb-2 pb-1 text-[clamp(1.65rem,3.9vw,3.1rem)] leading-[1.22] font-extrabold sm:mb-2.5">
            {titlePrefix} <span className="text-[var(--accent)]">{titleAccent}</span>
          </h2>
          <p className="hidden max-w-[56ch] text-base leading-relaxed text-[var(--text-muted)] sm:block">
            {subtitle}
          </p>
        </div>

        {curve && (
          <div className="shrink-0 pb-1">
            <IndustrialMark variant={curve} label={curveLabel} />
          </div>
        )}
      </div>

      <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[var(--text-muted)] sm:hidden">
        {subtitle}
      </p>
    </motion.div>
  );
}
