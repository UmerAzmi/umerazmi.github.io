import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import type { EducationItem, ExperienceItem } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/SectionHeading';

interface ExperienceSectionProps {
  items?: ExperienceItem[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

export function ExperienceSection({
  items,
  loading,
  error,
  onRetry,
}: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section
      id="experience"
      className="border-t border-[var(--border)] pt-20 pb-20 lg:pt-22 lg:pb-24"
    >
      <div className="mx-auto max-w-[1220px] px-6">
        <SectionHeading
          index="03"
          kicker="Work history"
          titlePrefix="My"
          titleAccent="Experience"
          subtitle="Real-world roles, client delivery, and enterprise system coordination."
          curve="wave"
          curveLabel="CAREER ARC"
        />

        <div ref={timelineRef} className="relative mx-auto max-w-[820px] pl-8 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] overflow-hidden rounded-full bg-[var(--border-strong)] sm:left-3"
          >
            <motion.div
              style={{ scaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[var(--accent)] to-[var(--accent-hover)]"
            />
          </div>

          {loading ? (
            <div className="space-y-5">
              {[0, 1].map((n) => (
                <div
                  key={n}
                  className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <div className="skeleton-shimmer h-4 w-32 rounded" />
                  <div className="skeleton-shimmer h-6 w-56 rounded" />
                  <div className="skeleton-shimmer h-14 w-full rounded" />
                </div>
              ))}
            </div>
          ) : error ? (
            <TimelineError onRetry={onRetry} />
          ) : (
            <div className="space-y-6">
              {(items || []).map((exp, idx) => {
                const isCurrent = /present/i.test(exp.period || '');
                return (
                  <div key={`${exp.company}-${exp.role}`} className="relative">
                    <div
                      aria-hidden="true"
                      className="absolute top-7 -left-[29px] z-10 h-4 w-4 rounded-full border-[3px] border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_0_4px_var(--accent-soft)] sm:-left-[31px]"
                    />
                    <SpotlightCard className="p-6 sm:p-7" delay={idx * 0.06}>
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                          {exp.period}
                        </span>
                        {isCurrent && (
                          <span className="font-mono-code rounded-full border border-[var(--success-border)] bg-[var(--success-soft)] px-2.5 py-0.5 text-[0.72rem] font-semibold text-[var(--success)]">
                            Current Role
                          </span>
                        )}
                      </div>
                      <h3 className="font-display mb-1 text-xl font-bold">{exp.role}</h3>
                      <div className="mb-3 text-sm font-medium text-[var(--text-muted)]">
                        {exp.company}
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                        {exp.description}
                      </p>
                      {exp.highlights?.length > 0 && (
                        <ul className="mt-4 space-y-2">
                          {exp.highlights.map((h) => (
                            <li
                              key={h}
                              className="relative pl-4.5 text-[0.875rem] leading-relaxed text-[var(--text-muted)]"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute top-2 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                              />
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface EducationSectionProps {
  items?: EducationItem[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

export function EducationSection({
  items,
  loading,
  error,
  onRetry,
}: EducationSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section id="education" className="border-t border-[var(--border)] pt-20 pb-20 lg:pt-22 lg:pb-24">
      <div className="mx-auto max-w-[1220px] px-6">
        <SectionHeading
          index="04"
          kicker="Academic background"
          titlePrefix="My"
          titleAccent="Education"
          subtitle="Foundations in Information Technology, software engineering, and data systems."
          curve="ramp"
          curveLabel="FOUNDATION"
        />

        <div ref={timelineRef} className="relative mx-auto max-w-[820px] pl-8 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] overflow-hidden rounded-full bg-[var(--border-strong)] sm:left-3"
          >
            <motion.div
              style={{ scaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[var(--accent)] to-[var(--accent-hover)]"
            />
          </div>

          {loading ? (
            <div className="space-y-5">
              <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="skeleton-shimmer h-4 w-28 rounded" />
                <div className="skeleton-shimmer h-6 w-64 rounded" />
                <div className="skeleton-shimmer h-12 w-full rounded" />
              </div>
            </div>
          ) : error ? (
            <TimelineError onRetry={onRetry} />
          ) : (
            <div className="space-y-6">
              {(items || []).map((edu, idx) => (
                <div key={`${edu.institution}-${edu.degree}`} className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute top-7 -left-[29px] z-10 h-4 w-4 rounded-full border-[3px] border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_0_4px_var(--accent-soft)] sm:-left-[31px]"
                  />
                  <SpotlightCard className="p-6 sm:p-7" delay={idx * 0.06}>
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {edu.period}
                      </span>
                      {edu.grade && (
                        <span className="font-mono-code rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[0.72rem] font-semibold text-[var(--accent)]">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display mb-1 text-xl font-bold">{edu.degree}</h3>
                    <div className="mb-3 text-sm font-medium text-[var(--text-muted)]">
                      {edu.institution}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {edu.description}
                    </p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TimelineError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[var(--danger-border)] bg-[var(--surface)] px-6 py-10 text-center">
      <AlertTriangle className="h-6 w-6 text-[var(--danger)]" />
      <h3 className="font-display text-base font-bold">Failed to load timeline</h3>
      <button
        type="button"
        onClick={onRetry}
        className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-1.5 text-xs font-bold"
      >
        Retry
      </button>
    </div>
  );
}
