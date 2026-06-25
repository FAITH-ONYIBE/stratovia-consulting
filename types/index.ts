export interface Insight {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  readTime: string;
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  implementation: string;
  results: string;
  metrics: { label: string; value: string }[];
}

export interface Leader {
  id: string;
  name: string;
  title: string;
  bio: string;
  expertise: string[];
  experience: string;
  initials: string;
}

export interface Industry {
  id: string;
  name: string;
  overview: string;
  challenges: string[];
  approach: string;
  icon: string;
}

export interface Capability {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  icon: string;
}
