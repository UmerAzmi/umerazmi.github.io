import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Copy,
  MapPin,
  Github,
  Linkedin,
  Send,
  Instagram,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { Tooltip } from '../ui/Tooltip';
import { IndustrialMark } from '../ui/IndustrialMark';
import { assetUrl } from '../../lib/utils';

const ROLES = [
  'Web Developer',
  'Software Developer',
  'Python Developer',
  'AI Developer',
  'Data Analyst',
  'SQL Developer',
];

const LOOKS = {
  suit: {
    label: 'Suit',
    src: assetUrl('images/my-blackSuit.webp'),
    ribbon:
      'linear-gradient(125deg, transparent 22%, rgba(217, 75, 75, 0.24) 48%, rgba(217, 75, 75, 0.08) 60%, transparent 78%)',
    glow: 'radial-gradient(circle, rgba(224, 72, 72, 0.88) 0%, rgba(202, 70, 70, 0.44) 46%, transparent 74%)',
    tag: 'STUDIO // 01',
  },
  coat: {
    label: 'Coat',
    src: assetUrl('images/my-coat.webp'),
    ribbon:
      'linear-gradient(125deg, transparent 22%, rgba(220, 120, 72, 0.24) 48%, rgba(217, 75, 75, 0.09) 60%, transparent 78%)',
    glow: 'radial-gradient(circle, rgba(224, 112, 68, 0.85) 0%, rgba(202, 83, 83, 0.42) 46%, transparent 74%)',
    tag: 'EDITORIAL // 02',
  },
} as const;

interface HeroProps {
  onCopyEmail: () => void;
}

export function Hero({ onCopyEmail }: HeroProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [portraitMode, setPortraitMode] = useState<'suit' | 'coat'>('suit');
  const [portraitHovered, setPortraitHovered] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-driven editorial choreography (Nike watermark drift + LOOP depth)
  const wmTopX = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const wmBotX = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const ribbonY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const portraitScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const contentScrollY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  // Cursor Spotlight across hero (underneath text & portrait)
  const spotX = useMotionValue(560);
  const spotY = useMotionValue(290);
  const smoothSpotX = useSpring(spotX, { stiffness: 120, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 120, damping: 24 });
  const heroSpotlight = useMotionTemplate`radial-gradient(640px circle at ${smoothSpotX}px ${smoothSpotY}px, var(--accent-glow), transparent 66%)`;

  // 3D Tilt on Portrait + Directional Under-Image Tilt Glow
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 22,
  });
  const glowOffsetX = useSpring(useTransform(cardX, [-0.5, 0.5], [-46, 46]), {
    stiffness: 180,
    damping: 22,
  });
  const glowOffsetY = useSpring(useTransform(cardY, [-0.5, 0.5], [-46, 46]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  function handleHeroPointer(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  }

  function handlePortraitMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePortraitLeave() {
    setPortraitHovered(false);
    cardX.set(0);
    cardY.set(0);
  }

  const activeLook = LOOKS[portraitMode];

  return (
    <>
      <section
        id="home"
        ref={heroRef}
        onMouseMove={handleHeroPointer}
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-[86px] lg:pb-20"
      >
        {/* Ambient Grid + Diagonal Ribbon Sweep + Giant Watermark Typography */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="hero-grid-pattern absolute inset-0" />

          {/* Cursor ambient glow strictly underneath content (desktop hover devices only) */}
          <motion.div
            className="absolute inset-0 hidden opacity-75 md:block"
            style={{ background: heroSpotlight }}
          />

          {/* Diagonal swoosh light sweep (shifts with Suit/Coat look) */}
          <motion.div
            style={{ y: ribbonY }}
            className="absolute inset-x-[-20%] inset-y-[-10%] will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={portraitMode}
                initial={{ opacity: 0, x: -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 36 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full"
                style={{ background: activeLook.ribbon }}
              />
            </AnimatePresence>
          </motion.div>

          {/* Giant low-contrast background watermark (Nike showcase inspiration) */}
          <div className="absolute inset-0 flex flex-col justify-center select-none">
            <motion.div
              style={{ x: wmTopX }}
              className="font-display will-change-transform text-[clamp(4.8rem,22vw,19rem)] leading-[0.82] font-extrabold tracking-[-0.05em] whitespace-nowrap text-[var(--watermark)]"
            >
              UMER
            </motion.div>
            <motion.div
              style={{ x: wmBotX }}
              className="font-display will-change-transform self-end text-[clamp(4.8rem,22vw,19rem)] leading-[0.82] font-extrabold tracking-[-0.05em] whitespace-nowrap text-[var(--watermark)]"
            >
              AZMI
            </motion.div>
          </div>

          <div className="absolute -top-24 -right-16 hidden h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,var(--accent-glow)_0%,transparent_66%)] opacity-25 blur-3xl md:block" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1220px] px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-20">
            {/* Interactive 3D Tilt Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 950, y: portraitScrollY, scale: portraitScrollScale }}
              className="flex flex-col items-center will-change-transform"
            >
              <motion.div
                onMouseEnter={() => setPortraitHovered(true)}
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative h-[clamp(256px,31vw,400px)] w-[clamp(256px,31vw,400px)] rounded-full"
              >
                {/* Directional Tilt-Reactive Crimson Glow (desktop hover only, strictly underneath portrait) */}
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: portraitHovered ? 1 : 0 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  style={{
                    x: glowOffsetX,
                    y: glowOffsetY,
                    background: activeLook.glow,
                  }}
                  className="pointer-events-none absolute -inset-10 z-0 hidden rounded-full blur-2xl md:block"
                />

                {/* Subtle counter-rotating hairline outer orbit */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
                  className="pointer-events-none absolute -inset-[22px] z-0 rounded-full border border-dashed border-[var(--accent-border)] opacity-50 will-change-transform"
                />

                {/* Thin precision glowing arc (drop-shadow on md+ only for smooth mobile FPS) */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
                  className="orbit-ring-glow pointer-events-none absolute -inset-[12px] z-0 rounded-full opacity-95"
                  style={{
                    padding: '3px',
                    background:
                      'conic-gradient(from 0deg, var(--accent) 0deg 112deg, transparent 112deg 220deg, var(--accent-border) 220deg 268deg, transparent 268deg 360deg)',
                    WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                  }}
                />

                <div className="relative z-10 h-full w-full overflow-hidden rounded-full bg-[#0b0b0e] shadow-[0_24px_70px_rgba(0,0,0,0.48)] ring-4 ring-[var(--chapter-home)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeLook.src}
                      src={activeLook.src}
                      alt="Umer Azmi portrait"
                      width={400}
                      height={400}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      initial={{ opacity: 0.15, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.15, scale: 0.96 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                {/* Floating Look Switcher (cross-fades portrait + diagonal sweep) */}
                <motion.button
                  type="button"
                  onClick={() => setPortraitMode((m) => (m === 'suit' ? 'coat' : 'suit'))}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Switch portrait style"
                  className="font-mono-code absolute top-5 right-1 z-20 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--surface-solid)] px-3 py-1.5 text-[0.7rem] font-semibold text-[var(--text)] shadow-[var(--shadow-md)] transition-colors hover:border-[var(--accent)]"
                >
                  <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                  <span>{activeLook.label}</span>
                </motion.button>
              </motion.div>

              <div className="mt-[-14px] flex items-center gap-2">
                <div className="font-mono-code relative z-20 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-solid)] px-3.5 py-1.5 text-xs text-[var(--text-muted)] shadow-[var(--shadow-md)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Mumbai, India</span>
                </div>
              </div>
            </motion.div>

            {/* Hero Editorial Content */}
            <motion.div
              style={{ y: contentScrollY }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              >
                <Tooltip content="Open to full-time & freelance collaborations">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] shadow-[var(--shadow-sm)]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
                    </span>
                    <span>Available for new projects</span>
                  </div>
                </Tooltip>
                <span className="font-mono-code hidden text-[0.68rem] uppercase tracking-[0.16em] text-[var(--text-subtle)] sm:inline">
                  {activeLook.tag}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display mb-3.5 pb-1 text-[clamp(2.35rem,4.3vw,3.65rem)] leading-[1.12] font-extrabold tracking-tight"
              >
                Hi, I&apos;m
                <br />
                <span className="text-[var(--accent)]">Umer Azmi</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="font-display mb-4 flex min-h-[2.6rem] flex-wrap items-center justify-center gap-2 text-[clamp(1.22rem,2.2vw,1.6rem)] font-bold lg:justify-start"
              >
                <span>I&apos;m {/^[aeiou]/i.test(ROLES[roleIdx]) ? 'an' : 'a'}</span>
                <span className="relative inline-flex py-1 text-[var(--accent)]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLES[roleIdx]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {ROLES[roleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mb-7 max-w-[52ch] text-base leading-relaxed text-[var(--text-muted)] sm:text-[1.03rem]"
              >
                Information Technology graduate skilled in Python, JavaScript, React, and SQL. I build clean, reliable web applications, automation tools, and data-driven software.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mb-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              >
                <motion.a
                  href="#contact"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="font-display group inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-5.5 text-sm font-bold text-[var(--accent-fg)] shadow-[0_6px_22px_var(--accent-glow)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Hire Me</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.a>

                <motion.a
                  href="#projects"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="font-display inline-flex h-11 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5.5 text-sm font-bold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                >
                  View Work
                </motion.a>

                <Tooltip content="Copy umer.azmi0@gmail.com">
                  <motion.button
                    type="button"
                    onClick={onCopyEmail}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="font-display inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border)] bg-transparent px-4 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                  >
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </motion.button>
                </Tooltip>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-wrap items-center justify-center gap-6 lg:justify-between"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  {[
                    { href: 'https://www.linkedin.com/in/umer-azmi-1181351a1/', label: 'LinkedIn', icon: Linkedin },
                    { href: 'https://github.com/UmerAzmi', label: 'GitHub', icon: Github },
                    { href: 'https://t.me/UmerAzmi', label: 'Telegram', icon: Send },
                    { href: 'https://www.instagram.com/umer.azmi', label: 'Instagram', icon: Instagram },
                  ].map((s) => (
                    <Tooltip key={s.label} content={s.label}>
                      <motion.a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.93 }}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                      >
                        <s.icon className="h-4 w-4" />
                      </motion.a>
                    </Tooltip>
                  ))}
                </div>

                {/* Industrial hardware waveform mark (LOOP inspiration) */}
                <IndustrialMark
                  variant="wave"
                  label="SCROLL TO EXPLORE"
                  className="hidden lg:inline-flex"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Minimal Scroll Down Cue */}
        <motion.a
          href="#highlights"
          style={{ opacity: cueOpacity }}
          aria-label="Scroll down to highlights"
          className="font-mono-code absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-muted)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] md:inline-flex"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.span>
        </motion.a>
      </section>

      {/* Highlights Band (spaced rounded cards) */}
      <div id="highlights" className="border-y border-[var(--border)] py-8">
        <div className="mx-auto max-w-[1220px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { label: 'Current Role', value: 'IT Project Coordinator' },
              { label: 'Organization', value: 'Bureau Veritas' },
              { label: 'Education', value: 'B.E. Information Tech' },
              { label: 'Primary Stack', value: 'Python, JS, React, SQL' },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-center shadow-[var(--shadow-sm)] transition-colors duration-200 hover:border-[var(--accent-border)] md:backdrop-blur-sm lg:text-left"
              >
                <div className="font-mono-code mb-1.5 text-[0.7rem] uppercase tracking-wider text-[var(--text-subtle)]">
                  {item.label}
                </div>
                <div className="font-display text-[0.95rem] font-bold text-[var(--text)]">
                  {item.value}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}
