export interface Link {
  label: string;
  value: string;
}

export type CoverColor = "pink" | "blue" | "white" | "black";

export interface Project {
  title: string;
  description: string;
  used: string[];
  links: Link[];
  type: string;
  /** Optional presentation fields. Sensible defaults are derived when missing. */
  name?: string;
  slug?: string;
  tagline?: string;
  highlights?: string[];
  cover?: CoverColor;
  /** Optional screenshot, a path inside /public. Shown only when set. */
  screenshot?: string;
}

export interface Role {
  jobTitle: string;
  companyName: string;
  jobLocation: string;
  dates: { from: string; to: string };
  description: string[];
}

export interface SkillGroup {
  category: string;
  items: string[][];
}

export interface Portfolio {
  name: { firstName: string; lastName: string };
  role: string;
  hero: {
    headline: string[];
    subline: string;
    stats: { value: string; label: string }[];
  };
  contact: { address: string; email: string; phone: string };
  links: Link[];
  /** File name inside /public. */
  resume: string;
  professionalSummary: string;
  skills: SkillGroup[];
  workHistory: Role[];
  projects: Project[];
  qualifications: unknown[];
}
