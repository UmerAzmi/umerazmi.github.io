import { motion } from 'motion/react';
import { Code2, Terminal, Bot, LineChart, Puzzle, Handshake } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/SectionHeading';

export function Services() {
  return (
    <section
      id="services"
      className="pt-20 pb-20 lg:pt-22 lg:pb-24"
    >
      <div className="mx-auto max-w-[1220px] px-6">
        <SectionHeading
          index="01"
          kicker="What I offer"
          titlePrefix="My"
          titleAccent="Services"
          subtitle="End-to-end solutions from scoping and interface design to shipping reliable software."
          curve="step"
          curveLabel="CAPABILITIES"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {/* 01 Web Development (Wide Bento + Mini UI Mockup) */}
          <SpotlightCard
            featuredBeam
            className="p-7 md:col-span-1 lg:col-span-4"
            delay={0}
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                    <Code2 className="h-5.5 w-5.5" />
                  </div>
                  <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text-subtle)]">
                    01
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <h3 className="font-display mb-2 text-xl font-bold">Web Development</h3>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      Fast, responsive websites and web applications with polished UI/UX, dark and light themes, and smooth Motion interactions built with React, Next.js, and TypeScript.
                    </p>
                  </div>

                  {/* Animated Mini Browser Wireframe */}
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
                    <div className="mb-2.5 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)] opacity-75" />
                      <span className="h-2 w-2 rounded-full bg-[var(--text-subtle)] opacity-45" />
                      <span className="h-2 w-2 rounded-full bg-[var(--text-subtle)] opacity-45" />
                      <span className="ml-2 h-2 flex-1 rounded-full bg-[var(--border)]" />
                    </div>
                    <div className="space-y-2">
                      <motion.div
                        animate={{ width: ['62%', '88%', '62%'] }}
                        transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                        className="h-2.5 rounded-full bg-[var(--accent-soft)] ring-1 ring-[var(--accent-border)]"
                      />
                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)]" />
                        <div className="h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)]" />
                        <div className="h-9 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'UI / UX'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.72rem] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* 02 Python Development */}
          <SpotlightCard className="p-7 md:col-span-1 lg:col-span-2" delay={0.06}>
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                    <Terminal className="h-5.5 w-5.5" />
                  </div>
                  <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text-subtle)]">
                    02
                  </span>
                </div>
                <h3 className="font-display mt-5 mb-2 text-xl font-bold">Python Development</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  Automation tools, data-driven scripts, API integrations, and practical utilities built with Python.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['Python', 'REST APIs', 'CLI Tools'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.72rem] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* 03 Freelance & UAT Delivery (short box beside Data Analysis & BI) */}
          <SpotlightCard className="p-7 md:col-span-1 lg:col-span-2" delay={0.1}>
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                    <Handshake className="h-5.5 w-5.5" />
                  </div>
                  <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text-subtle)]">
                    03
                  </span>
                </div>
                <h3 className="font-display mt-5 mb-2 text-xl font-bold">
                  Freelance &amp; UAT Delivery
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  Full project lifecycle from requirements analysis and User Acceptance Testing (UAT) to clean production shipping.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Scoping', 'UAT', 'Deployment'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.72rem] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* 04 Data Analysis & BI (Wide Bento + Live Bar Chart Visual) */}
          <SpotlightCard
            featuredBeam
            className="p-7 md:col-span-1 lg:col-span-4"
            delay={0.14}
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                    <LineChart className="h-5.5 w-5.5" />
                  </div>
                  <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text-subtle)]">
                    04
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <h3 className="font-display mb-2 text-xl font-bold">Data Analysis &amp; BI</h3>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      Turning raw datasets into clear insights, KPI tracking, and decision-ready dashboards using Python, Pandas, SQL, Excel, Power BI, and Tableau.
                    </p>
                  </div>

                  {/* Animated Mini Chart */}
                  <div className="flex h-[84px] items-end gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 pt-4 pb-3">
                    {[42, 68, 54, 88, 72, 96].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: '18%' }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className={
                          i === 5
                            ? 'flex-1 rounded-t-md bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]'
                            : 'flex-1 rounded-t-md bg-[var(--accent-soft)] ring-1 ring-[var(--accent-border)]'
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['Pandas', 'SQL', 'Power BI', 'Tableau', 'Excel'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.72rem] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* 05 AI & Automation */}
          <SpotlightCard className="p-7 md:col-span-1 lg:col-span-3" delay={0.18}>
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                    <Bot className="h-5.5 w-5.5" />
                  </div>
                  <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text-subtle)]">
                    05
                  </span>
                </div>
                <h3 className="font-display mt-5 mb-2 text-xl font-bold">AI &amp; Automation</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  AI-powered tools, computer vision utilities, NLP recommenders, and interactive Streamlit workflows built to simplify complex tasks.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['OpenCV', 'Streamlit', 'NLP'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.72rem] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* 06 Custom Tools & Extensions */}
          <SpotlightCard className="p-7 md:col-span-1 lg:col-span-3" delay={0.22}>
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                    <Puzzle className="h-5.5 w-5.5" />
                  </div>
                  <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--text-subtle)]">
                    06
                  </span>
                </div>
                <h3 className="font-display mt-5 mb-2 text-xl font-bold">
                  Custom Tools &amp; Extensions
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  Chrome/Edge Manifest V3 extensions, offline-first PWAs, and internal team utilities designed to cut repetitive manual work.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Chrome MV3', 'Playwright', 'PWA Tools'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[0.72rem] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
