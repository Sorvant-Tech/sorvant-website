"use client";

import { ArrowRightIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { siteConfig } from "@/config/site";
import { DashboardMockup } from "./DashboardMockup";

interface HeroSectionProps {
  onOpenDemo: () => void;
}

export function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const taglineSplitIndex = siteConfig.tagline.search(/,|\.\s/);
  const taglineLead =
    taglineSplitIndex >= 0
      ? siteConfig.tagline.slice(0, taglineSplitIndex + 1)
      : siteConfig.tagline;
  const taglineContinuation =
    taglineSplitIndex >= 0
      ? siteConfig.tagline.slice(taglineSplitIndex + 1).trim()
      : "";

  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-14 pb-20 sm:pt-20 sm:pb-24">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-grid-slate pointer-events-none absolute inset-x-0 top-0 h-120 opacity-50 mask-[radial-gradient(ellipse_65%_55%_at_50%_0%,black,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full text-center">
          <div className="animate-stagger-enter inline-flex items-center gap-2 rounded-full border border-border bg-surface-subtle px-3.5 py-1 text-xs font-medium text-body">
            <ShieldCheckIcon
              size={14}
              weight="fill"
              className="text-accent-text"
              aria-hidden="true"
            />
            <span>For regulated organisations in Ghana: banks, telcos, energy, mining, and more.</span>
          </div>

          <h1
            className="animate-stagger-enter mt-6 text-balance text-4xl leading-[1.12] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
            style={{ animationDelay: "100ms" }}
          >
            <span className="text-foreground">{taglineLead}</span>{" "}
            <span className="text-muted">{taglineContinuation}</span>
          </h1>

          <div
            className="animate-stagger-enter"
            style={{ animationDelay: "200ms" }}
          >
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent ps-6 pe-5.5 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent] sm:w-auto"
              >
                <span>{siteConfig.primaryCta}</span>
                <ArrowRightIcon
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-0.5"
                />
              </button>
              <a
                href="#platform"
                className="inline-flex h-11 w-full items-center justify-center rounded-md border border-border bg-surface px-6 text-sm font-medium text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-surface-subtle motion-safe:active:scale-[0.96] [-webkit-tap-highlight-color:transparent] sm:w-auto"
              >
                {siteConfig.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Product Dashboard Mockup */}
        <div
          className="animate-stagger-enter mt-12 sm:mt-16"
          style={{ animationDelay: "300ms" }}
        >
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
