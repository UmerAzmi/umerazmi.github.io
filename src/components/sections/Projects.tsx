import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Maximize2,
  Play,
  Code2,
  Search,
  AlertTriangle,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/SectionHeading';
import { Dropdown } from '../ui/Dropdown';
import { cn } from '../../lib/utils';

const STATUS_TABS: { key: 'all' | ProjectStatus; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'live', label: 'Live' },
  { key: 'in development', label: 'In Dev' },
  { key: 'personal', label: 'Personal' },
  { key: 'completed', label: 'Completed' },
];

const STACK_OPTIONS = [
  { key: 'all', label: 'All Stacks', short: 'All' },
  { key: 'python', label: 'Python / AI / Streamlit', short: 'Python' },
  { key: 'web', label: 'JavaScript / React / Next.js', short: 'Web' },
  { key: 'automation', label: 'Playwright / Chrome MV3', short: 'Automation' },
  { key: 'data', label: 'Data / NLP / SQL', short: 'Data' },
];

function getStatusBadge(status: ProjectStatus) {
  switch (status) {
    case 'live':
      return {
        label: 'Live',
        cls: 'border-emerald-500/35 bg-emerald-950/85 text-emerald-400 [data-theme=light]:bg-emerald-50/95 [data-theme=light]:text-emerald-700',
      };
    case 'in development':
      return {
        label: 'In Dev',
        cls: 'border-amber-500/35 bg-amber-950/85 text-amber-400 [data-theme=light]:bg-amber-50/95 [data-theme=light]:text-amber-700',
      };
    case 'completed':
      return {
        label: 'Completed',
        cls: 'border-blue-400/35 bg-slate-900/90 text-blue-300 [data-theme=light]:bg-blue-50/95 [data-theme=light]:text-blue-700',
      };
    default:
      return {
        label: 'Personal',
        cls: 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]',
      };
  }
}

function matchesStack(project: ProjectItem, stack: string) {
  if (stack === 'all') return true;
  const techs = (project.technologies || []).map((t) => t.toLowerCase());
  if (stack === 'python') {
    return techs.some((t) => ['python', 'streamlit', 'opencv', 'pil', 'numpy'].includes(t));
  }
  if (stack === 'web') {
    return techs.some((t) =>
      ['javascript', 'react', 'next.js', 'typescript', 'html', 'css', 'tailwind css'].includes(t)
    );
  }
  if (stack === 'automation') {
    return techs.some((t) => ['playwright', 'chrome mv3', 'surveyjs'].includes(t));
  }
  if (stack === 'data') {
    return techs.some((t) => ['pandas', 'scikit-learn', 'sql', 'numpy'].includes(t));
  }
  return true;
}

interface ProjectsProps {
  projects?: ProjectItem[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

export function Projects({ projects, loading, error, onRetry }: ProjectsProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | ProjectStatus>('all');
  const [stackFilter, setStackFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [thumbRatio, setThumbRatio] = useState(0.35);

  const trackRef = useRef<HTMLDivElement>(null);
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const filtered = useMemo(() => {
    if (!projects) return [];
    return projects.filter((p) => {
      const okStatus = statusFilter === 'all' || p.status === statusFilter;
      const okStack = matchesStack(p, stackFilter);
      return okStatus && okStack;
    });
  }, [projects, statusFilter, stackFilter]);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(max - el.scrollLeft > 8);
    setScrollRatio(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
    setThumbRatio(el.scrollWidth > 0 ? Math.min(1, Math.max(0.18, el.clientWidth / el.scrollWidth)) : 1);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    const raf = requestAnimationFrame(updateScrollState);
    const onResize = () => updateScrollState();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [filtered, loading, updateScrollState]);

  useEffect(() => {
    if (!selectedProject) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  function scrollTrack(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.85);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function scrubToPointer(clientX: number) {
    const track = trackRef.current;
    const bar = scrollbarTrackRef.current;
    if (!track || !bar) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;
    const rect = bar.getBoundingClientRect();
    const clickRatio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    track.scrollTo({ left: clickRatio * max, behavior: 'auto' });
  }

  function resetFilters() {
    setStatusFilter('all');
    setStackFilter('all');
  }

  const currentStack = STACK_OPTIONS.find((s) => s.key === stackFilter) ?? STACK_OPTIONS[0];

  return (
    <section
      id="projects"
      className="border-y border-[var(--border)] bg-[var(--bg-alt)] py-24"
    >
      <div className="mx-auto max-w-[1160px] px-6">
        <SectionHeading
          kicker="Selected work"
          titlePrefix="My"
          titleAccent="Projects"
          subtitle="Scroll through live web apps, enterprise automation tools, and Python experiments. Click any card for details."
        />

        {/* Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by status"
          >
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.key)}
                  className={cn(
                    'font-display relative h-9.5 rounded-full border px-4 text-sm font-semibold transition-colors',
                    active
                      ? 'border-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-status-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[var(--accent)] shadow-[0_4px_16px_var(--accent-glow)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <Dropdown triggerLabel={`Stack: ${currentStack.short}`}>
              {(close) => (
                <div>
                  <div className="font-mono-code px-2.5 pt-1.5 pb-1 text-[0.7rem] font-semibold uppercase tracking-widest text-[var(--text-subtle)]">
                    Filter by Tech
                  </div>
                  {STACK_OPTIONS.map((opt) => {
                    const selected = stackFilter === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setStackFilter(opt.key);
                          close();
                        }}
                        className={cn(
                          'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                          selected
                            ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                            : 'text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--text)]'
                        )}
                      >
                        <span>{opt.label}</span>
                        {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </Dropdown>

            {!loading && !error && filtered.length > 0 && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => scrollTrack(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Scroll projects left"
                  className="flex h-9.5 w-9.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => scrollTrack(1)}
                  disabled={!canScrollRight}
                  aria-label="Scroll projects right"
                  className="flex h-9.5 w-9.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </motion.button>
              </div>
            )}
          </div>
        </div>

        {/* Horizontal Carousel / States */}
        {loading ? (
          <div className="flex gap-6 overflow-hidden pb-4">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="w-[84vw] shrink-0 space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:w-[370px]"
              >
                <div className="skeleton-shimmer h-44 w-full rounded-xl" />
                <div className="skeleton-shimmer h-5 w-3/4 rounded" />
                <div className="skeleton-shimmer h-12 w-full rounded" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[var(--danger-border)] bg-[var(--surface)] px-6 py-12 text-center">
            <AlertTriangle className="h-7 w-7 text-[var(--danger)]" />
            <h3 className="font-display text-lg font-bold">Could not load projects</h3>
            <button
              type="button"
              onClick={onRetry}
              className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 text-xs font-bold"
            >
              Try Again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-14 text-center"
          >
            <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <Search className="h-5.5 w-5.5" />
            </div>
            <h3 className="font-display text-lg font-bold">No matching projects found</h3>
            <p className="max-w-[44ch] text-sm text-[var(--text-muted)]">
              No projects match the selected status and stack filters. Reset filters to browse all work.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="font-display mt-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 text-xs font-bold transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div className="relative">
            <div
              id="projectsScrollTrack"
              ref={trackRef}
              onScroll={updateScrollState}
              tabIndex={0}
              aria-label="Projects horizontal scroll gallery"
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') scrollTrack(1);
                if (e.key === 'ArrowLeft') scrollTrack(-1);
              }}
              className="projects-scroll-track flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto scroll-smooth pt-2 pb-4 focus:outline-none"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => {
                  const badge = getStatusBadge(project.status);
                  const imgPath = project.image ? `/${project.image.replace(/^\.\//, '')}` : null;
                  const videoPath = project.video ? `/${project.video.replace(/^\.\//, '')}` : null;
                  const noLinkTag = project.linkLabel
                    ? project.linkLabel
                    : project.video
                      ? 'Demo Video'
                      : project.status === 'in development'
                        ? 'In Development'
                        : 'Internal Team Tool';

                  return (
                    <motion.div
                      key={project.title}
                      layout
                      initial={{ opacity: 0, x: 24, scale: 0.97 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.32, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      className="flex w-[84vw] shrink-0 snap-start sm:w-[372px] lg:w-[388px]"
                    >
                      <SpotlightCard
                        featuredBeam={project.status === 'live' || i === 0}
                        delay={0}
                        className="flex w-full flex-col"
                      >
                        <div className="flex h-full flex-col">
                          {/* Media Frame */}
                          <div
                            role="button"
                            tabIndex={0}
                            aria-label={`Preview ${project.title}`}
                            onClick={() => setSelectedProject(project)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedProject(project);
                              }
                            }}
                            onMouseEnter={(e) => {
                              const vid = e.currentTarget.querySelector('video');
                              if (vid) vid.play().catch(() => {});
                            }}
                            onMouseLeave={(e) => {
                              const vid = e.currentTarget.querySelector('video');
                              if (vid) {
                                vid.pause();
                                vid.currentTime = 0;
                              }
                            }}
                            className="group/media relative aspect-[16/10] cursor-pointer overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)]"
                          >
                            <div className="absolute top-3 left-3 z-10">
                              <span
                                className={cn(
                                  'font-mono-code inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold backdrop-blur-md',
                                  badge.cls
                                )}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                {badge.label}
                              </span>
                            </div>

                            {videoPath ? (
                              <>
                                <video
                                  src={videoPath}
                                  poster={imgPath || undefined}
                                  muted
                                  loop
                                  playsInline
                                  preload="metadata"
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover/media:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 transition-opacity duration-200 group-hover/media:opacity-0">
                                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-[0_8px_24px_var(--accent-glow)]">
                                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                                  </span>
                                </div>
                              </>
                            ) : imgPath ? (
                              <img
                                src={imgPath}
                                alt={`${project.title} preview`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover/media:scale-105"
                              />
                            ) : (
                              <div className="placeholder-hatched flex h-full w-full flex-col items-center justify-center gap-2.5 text-[var(--text-subtle)]">
                                <Code2 className="h-9 w-9 text-[var(--accent)]" />
                                <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs">
                                  GitHub Repository Index
                                </span>
                              </div>
                            )}

                            <span className="font-mono-code absolute right-2.5 bottom-2.5 z-10 inline-flex translate-y-1 items-center gap-1.5 rounded-full bg-black/80 px-2.5 py-1 text-[0.7rem] font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover/media:translate-y-0 group-hover/media:opacity-100">
                              <Maximize2 className="h-3 w-3" /> Preview
                            </span>
                          </div>

                          {/* Body */}
                          <div className="flex flex-1 flex-col gap-3 p-5.5">
                            <div className="flex items-start justify-between gap-3">
                              <h3 className="font-display text-lg leading-snug font-bold">
                                {project.title}
                              </h3>
                              {project.year && (
                                <span className="font-mono-code shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[0.72rem] font-semibold text-[var(--text-muted)]">
                                  {project.year}
                                </span>
                              )}
                            </div>
                            <p className="flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {project.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[0.72rem] text-[var(--text-muted)]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <div className="mt-1 flex items-center gap-2.5 border-t border-[var(--border)] pt-3.5">
                              {project.link ? (
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-display inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-fg)] shadow-[0_4px_14px_var(--accent-glow)] transition-colors hover:bg-[var(--accent-hover)]"
                                >
                                  <span>View Live</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              ) : (
                                <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
                                  {noLinkTag}
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="font-display inline-flex h-9 items-center rounded-full border border-[var(--border)] px-3.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                              >
                                Details
                              </button>
                            </div>
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Full-Width Custom Pill Scrollbar Track & Mobile Arrows */}
            <div className="mt-3 flex w-full items-center gap-3">
              {thumbRatio < 0.99 && (
                <div
                  ref={scrollbarTrackRef}
                  role="scrollbar"
                  aria-label="Projects scroll progress"
                  aria-controls="projectsScrollTrack"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(scrollRatio * 100)}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    scrubToPointer(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (e.buttons === 1) scrubToPointer(e.clientX);
                  }}
                  className="relative h-2 w-full flex-1 cursor-pointer overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-2)]"
                >
                  <div
                    style={{
                      width: `${thumbRatio * 100}%`,
                      left: `${scrollRatio * (1 - thumbRatio) * 100}%`,
                    }}
                    className="absolute top-0 bottom-0 rounded-full bg-[var(--accent)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)]"
                  />
                </div>
              )}

              <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Scroll projects left"
                  className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  disabled={!canScrollRight}
                  aria-label="Scroll projects right"
                  className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProject(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-[1200] flex items-center justify-center bg-[var(--scrim)] p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-lg)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  {(() => {
                    const b = getStatusBadge(selectedProject.status);
                    return (
                      <span
                        className={cn(
                          'font-mono-code inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                          b.cls
                        )}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {b.label}
                      </span>
                    );
                  })()}
                  <h3 id="modal-project-title" className="font-display text-lg font-bold">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.year && (
                    <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-muted)]">
                      {selectedProject.year}
                    </span>
                  )}
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex aspect-video max-h-[44vh] w-full items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[#09090c]">
                {selectedProject.video ? (
                  <video
                    src={`/${selectedProject.video.replace(/^\.\//, '')}`}
                    poster={
                      selectedProject.image
                        ? `/${selectedProject.image.replace(/^\.\//, '')}`
                        : undefined
                    }
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : selectedProject.image ? (
                  <img
                    src={`/${selectedProject.image.replace(/^\.\//, '')}`}
                    alt={`${selectedProject.title} preview`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="placeholder-hatched flex h-full w-full flex-col items-center justify-center gap-3 text-[var(--text-subtle)]">
                    <Code2 className="h-10 w-10 text-[var(--accent)]" />
                    <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs">
                      Browse repositories on GitHub
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="font-display inline-flex h-9 items-center rounded-full border border-[var(--border)] px-4 text-xs font-semibold text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  >
                    Close
                  </button>
                  {selectedProject.link ? (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4.5 text-xs font-bold text-[var(--accent-fg)] shadow-[0_4px_14px_var(--accent-glow)] hover:bg-[var(--accent-hover)]"
                    >
                      <span>Open Live Project</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
                      {selectedProject.linkLabel
                        ? selectedProject.linkLabel === 'Internal Team Tool'
                          ? 'Internal team production tool'
                          : selectedProject.linkLabel
                        : selectedProject.video
                          ? 'Demo video preview only'
                          : 'Internal team production tool'}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
