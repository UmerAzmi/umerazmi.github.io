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
    <div
      aria-hidden="true"
      className="pointer-events-none fixed -top-36 right-0 -bottom-36 left-0 -z-10 transform-gpu transition-[background-color] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ backgroundColor: bg }}
    >
      {/* Grain texture rendered on md+ only so mobile GPUs don't re-rasterize dots during chapter fades */}
      <div className="editorial-grain absolute inset-0 hidden opacity-[0.035] md:block" />
    </div>
  );
}
