import { Hero } from "@/components/sections/hero";
import { TerminalDemo } from "@/components/sections/terminal-demo";
import { FeaturesSection } from "@/components/sections/features";
import { WorkflowSection } from "@/components/sections/workflow";
import { SafetySection } from "@/components/sections/safety";
import { OperatingModesSection } from "@/components/sections/operating-modes";
import { TechStackSection } from "@/components/sections/tech-stack";
import { InstallationSection } from "@/components/sections/installation";
import { OpenSourceSection } from "@/components/sections/open-source";
import { FinalCta } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TerminalDemo />
      <FeaturesSection />
      <WorkflowSection />
      <SafetySection />
      <OperatingModesSection />
      <TechStackSection />
      <InstallationSection />
      <OpenSourceSection />
      <FinalCta />
    </>
  );
}
