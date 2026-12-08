export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  signInLabel: string;
  navItems: NavItem[];
}

/**
 * Central site configuration.
 * Update `brandName` here to rebrand the entire landing page.
 */
export const siteConfig: SiteConfig = {
  brandName: "Sorvant",
  tagline: "Regulatory compliance, under control.",
  // tagline: "See what matters. Stay in control.",
  description:
    "One intelligent platform to understand your regulatory obligations, manage compliance activities, and stay audit-ready. Built for organisations operating in Ghana's evolving regulatory landscape.",
  primaryCta: "Book a Demo",
  secondaryCta: "Explore the Platform",
  signInLabel: "Sign in",
  navItems: [
    { label: "Platform", href: "#platform" },
    { label: "Solutions", href: "#how-it-works" },
    { label: "Industries", href: "#industries" },
    { label: "Resources", href: "#ghana-context" },
    { label: "Pricing", href: "#pricing" },
  ],
};
