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
}
export interface Project {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  capabilities: string[];
  status: "Concept study";
  disclosure: string;
  architecture: Architecture;
  sections: CaseSection[];
  visual: "clinic" | "operations" | "intelligence";
  liveUrl: string | null;
  githubUrl: string | null;
  metrics: { label: string; value: string; source: string }[];
  results: string;
}
