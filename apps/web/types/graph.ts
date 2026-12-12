export interface FormulaInfo {
  equation: string;
  variables: { symbol: string; meaning: string }[];
}

export interface ConceptNode {
  id: string;
  label: string;
  summary: string;
  isCore: boolean;              // 20% core node that provides 80% understanding
  importance: number;          // 0.0 to 1.0 (determines visual prominence and size)
  impactScore?: number;        // 0 to 100 (e.g. 94)
  coverage?: string;           // e.g. "≈ 7%" or "≈ 22% Coverage"
  depth: number;               // 0 = root, 1 = major branch, 2 = subconcept...
  isLeaf: boolean;             // true if atomic/fundamental
  isBedrock?: boolean;         // true if fundamental first principle
  formula?: FormulaInfo;       // e.g. F = ma
  relatedConcepts?: string[];  // e.g. ["Inertia", "Force", "Acceleration", "Momentum"]
  outerSupporting?: { id: string; label: string; summary?: string }[]; // outer orbit nodes
  children: ConceptNode[];
}

export interface ConceptGraphData {
  id: string;
  topicId: string;
  rootNode: ConceptNode;
  isAIDraft: boolean;
  generatedAt: string;
}

export interface BreadcrumbItem {
  id: string;
  label: string;
}
