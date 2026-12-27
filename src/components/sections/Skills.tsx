import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Layers } from 'lucide-react';
import type { SkillItem } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/SectionHeading';
import { Switch } from '../ui/Switch';
import { Tooltip } from '../ui/Tooltip';
import { assetUrl, cn } from '../../lib/utils';

const CATEGORY_LABELS: Record<string, string> = {
  programming_languages: 'Languages',
  libraries: 'Python Libraries',
  databases: 'Databases',
  web_technologies: 'Web',
  data_tools: 'Data & BI',
  version_control: 'Version Control',
  ai_tools: 'AI Tools',
};

const INVERT_IN_LIGHT = ['github.svg', 'chatgpt.svg', 'ollama.svg'];

function SkillChip({ skill, categoryLabel }: { skill: SkillItem; categoryLabel?: string }) {
  const needsInvert = INVERT_IN_LIGHT.some((icon) => skill.logo.includes(icon));
  const chip = (
    <motion.div
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{ duration: 0.18 }}
      className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)]"
    >
      <img
        src={assetUrl(skill.logo)}
        alt={skill.name}
        loading="lazy"
        className={cn('h-5 w-5 shrink-0 object-contain', needsInvert && 'skill-icon-invert')}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <span>{skill.name}</span>
    </motion.div>
  );

  return categoryLabel ? <Tooltip content={categoryLabel}>{chip}</Tooltip> : chip;
}

interface SkillsProps {
  skills?: Record<string, SkillItem[]>;
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

export function Skills({ skills, loading, error, onRetry }: SkillsProps) {
  const [filter, setFilter] = useState<string>('all');
  const [compact, setCompact] = useState(false);

  const allSkills = useMemo(() => {
    if (!skills) return [];
    return Object.entries(skills).flatMap(([cat, items]) =>
      items.map((item) => ({ ...item, cat }))
    );
  }, [skills]);

  const rowA = useMemo(() => allSkills.slice(0, Math.ceil(allSkills.length / 2)), [allSkills]);
  const rowB = useMemo(() => allSkills.slice(Math.ceil(allSkills.length / 2)), [allSkills]);

  const filteredEntries = useMemo(() => {
    if (!skills) return [];
    return Object.entries(skills).filter(([cat]) => (filter === 'all' ? true : cat === filter));
  }, [skills, filter]);

  return (
    <section id="skills" className="border-t border-[var(--border)] py-24 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-6">
        <SectionHeading
          index="02"
          kicker="Technical stack"
          titlePrefix="My"
          titleAccent="Skills"
          subtitle="Languages, frameworks, data tooling, and platforms I work with regularly."
          curve="pulse"
          curveLabel="LIVE TOOLKIT"
        />

        {/* Magic UI Infinite Dual-Row Marquee */}
        {!loading && !error && allSkills.length > 0 && (
          <div className="marquee-wrap marquee-fade-mask mb-10 space-y-3 overflow-hidden py-1">
            <div className="marquee-track gap-3">
              {[...rowA, ...rowA].map((item, i) => (
                <div
                  key={`a-${item.name}-${i}`}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] shadow-[var(--shadow-sm)]"
                >
                  <img
                    src={assetUrl(item.logo)}
                    alt=""
                    aria-hidden="true"
                    className={cn(
                      'h-4 w-4 object-contain',
                      INVERT_IN_LIGHT.some((x) => item.logo.includes(x)) && 'skill-icon-invert'
                    )}
                  />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
            <div className="marquee-track--reverse gap-3">
              {[...rowB, ...rowB].map((item, i) => (
                <div
                  key={`b-${item.name}-${i}`}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] shadow-[var(--shadow-sm)]"
                >
                  <img
                    src={assetUrl(item.logo)}
                    alt=""
                    aria-hidden="true"
                    className={cn(
                      'h-4 w-4 object-contain',
                      INVERT_IN_LIGHT.some((x) => item.logo.includes(x)) && 'skill-icon-invert'
                    )}
                  />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Controls Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Skill categories">
            {[
              ['all', 'All'],
              ...Object.entries(CATEGORY_LABELS),
            ].map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={cn(
                    'font-display relative h-9.5 rounded-full border px-4 text-sm font-semibold transition-colors',
                    active
                      ? 'border-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[var(--accent)] shadow-[0_4px_16px_var(--accent-glow)]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <Switch checked={compact} onCheckedChange={setCompact} label="Compact view" />
        </div>

        {/* Dynamic Content */}
        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[0, 1].map((n) => (
              <div
                key={n}
                className="space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div className="skeleton-shimmer h-5 w-40 rounded-md" />
                <div className="skeleton-shimmer h-9 w-full rounded-lg" />
                <div className="skeleton-shimmer h-9 w-4/5 rounded-lg" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[var(--danger-border)] bg-[var(--surface)] px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold">Could not load skills</h3>
            <p className="max-w-[42ch] text-sm text-[var(--text-muted)]">
              There was a problem fetching <code>data.json</code>.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 text-xs font-bold hover:border-[var(--accent-border)]"
            >
              Try Again
            </button>
          </div>
        ) : filteredEntries.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold">No skills in this category</h3>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 text-xs font-bold"
            >
              Show All
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {compact ? (
              <motion.div
                key={`compact-${filter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="p-7">
                  <div className="flex flex-wrap justify-center gap-2.5">
                    {filteredEntries.flatMap(([cat, items]) =>
                      items.map((skill) => (
                        <SkillChip
                          key={`${cat}-${skill.name}`}
                          skill={skill}
                          categoryLabel={CATEGORY_LABELS[cat] || cat}
                        />
                      ))
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${filter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                {filteredEntries.map(([cat, items], idx) => (
                  <SpotlightCard key={cat} className="p-6" delay={idx * 0.04}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="font-display flex items-center gap-2.5 text-base font-bold">
                        <span className="h-2.5 w-2.5 rounded-[3px] bg-[var(--accent)]" />
                        <span>{CATEGORY_LABELS[cat] || cat}</span>
                      </h3>
                      <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 text-xs text-[var(--text-subtle)]">
                        {items.length} tools
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {items.map((skill) => (
                        <SkillChip key={skill.name} skill={skill} />
                      ))}
                    </div>
                  </SpotlightCard>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
