export type NodeKind =
  | "client"
  | "frontend"
  | "backend"
  | "database"
  | "cache"
  | "ai"
  | "cloud"
  | "external-service"
  | "notification";
export interface ArchitectureNode {
  id: string;
  label: string;
  kind: NodeKind;
  description: string;
  x: number;
  y: number;
}
export interface ArchitectureConnection {
  from: string;
  to: string;
}
export interface Architecture {
  nodes: ArchitectureNode[];
  connections: ArchitectureConnection[];
}
export interface CaseSection {
  title: string;
  body: string;
  points?: string[];
  subsections?: { title: string; body?: string; points?: string[] }[];
}
export interface Project {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  heroHeadline?: string;
  role?: string;
  timeline?: string;
  scope?: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  capabilities: string[];
  status: string;
  disclosure: string;
  architecture: Architecture;
  sections: CaseSection[];
  visual: "clinic" | "operations" | "intelligence" | "hyperlocal";
  liveUrl: string | null;
  githubUrl: string | null;
  metrics: { label: string; value: string; source: string }[];
  results: string;
}
