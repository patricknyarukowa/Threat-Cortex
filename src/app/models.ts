// Types mirroring what scripts/build-graph.ts writes into public/data/graph.json.

export interface Section {
  id: string;
  title: string;
  order: number;
  color: string;
}

export interface LabRef {
  name: string;
  url: string;
}

export interface Reference {
  name: string;
  url: string;
}

export interface GraphNode {
  id: string; // kebab-case slug
  name: string;
  section: string;
  description: string;
  degree: number;
  aliases: string[];
  tools: string[];
  labs: LabRef[];
  references: Reference[];
  html: string;
  notesHtml: string | null;
}

export interface GraphLink {
  source: string;
  target: string;
}

export interface PathItem {
  id: string;
  title: string;
  description: string;
  steps: string[];
}

export interface Graph {
  sections: Section[];
  nodes: GraphNode[];
  links: GraphLink[];
  paths: PathItem[];
}
