import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  Home,
  Briefcase,
  FolderGit2,
  Mail,
  Github,
  Linkedin,
  Copy,
} from 'lucide-react';
import { Tooltip } from './Tooltip';

interface DockIconProps {
  mouseX: MotionValue<number>;
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

function DockIcon({
  mouseX,
  label,
  href,
  external,
  onClick,
  children,
}: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [40, 56, 40]);
  const width = useSpring(widthSync, { mass: 0.12, stiffness: 200, damping: 16 });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      whileTap={{ scale: 0.9 }}
      className="flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
    >
      {children}
    </motion.div>
  );

  return (
    <Tooltip content={label} position="top">
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
        >
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} aria-label={label}>
          {inner}
        </button>
      )}
    </Tooltip>
  );
}

interface FloatingDockProps {
  visible: boolean;
  onCopyEmail: () => void;
}

export function FloatingDock({ visible, onCopyEmail }: FloatingDockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: visible ? 0 : 90, opacity: visible ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className="pointer-events-none fixed right-0 bottom-5 left-0 z-[850] hidden justify-center md:flex"
    >
      <div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex h-[58px] items-end gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] px-3.5 pb-2 shadow-[var(--shadow-lg)] backdrop-blur-xl"
      >
        <DockIcon mouseX={mouseX} label="Home" href="#home">
          <Home className="h-[18px] w-[18px]" />
        </DockIcon>
        <DockIcon mouseX={mouseX} label="Experience" href="#experience">
          <Briefcase className="h-[18px] w-[18px]" />
        </DockIcon>
        <DockIcon mouseX={mouseX} label="Projects" href="#projects">
          <FolderGit2 className="h-[18px] w-[18px]" />
        </DockIcon>
        <DockIcon mouseX={mouseX} label="Contact" href="#contact">
          <Mail className="h-[18px] w-[18px]" />
        </DockIcon>
        <div className="mx-0.5 mb-2 h-6 w-px bg-[var(--border-strong)]" />
        <DockIcon
          mouseX={mouseX}
          label="GitHub"
          href="https://github.com/UmerAzmi"
          external
        >
          <Github className="h-[18px] w-[18px]" />
        </DockIcon>
        <DockIcon
          mouseX={mouseX}
          label="LinkedIn"
          href="https://www.linkedin.com/in/umer-azmi-1181351a1/"
          external
        >
          <Linkedin className="h-[18px] w-[18px]" />
        </DockIcon>
        <DockIcon mouseX={mouseX} label="Copy Email" onClick={onCopyEmail}>
          <Copy className="h-[18px] w-[18px]" />
        </DockIcon>
      </div>
    </motion.div>
  );
}
