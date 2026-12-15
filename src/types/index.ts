export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  description: string;
  technologies: string[];
  image?: string;
  details?: {
    overview: string[];
    challenges?: string[];
    results?: string[];
    features?: string[];
    demoUrl?: string;
    githubUrl?: string;
  };
}

export interface CareerPosition {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface NavigationItem {
  name: string;
  href: string;
}
