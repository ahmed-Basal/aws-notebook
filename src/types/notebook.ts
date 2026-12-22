export type FontMode = "notebook" | "clean" | "hand";

export type NodeColor =
  | "yellow"
  | "blue"
  | "green"
  | "rose"
  | "purple"
  | "orange"
  | "slate";

export type NodeShape = "box" | "pill" | "ellipse" | "diamond";

export interface MindMapNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number; // center X in viewBox (0..820)
  y: number; // center Y in viewBox (0..height)
  w: number;
  h: number;
  shape?: NodeShape;
  color: NodeColor;
  isLtr?: boolean;
  details: string;
  extraTip?: string;
  realExample?: string;
}

export interface MindMapEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  bidirectional?: boolean;
  curveOffset?: number;
}

export interface MindMapData {
  title: string;
  subtitle: string;
  height: number;
  nodes: MindMapNode[];
  edges: MindMapEdge[];
}

export interface HandwrittenNoteItem {
  term: string;
  arabicNote: string;
  highlight?: "yellow" | "mint" | "rose" | "sky";
  subItems?: string[];
  tag?: string;
}

export interface GlossaryItem {
  term: string;
  fullName?: string;
  arabicMeaning: string;
  quickExample: string;
  noteFromPaper?: string;
}

export interface DeepDiveItem {
  title: string;
  explanation: string;
  analogy?: string;
  warning?: string;
}

export interface ComparisonSide {
  tabLabel: string;
  badge: string;
  title: string;
  scenario: string;
  howItWorks: string[];
  pros: string[];
  cons: string[];
  whenToChoose: string;
}

export interface ConceptComparison {
  title: string;
  subtitle: string;
  left: ComparisonSide;
  right: ComparisonSide;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tag?: string;
}

export interface InterviewQuestion {
  question: string;
  level: "Junior" | "Mid" | "Senior / Trap";
  shortAnswer: string;
  keyPoints: string[];
}

export interface ChapterPage {
  id: string;
  pageNumber: number;
  sheetRef: string; // e.g. "ورقة 1 + 6"
  tabLabel: string;
  tabColor: string;
  tabTextColor: string;
  badge: string;
  title: string;
  subtitle: string;
  penHighlightQuote: string;
  /** Layer 1: 100% of the user's exact handwritten notes preserved here */
  myNotes: HandwrittenNoteItem[];
  stickyWarning?: {
    title: string;
    body: string;
  };
  /** Layer 2: Every English term in this chapter + simple Arabic meaning + example */
  glossary: GlossaryItem[];
  /** Interactive Excalidraw-style SVG Mind Map */
  mindMap: MindMapData;
  /** Optional secondary visual SVG diagram */
  extraDiagram?: MindMapData;
  /** Layer 3: Full conceptual context & deep-dives */
  deepDives: DeepDiveItem[];
  /** Dynamic 2-tab real-world comparison (X vs Y) — zero code/CLI */
  comparison: ConceptComparison;
  /** Interactive AWS CLF-C02 style MCQ quiz */
  quizQuestions: QuizQuestion[];
  /** Interview questions & model answers */
  interviewQuestions: InterviewQuestion[];
}
