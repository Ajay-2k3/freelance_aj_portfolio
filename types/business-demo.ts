export type IndustryIconName =
  | "tooth"
  | "dumbbell"
  | "sparkles"
  | "utensils"
  | "calendar"
  | "person"
  | "website"
  | "database"
  | "dashboard"
  | "notification"
  | "membership"
  | "form";
export type BusinessDemo = {
  slug: string;
  title: string;
  shortTitle: string;
  industry: string;
  industryId: string;
  industryLabel: string;
  status: "Demo Build";
  category: "Business Website Demo";
  tone: "clinical" | "energetic" | "neutral";
  icon: IndustryIconName;
  summary: string;
  businessGoal: string;
  problem: string;
  audience: string[];
  designedAround: string[];
  features: { label: string; icon: IndustryIconName }[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  desktopImage: string;
  mobileImage: string;
  screens: { image: string; title: string; description: string }[];
  previewNote: string;
  uxStrategy: string;
  structure: string[];
  design: string;
  development: string;
  responsive: string;
  implementationNote: string;
  journeyTitle: string;
  journeySummary: string;
  journey: { label: string; icon: IndustryIconName }[];
  architecture?: { label: string; icon: IndustryIconName }[];
  traditionalFlow: string[];
  digitalFlow: string[];
};
