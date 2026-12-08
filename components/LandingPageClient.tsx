"use client";

import { useEffect, useState } from "react";
import { AiIntelligenceSection } from "./AiIntelligenceSection";
import { DemoDialog } from "./DemoDialog";
import { Footer } from "./Footer";
import { GhanaRegulatoryContext } from "./GhanaRegulatoryContext";
import { HeroSection } from "./HeroSection";
import { HowItWorks } from "./HowItWorks";
import { IndustrySolutions } from "./IndustrySolutions";
import { Navbar } from "./Navbar";
import { PlatformOverview } from "./PlatformOverview";
import { ProblemSection } from "./ProblemSection";
import { SignInDialog } from "./SignInDialog";
import { ValueStrip } from "./ValueStrip";

export function LandingPageClient() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);

  // Suppress color transitions during OS theme switches so colors don't smear
  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const style = document.createElement("style");
      style.append(
        document.createTextNode(
          "*,*::before,*::after{transition:none !important}",
        ),
      );
      document.head.append(style);
      void document.body.offsetHeight;
      requestAnimationFrame(() => style.remove());
    };
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar
        onOpenDemo={() => setDemoOpen(true)}
        onOpenSignIn={() => setSignInOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenDemo={() => setDemoOpen(true)} />
        <ValueStrip />
        <ProblemSection />
        <PlatformOverview />
        <HowItWorks />
        <IndustrySolutions />
        <GhanaRegulatoryContext />
        <AiIntelligenceSection />
      </main>

      <Footer
        onOpenDemo={() => setDemoOpen(true)}
        onOpenSignIn={() => setSignInOpen(true)}
      />

      <DemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
      <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
    </div>
  );
}
