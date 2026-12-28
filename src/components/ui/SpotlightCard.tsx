import { type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { cn } from '../../lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  featuredBeam?: boolean;
  delay?: number;
}

export function SpotlightCard({
  children,
  className,
  featuredBeam = false,
  delay = 0,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, var(--spotlight), transparent 65%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] md:backdrop-blur-sm',
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
        style={{ background: spotlightBg }}
      />
      {featuredBeam && (
        <div
          aria-hidden="true"
          className="border-beam-ring pointer-events-none absolute inset-0 z-20 hidden rounded-2xl p-[1px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
