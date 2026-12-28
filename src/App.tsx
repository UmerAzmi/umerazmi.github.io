import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { PortfolioData, ThemeMode, ToastMessage } from './types/portfolio';
import { assetUrl, copyToClipboard } from './lib/utils';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Skills } from './components/sections/Skills';
import {
  ExperienceSection,
  EducationSection,
} from './components/sections/TimelineSection';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { ToastRegion } from './components/ui/ToastRegion';
import { ChapterBackdrop } from './components/ui/ChapterBackdrop';

const EMAIL = 'umer.azmi0@gmail.com';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  );
  const [activeSection, setActiveSection] = useState('home');
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback(
    (text: string, variant: ToastMessage['variant'] = 'default') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, text, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    },
    []
  );

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyToClipboard(EMAIL);
    notify(ok ? `Copied ${EMAIL} to clipboard` : 'Could not copy email', ok ? 'success' : 'error');
  }, [notify]);

  const applyTheme = useCallback((next: ThemeMode) => {
    setTheme(next);
    if (next === 'light') {
      document.documentElement.dataset.theme = 'light';
    } else {
      delete document.documentElement.dataset.theme;
    }
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }, []);

  const handleToggleTheme = useCallback(
    (next: ThemeMode, coords: { x: number; y: number }) => {
      const radius = Math.hypot(
        Math.max(coords.x, window.innerWidth - coords.x),
        Math.max(coords.y, window.innerHeight - coords.y)
      );
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--theme-x', `${coords.x}px`);
      rootStyle.setProperty('--theme-y', `${coords.y}px`);
      rootStyle.setProperty('--theme-r', `${radius}px`);

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => void;
      };

      if (doc.startViewTransition && !reduced) {
        doc.startViewTransition(() => applyTheme(next));
      } else {
        applyTheme(next);
      }

      notify(`Switched to ${next} theme`);
    },
    [applyTheme, notify]
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(assetUrl('data.json'));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: PortfolioData = await res.json();
      setData(json);
    } catch (err) {
      console.error('Failed to load data.json:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    let metrics = sections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
    let docHeight = document.documentElement.scrollHeight;
    let rafId = 0;

    const measure = () => {
      metrics = sections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
      docHeight = document.documentElement.scrollHeight;
    };

    const updateActive = () => {
      rafId = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = docHeight - vh;
      const nearBottom = maxScroll > 0 && vh + y >= docHeight - 100;

      if (nearBottom && metrics.length) {
        setActiveSection(metrics[metrics.length - 1].id);
        return;
      }

      let current = metrics[0]?.id || 'home';
      const triggerY = y + Math.min(260, vh * 0.32);
      for (const m of metrics) {
        if (triggerY >= m.top) {
          current = m.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(document.body);

    measure();
    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <ChapterBackdrop activeSection={activeSection} />

      <a
        href="#main"
        className="fixed -top-24 left-4 z-[2000] rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-[top] focus:top-4"
      >
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={handleCopyEmail}
      />

      <main id="main">
        <Hero onCopyEmail={handleCopyEmail} />
        <Services />
        <Skills
          skills={data?.skills}
          loading={loading}
          error={error}
          onRetry={loadData}
        />
        <ExperienceSection
          items={data?.experience}
          loading={loading}
          error={error}
          onRetry={loadData}
        />
        <EducationSection
          items={data?.education}
          loading={loading}
          error={error}
          onRetry={loadData}
        />
        <Projects
          projects={data?.projects}
          loading={loading}
          error={error}
          onRetry={loadData}
        />
        <Contact onCopyEmail={handleCopyEmail} onNotify={notify} />
      </main>

      <Footer />
      <ToastRegion toasts={toasts} />
    </MotionConfig>
  );
}
export default App;
