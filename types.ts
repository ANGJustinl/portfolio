export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string; // e.g., "AI / UX", "System"
  description: string;
  tech: string[];
  link?: string;
  colorHex: string; // For the abstract color block
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  website: string;
}