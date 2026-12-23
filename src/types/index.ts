export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: "Mobile Apps" | "Laravel" | "AI Automation" | "Full Stack" | "SaaS" | "WordPress";
  results: string;
  country?: string;
  github?: string;
  demo?: string;
  /** App icon shown over the cover image. */
  icon?: string;
  /** Platforms the app ships on, shown as chips on the cover. */
  platforms?: ("Android" | "iOS")[];
  playStore?: string;
  appStore?: string;
  website?: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
  category: string;
}

export interface Service {
  title: string;
  /** The business pain point this service solves */
  problem: string;
  description: string;
  price: string;
  hourlyRate: string;
  timeline: string;
  features: string[];
}
