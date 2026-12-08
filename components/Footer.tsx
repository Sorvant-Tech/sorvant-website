"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  onOpenDemo: () => void;
  onOpenSignIn: () => void;
}

export function Footer({ onOpenDemo, onOpenSignIn }: FooterProps) {
  return (
    <>
      {/* Enterprise CTA / Pricing Inquiry Section */}
      <section
        id="pricing"
        className="border-b border-border bg-surface-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border bg-surface p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
                Enterprise Deployment
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Bring regulatory compliance under one operating system.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-body">
                Pricing is structured around your legal entities, applicable regulatory
                content packs, and compliance team size. Speak with our team for a tailored
                assessment.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent ps-6 pe-[22px] text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
              >
                <span>{siteConfig.primaryCta}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-0.5"
                />
              </button>
              <button
                type="button"
                onClick={onOpenSignIn}
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-surface px-6 text-sm font-medium text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-surface-subtle motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
              >
                {siteConfig.signInLabel}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Navy Enterprise Footer */}
      <footer className="bg-surface-navy text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandLogo variant="dark" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Enterprise regulatory compliance management for organisations operating in
                Ghana&apos;s regulated industries.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Platform
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a href="#platform" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Regulatory Library
                    </a>
                  </li>
                  <li>
                    <a href="#platform" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Obligation Register
                    </a>
                  </li>
                  <li>
                    <a href="#platform" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Evidence Management
                    </a>
                  </li>
                  <li>
                    <a href="#how-it-works" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Workflow
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Coverage
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a href="#industries" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Financial Services
                    </a>
                  </li>
                  <li>
                    <a href="#industries" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Telecoms &amp; ICT
                    </a>
                  </li>
                  <li>
                    <a href="#industries" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Energy &amp; Utilities
                    </a>
                  </li>
                  <li>
                    <a href="#ghana-context" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Ghana Regulators
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Access
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={onOpenDemo}
                      className="text-left text-slate-400 transition-colors duration-150 hover:text-white"
                    >
                      Book a Demo
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenSignIn}
                      className="text-left text-slate-400 transition-colors duration-150 hover:text-white"
                    >
                      Workspace Sign In
                    </button>
                  </li>
                  <li>
                    <a href="#pricing" className="text-slate-400 transition-colors duration-150 hover:text-white">
                      Enterprise Pricing
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              &copy; 2026 {siteConfig.brandName}. Built for Ghana&apos;s
              regulatory environment.
            </p>
            <p>
              Illustrative product preview. Regulatory applicability depends on your
              organisation&apos;s licences and operations.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
