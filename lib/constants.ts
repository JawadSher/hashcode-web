import type { FeatureItem, OperatingModeInfo, TechItem, TerminalStep, WorkflowStep } from "@/types";

export const SITE = {
  name: "HashCode",
  wordmark: "#hashcode",
  version: "0.1.0",
  statusLabel: "Alpha",
  packageName: "hashcode-cli",
  license: "MIT",
  copyrightYear: 2026,
  siteUrl: "https://hashcode-cli.vercel.app",
  githubUrl: "https://github.com/JawadSher/HashCode",
  issuesUrl: "https://github.com/JawadSher/HashCode/issues",
  tagline: "Your AI Software Engineer. Right in Your Terminal.",
  description:
    "Open-source, terminal-first AI software engineer powered by Python, LangGraph, Groq, and Tavily. Investigate codebases, trace errors, approve targeted changes, and validate results.",
  defaultModel: "openai/gpt-oss-120b",
  pythonRequirement: "3.14+",
  registeredToolsCount: 29,
  buildOfferedToolsCount: 23,
} as const;

export const FEATURES: FeatureItem[] = [
  {
    id: "codebase-understanding",
    title: "Codebase Understanding",
    description:
      "Discovers languages, frameworks, package managers, Git status, project instructions (AGENTS.md, CLAUDE.md, README.md), and relevant symbols without dumping the entire repo.",
    tag: "Context",
    icon: "compass",
  },
  {
    id: "error-investigation",
    title: "Error Investigation",
    description:
      "Traces reported tracebacks and defects, reads the full target file, and identifies root causes before proposing a fix. Optional bounded Tavily research is opt-in only.",
    tag: "Diagnostics",
    icon: "bug",
  },
  {
    id: "dynamic-tool-calling",
    title: "Dynamic Tool Calling",
    description:
      "Runs a decoupled LLM tool-calling loop with JSON schema validation, 29 registered tools, bounded evidence caching, doom-loop safeguards, and parallel read-only calls.",
    tag: "Runtime",
    icon: "wrench",
  },
  {
    id: "human-in-the-loop",
    title: "Human-in-the-Loop Control",
    description:
      "Centralized permission engine evaluates every call as allow, ask, or deny—ignoring model risk hints. Enforces ask, auto, and readonly modes with inline diff approvals.",
    tag: "Permissions",
    icon: "shield-check",
  },
  {
    id: "targeted-editing",
    title: "Targeted Code Editing",
    description:
      "Applies exact text, line, insertion, and file-creation operations while preserving encoding, BOM, and line endings. Rejects symlink and directory-traversal escapes.",
    tag: "Safety",
    icon: "file-diff",
  },
  {
    id: "automated-validation",
    title: "Automated Validation",
    description:
      "Runs pre-write and post-write syntax checks, Black formatting, tests, and safe lint commands. Restores byte-exact contents on failure and stops at the retry limit.",
    tag: "Verification",
    icon: "check-circle",
  },
  {
    id: "context-management",
    title: "Token-Aware Context",
    description:
      "Assembles token-budgeted prompts with evidence-preserving compaction, structured JSON tool-output truncation, continuation hints, and zero-token local intent routing.",
    tag: "Efficiency",
    icon: "layers",
  },
  {
    id: "change-management",
    title: "Backups & Rollback",
    description:
      "Creates numbered backups before edits, tracks a session-scoped change journal with conflict-aware reverse rollback, and logs structured events to events.jsonl.",
    tag: "Recovery",
    icon: "history",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Local Intent Routing",
    description: "Casual greetings and general questions route directly to a lightweight reply with zero project scans or tool calls.",
    detail: "intent.py classifies conversation vs project locally before spending tokens.",
    kind: "local",
  },
  {
    step: "02",
    title: "Inspect Project",
    description: "Detects project layout, instructions, @file mentions, Git status, and relevant code symbols for your task.",
    detail: "Bounded retrieval keeps context focused instead of dumping the repository.",
    kind: "inspect",
  },
  {
    step: "03",
    title: "Investigate & Tool Loop",
    description: "Traces errors and runs the dynamic tool-calling runtime with schema checks, evidence caching, and cycle safeguards.",
    detail: "Answers with no file changes complete directly without extra approval prompts.",
    kind: "runtime",
  },
  {
    step: "04",
    title: "Approve Modifications",
    description: "In Build mode, HashCode presents targeted diffs and permission reasons so you approve or reject before files change.",
    detail: "Enforced by PermissionEngine & ApprovalManager across ask / auto / readonly.",
    kind: "approval",
  },
  {
    step: "05",
    title: "Apply & Validate",
    description: "Writes validated edits with backups, then runs syntax checks, tests, and safe verification commands.",
    detail: "Byte-exact restore on syntax failure; bounded retries prevent runaway loops.",
    kind: "verify",
  },
  {
    step: "06",
    title: "Evidence-Based Report",
    description: "Outputs a concise summary listing modified files, checks executed, validation status, and session events.",
    detail: "Structured append-only metadata written to events.jsonl without transcripts.",
    kind: "report",
  },
];

export const SAFETY_CONTROLS = [
  {
    title: "Centralized Permission Engine",
    description: "Every proposed tool call is evaluated independently as allow, ask, or deny. Model-supplied risk hints are ignored by design.",
  },
  {
    title: "Secret & Protected Path Denials",
    description: "Blocks reads and modifications to sensitive files (such as .env) and protected paths through explicit permission rules.",
  },
  {
    title: "Strict Workspace Boundaries",
    description: "Resolves target paths against the approved project root to prevent directory traversal and symlink/junction escapes.",
  },
  {
    title: "Explicit Human Approval",
    description: "Presents tool, target, arguments, risk category, and unified diff previews before applying edits or destructive actions.",
  },
  {
    title: "Backups & Reverse Rollback",
    description: "Creates numbered backups prior to edits and records a session-scoped change journal for conflict-aware rollback.",
  },
  {
    title: "Pre/Post-Write Validation",
    description: "Validates syntax before and after edits, restoring byte-exact contents immediately if a write fails validation.",
  },
] as const;

export const OPERATING_MODES: OperatingModeInfo[] = [
  {
    id: "build",
    title: "Build",
    badge: "Default · Read/Write",
    summary: "Implement features, investigate bugs, edit files, and run validation checks. All writes and commands stay subject to your permission policy and approval.",
    allowsWrites: true,
    allowsDestructive: true,
    executeScope: "all",
    offeredToolsSummary: "23 safe read, search, edit & validation tools offered by default (destructive & web tools stay unoffered)",
    bestFor: [
      "Fixing bugs after root-cause investigation",
      "Implementing scoped features across project files",
      "Applying targeted edits with syntax checks and tests",
    ],
    restrictions: [
      "Every write, destructive action, and command obeys permission policy",
      "Checks git status/diff first to preserve unrelated changes",
      "Never commits, pushes, or discards work without explicit authorization",
    ],
    samplePrompt: "Fix the failing date parser test in tests/test_parser.py and re-run pytest.",
  },
  {
    id: "plan",
    title: "Plan",
    badge: "Read-Only",
    summary: "Analyze a task and produce a concrete implementation plan detailing goals, relevant files, step-by-step changes, risks, and tests—without touching disk.",
    allowsWrites: false,
    allowsDestructive: false,
    executeScope: "none",
    offeredToolsSummary: "Read-only inspection, search, Git diff/log, and edit-preview metadata tools only",
    bestFor: [
      "Designing a refactor before modifying production code",
      "Mapping affected files, symbols, and edge cases",
      "Generating a reviewable step-by-step checklist",
    ],
    restrictions: [
      "File modifications are denied by the permission engine",
      "No shell command execution",
      "No destructive actions permitted",
    ],
    samplePrompt: "Plan how to split our monolith auth middleware into reusable validators.",
  },
  {
    id: "explore",
    title: "Explore",
    badge: "Strictly Read-Only",
    summary: "Understand an unfamiliar codebase, inspect directory structure, trace imports, and search symbols with zero risk of edits or command execution.",
    allowsWrites: false,
    allowsDestructive: false,
    executeScope: "none",
    offeredToolsSummary: "Safe read-only project, file, search, validation-read, and Git read tools",
    bestFor: [
      "Onboarding into an unfamiliar repository",
      "Tracing where a function or configuration is used",
      "Answering architectural questions safely",
    ],
    restrictions: [
      "Strictly read-only at both runtime and permission engine levels",
      "Cannot edit, create, or delete files",
      "Cannot execute shell commands",
    ],
    samplePrompt: "Explain how request routing connects the CLI to the graph nodes.",
  },
  {
    id: "review",
    title: "Review",
    badge: "Read-Only + Safe Checks",
    summary: "Inspect changed files and Git diffs to flag bugs, security issues, and missing tests. May run tests and safe validation commands without modifying code.",
    allowsWrites: false,
    allowsDestructive: false,
    executeScope: "safe",
    offeredToolsSummary: "Read-only tools plus run_tests and safe validation commands (linters, type checks, git diff/status)",
    bestFor: [
      "Reviewing local changes before opening a pull request",
      "Running tests/linters to verify correctness",
      "Identifying edge cases and missing test coverage",
    ],
    restrictions: [
      "No automatic file edits or fixes",
      "Only safe validation commands are allowed (no unrestricted shell)",
      "Destructive operations are blocked",
    ],
    samplePrompt: "Review the current git diff for potential bugs or missing tests.",
  },
];

export const TECH_STACK: TechItem[] = [
  {
    name: "Python 3.14+",
    role: "Core Runtime",
    detail: "Modern typed Python foundation for CLI, tooling, and agent execution.",
    url: "https://www.python.org/",
  },
  {
    name: "LangGraph",
    role: "Workflow Orchestration",
    detail: "Stateful graph workflow managing routing, inspection, approval, and validation.",
    url: "https://langchain-ai.github.io/langgraph/",
  },
  {
    name: "Groq",
    role: "LLM Inference",
    detail: "Streaming completions and native tool calling (default openai/gpt-oss-120b).",
    url: "https://groq.com/",
  },
  {
    name: "Tavily",
    role: "Opt-In Web Research",
    detail: "Bounded external research only when explicitly enabled via env flag.",
    url: "https://tavily.com/",
  },
  {
    name: "Pydantic",
    role: "Typed State Model",
    detail: "Strict AgentState schema with per-task vs session-scoped boundaries.",
    url: "https://docs.pydantic.dev/",
  },
  {
    name: "uv",
    role: "Packaging & CLI",
    detail: "Locked dependency management, wheel builds, and isolated tool environments.",
    url: "https://docs.astral.sh/uv/",
  },
];

export const TERMINAL_DEMO_STEPS: TerminalStep[] = [
  {
    id: 1,
    kind: "prompt",
    prefix: "┃ you",
    text: "Fix the KeyError when loading optional config overrides in src/app/settings.py",
    delayMs: 300,
  },
  {
    id: 2,
    kind: "status",
    prefix: "◆ router",
    text: "intent=project  mode=build  permission=ask  model=openai/gpt-oss-120b",
    delayMs: 420,
  },
  {
    id: 3,
    kind: "tool",
    prefix: "→ inspect",
    text: "get_project_structure() · git_status() · read_file(\"src/app/settings.py\")",
    meta: "3 read-only calls",
    delayMs: 650,
  },
  {
    id: 4,
    kind: "finding",
    prefix: "● analysis",
    text: "load_overrides() accesses raw[\"timeout\"] directly instead of raw.get(\"timeout\", DEFAULT_TIMEOUT).",
    delayMs: 700,
  },
  {
    id: 5,
    kind: "diff",
    prefix: "± diff",
    text: "- timeout = int(raw[\"timeout\"])\n+ timeout = int(raw.get(\"timeout\", DEFAULT_TIMEOUT))",
    meta: "src/app/settings.py:42",
    delayMs: 600,
  },
  {
    id: 6,
    kind: "approval",
    prefix: "┃ permission",
    text: "ASK · replace_text on src/app/settings.py (backup + syntax check enabled) → [y] Approve once",
    delayMs: 800,
  },
  {
    id: 7,
    kind: "success",
    prefix: "✓ validate",
    text: "syntax check passed · pytest tests/test_settings.py passed · backup saved",
    delayMs: 650,
  },
  {
    id: 8,
    kind: "output",
    prefix: "▣ report",
    text: "Updated 1 file (src/app/settings.py). All targeted checks passed. Logged to events.jsonl.",
    delayMs: 500,
  },
];

export const SOURCE_SETUP_COMMANDS = {
  clone: `git clone https://github.com/JawadSher/HashCode.git\ncd HashCode`,
  sync: `uv sync`,
  env: `cp .env.example .env`,
  setup: `uv run hashcode setup`,
  run: `uv run python main.py`,
} as const;
