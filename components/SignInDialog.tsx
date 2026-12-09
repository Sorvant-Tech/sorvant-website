"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { LockKey, X } from "@phosphor-icons/react";
import { siteConfig } from "@/config/site";

interface SignInDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignInDialog({ open, onOpenChange }: SignInDialogProps) {
  const [email, setEmail] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [notice, setNotice] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setNotice(true);
  }

  function handleClose(nextOpen: boolean) {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => setNotice(false), 200);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-backdrop/60 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface p-6 shadow-xl transition-[transform,opacity] duration-150 ease-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-safe:data-[starting-style]:scale-95 motion-safe:data-[ending-style]:scale-95 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface-subtle text-foreground">
                <LockKey size={16} aria-hidden="true" />
              </span>
              <div>
                <Dialog.Title className="type-dialog-title text-foreground">
                  Sign in to {siteConfig.brandName}
                </Dialog.Title>
                <Dialog.Description className="text-xs leading-relaxed text-muted">
                  Access your organisation’s compliance workspace
                </Dialog.Description>
              </div>
            </div>
            <Dialog.Close
              aria-label="Close sign in dialog"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
            >
              <X size={16} aria-hidden="true" />
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="signin-workspace"
                className="block text-xs font-medium text-body"
              >
                Workspace identifier
              </label>
              <input
                id="signin-workspace"
                type="text"
                required
                value={workspace}
                onChange={(e) => setWorkspace(e.target.value)}
                placeholder="accrapay-gh"
                className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm placeholder:text-faint focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="signin-email"
                className="block text-xs font-medium text-body"
              >
                Work email
              </label>
              <input
                id="signin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="compliance@organisation.com.gh"
                className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm placeholder:text-faint focus:border-accent focus:outline-none"
              />
            </div>

            {notice && (
              <p
                role="status"
                className="rounded-md border border-border bg-surface-subtle px-3 py-2 text-xs leading-relaxed text-body"
              >
                Sign-in with your workspace SSO is available for customers already set up with Sorvant. Use{" "}
                <span className="font-medium text-foreground">Book a Demo</span> to request access.
              </p>
            )}

            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-ink px-4 text-sm font-medium text-ink-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-ink-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
            >
              Continue with SSO
            </button>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
