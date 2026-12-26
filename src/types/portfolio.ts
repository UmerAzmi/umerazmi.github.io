export interface SkillItem {
  name: string;
  logo: string;
}

export type SkillCategoryKey =
  | 'programming_languages'
  | 'libraries'
  | 'databases'
  | 'web_technologies'
  | 'data_tools'
  | 'version_control'
  | 'ai_tools';

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
  grade?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export type ProjectStatus = 'live' | 'in development' | 'personal' | 'completed';

export interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  link: string | null;
  image: string | null;
  video: string | null;
  status: ProjectStatus;
  linkLabel?: string;
  year?: string | number | null;
}

export interface PortfolioData {
  projects: ProjectItem[];
  skills: Record<string, SkillItem[]>;
  education: EducationItem[];
  experience: ExperienceItem[];
}

export type ThemeMode = 'dark' | 'light';

export interface ToastMessage {
  id: string;
  text: string;
  variant?: 'default' | 'success' | 'error';
}
