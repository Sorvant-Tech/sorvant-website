"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenSignIn: () => void;
}

export function Navbar({ onOpenDemo, onOpenSignIn }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="shrink-0 focus-visible:rounded-md">
          <BrandLogo />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-body transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium text-body transition-[transform,background-color,color] duration-150 ease-out hover:bg-surface-subtle hover:text-foreground motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
          >
            {siteConfig.signInLabel}
          </button>
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
          >
            {siteConfig.primaryCta}
          </button>
        </div>

        {/* Accessible mobile drawer powered by Base UI Dialog */}
        <div className="md:hidden">
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-surface-subtle"
            >
              <ListIcon size={20} aria-hidden="true" />
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-50 bg-backdrop/50 backdrop-blur-[1px] transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0" />
              <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col overflow-y-auto overscroll-contain border-l border-border bg-surface p-6 shadow-xl transition-[transform,opacity] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:translate-x-full motion-safe:data-ending-style:translate-x-full">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <Dialog.Title className="sr-only">
                    Navigation Menu
                  </Dialog.Title>
                  <BrandLogo />
                  <Dialog.Close
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-body hover:bg-surface-subtle"
                  >
                    <XIcon size={18} aria-hidden="true" />
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                  {siteConfig.navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-3 py-2.5 text-base font-medium text-body transition-colors hover:bg-surface-subtle hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col gap-2.5 border-t border-border pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenSignIn();
                    }}
                    className="inline-flex h-10 w-full items-center justify-center rounded-md border border-border bg-surface px-4 text-sm font-medium text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-surface-subtle motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
                  >
                    {siteConfig.signInLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenDemo();
                    }}
                    className="inline-flex h-10 w-full items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
                  >
                    {siteConfig.primaryCta}
                  </button>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
