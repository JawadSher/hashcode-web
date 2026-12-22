export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  sectionId?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  icon:
    | "compass"
    | "bug"
    | "wrench"
    | "shield-check"
    | "file-diff"
    | "check-circle"
    | "layers"
    | "history";
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  kind: "local" | "inspect" | "runtime" | "approval" | "verify" | "report";
}

export interface OperatingModeInfo {
  id: "build" | "plan" | "explore" | "review";
  title: string;
  badge: string;
  summary: string;
  allowsWrites: boolean;
  allowsDestructive: boolean;
  executeScope: "all" | "safe" | "none";
  offeredToolsSummary: string;
  bestFor: string[];
  restrictions: string[];
  samplePrompt: string;
}

export interface TechItem {
  name: string;
  role: string;
  detail: string;
  url: string;
}

export interface TerminalStep {
  id: number;
  kind: "prompt" | "status" | "tool" | "finding" | "diff" | "approval" | "success" | "output";
  prefix?: string;
  text: string;
  meta?: string;
  delayMs: number;
}
