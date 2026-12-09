"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { CheckCircle, X } from "@phosphor-icons/react";
import { siteConfig } from "@/config/site";

interface DemoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const INDUSTRIES = [
  "Financial Services (Banking, PSP, Fintech, Insurance)",
  "Telecommunications & ICT",
  "Healthcare & Pharmaceuticals",
  "Energy & Utilities",
  "Mining & Extractives",
  "Manufacturing, Logistics & Other",
];

export function DemoDialog({ open, onOpenChange }: DemoDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [notes, setNotes] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose(nextOpen: boolean) {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => setSubmitted(false), 200);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-backdrop/60 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface p-6 shadow-xl transition-[transform,opacity] duration-150 ease-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-safe:data-[starting-style]:scale-95 motion-safe:data-[ending-style]:scale-95 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="type-dialog-title text-foreground">
                Book a {siteConfig.brandName} walkthrough
              </Dialog.Title>
              <Dialog.Description className="mt-1.5 text-sm leading-relaxed text-muted">
                We will walk your team through Sorvant using your sector’s regulators.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close dialog"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
            >
              <X size={16} aria-hidden="true" />
            </Dialog.Close>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-lg border border-border bg-surface-subtle p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-text">
                <CheckCircle size={22} weight="fill" aria-hidden="true" />
              </div>
              <h3 className="type-card-heading mt-3 text-foreground">
                Demo request received
              </h3>
              <p className="mt-1.5 text-sm text-body">
                Thank you, {fullName || "there"}. We will email{" "}
                <span className="font-medium text-foreground">
                  {email || "your work email"}
                </span>{" "}
                to arrange a walkthrough for{" "}
                <span className="font-medium text-foreground">
                  {organisation || "your organisation"}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => handleClose(false)}
                className="mt-5 inline-flex h-9 items-center justify-center rounded-md bg-ink px-4 text-sm font-medium text-ink-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-ink-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-full-name"
                    className="block text-xs font-medium text-body"
                  >
                    Full name
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ama Mensah"
                    className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm placeholder:text-faint focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-work-email"
                    className="block text-xs font-medium text-body"
                  >
                    Work email
                  </label>
                  <input
                    id="demo-work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ama@organisation.com.gh"
                    className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm placeholder:text-faint focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

                <div>
                  <label
                    htmlFor="demo-organisation"
                    className="block text-xs font-medium text-body"
                  >
                    Organisation name
                  </label>
                  <input
                    id="demo-organisation"
                    type="text"
                    required
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="AccraPay Financial Services Ltd"
                    className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm placeholder:text-faint focus:border-accent focus:outline-none"
                  />
                </div>

              <div>
                <label
                  htmlFor="demo-industry"
                  className="block text-xs font-medium text-body"
                >
                  Primary industry
                </label>
                <select
                  id="demo-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm focus:border-accent focus:outline-none"
                >
                  {INDUSTRIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-xs font-medium text-body"
                >
                  Key regulators or compliance priorities (optional)
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. BoG directives, DPC registration, audit evidence tracking"
                  className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm placeholder:text-faint focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Dialog.Close className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-surface px-4 text-sm font-medium text-body transition-[transform,background-color] duration-150 ease-out hover:bg-surface-subtle motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]">
                  Cancel
                </Dialog.Close>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]"
                >
                  Request Demo
                </button>
              </div>
            </form>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
