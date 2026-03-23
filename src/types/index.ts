export interface Project {
  title: string;
  slug: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  date: string;
}

export interface BlogPostMeta {
  title: string;
  slug: string;
  date: string;
  description: string;
  tags: string[];
  published: boolean;
  readingTime: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}
