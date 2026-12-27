import { motion } from 'motion/react';

interface ChapterBackdropProps {
  activeSection: string;
}

const CHAPTER_TOKEN: Record<string, string> = {
  home: 'var(--chapter-home)',
  services: 'var(--chapter-services)',
  skills: 'var(--chapter-skills)',
  experience: 'var(--chapter-experience)',
  education: 'var(--chapter-education)',
  projects: 'var(--chapter-projects)',
  contact: 'var(--chapter-contact)',
};

export function ChapterBackdrop({ activeSection }: ChapterBackdropProps) {
  const bg = CHAPTER_TOKEN[activeSection] || 'var(--chapter-home)';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      animate={{ backgroundColor: bg }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle architectural hairline blueprint noise */}
      <div className="editorial-grain absolute inset-0 opacity-[0.035]" />
    </motion.div>
  );
}
