import type { NavItem } from "@/types";
import { SITE } from "./constants";

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features", sectionId: "features" },
  { label: "How It Works", href: "/how-it-works", sectionId: "how-it-works" },
  { label: "Safety", href: "/#safety", sectionId: "safety" },
  { label: "Modes", href: "/#modes", sectionId: "modes" },
  { label: "Install", href: "/getting-started", sectionId: "install" },
  { label: "Docs", href: "/docs" },
  { label: "GitHub", href: SITE.githubUrl, external: true },
];

export const FOOTER_NAV = {
  product: [
    { label: "Overview", href: "/" },
    { label: "Features", href: "/features" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Getting Started", href: "/getting-started" },
  ],
  resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Architecture Docs", href: `${SITE.githubUrl}/blob/main/docs/architecture.md`, external: true },
    { label: "GitHub Repository", href: SITE.githubUrl, external: true },
    { label: "MIT License", href: `${SITE.githubUrl}/blob/main/LICENSE`, external: true },
  ],
} as const;
