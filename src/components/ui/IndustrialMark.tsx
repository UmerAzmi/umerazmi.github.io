import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '../../lib/utils';

type CurveVariant = 'wave' | 'ramp' | 'pulse' | 'step';

const PATHS: Record<CurveVariant, string> = {
  wave: 'M 4 28 C 18 4, 34 4, 48 22 C 62 40, 78 40, 92 14',
  ramp: 'M 4 36 C 24 34, 42 30, 56 18 C 68 8, 80 6, 92 6',
  pulse: 'M 4 24 L 22 24 L 30 8 L 40 38 L 50 14 L 58 24 L 92 24',
  step: 'M 4 36 L 26 36 L 26 24 L 50 24 L 50 14 L 74 14 L 74 6 L 92 6',
};

interface IndustrialMarkProps {
  variant?: CurveVariant;
  label?: string;
  className?: string;
}

export function IndustrialMark({
  variant = 'wave',
  label,
  className,
}: IndustrialMarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'end 20%'],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'inline-flex flex-col items-center gap-1 select-none sm:gap-1.5',
        className
      )}
    >
      <div className="relative h-[34px] w-[68px] px-1 py-0.5 sm:h-[56px] sm:w-[112px] sm:px-2 sm:py-1.5">
        {/* Corner brackets (industrial hardware framing) */}
        <span className="absolute top-0 left-0 h-2 w-2 border-t border-l border-[var(--border-strong)] sm:h-2.5 sm:w-2.5" />
        <span className="absolute top-0 right-0 h-2 w-2 border-t border-r border-[var(--border-strong)] sm:h-2.5 sm:w-2.5" />
        <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-[var(--border-strong)] sm:h-2.5 sm:w-2.5" />
        <span className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-[var(--border-strong)] sm:h-2.5 sm:w-2.5" />

        <svg viewBox="0 0 96 44" fill="none" className="h-full w-full overflow-visible">
          <path
            d={PATHS[variant]}
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d={PATHS[variant]}
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength }}
          />
        </svg>
      </div>
      {label && (
        <span className="font-mono-code text-[0.54rem] font-medium uppercase tracking-[0.12em] text-[var(--text-subtle)] tabular-nums sm:text-[0.65rem] sm:tracking-[0.14em]">
          {label}
        </span>
      )}
    </div>
  );
}
