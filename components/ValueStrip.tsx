import {
  ApplicabilityIllustration,
  CentralisedIllustration,
  EvidenceIllustration,
  WorkflowIllustration,
} from "./iso/IsoFigures";

/**
 * The section directly under the hero / live demo.
 *
 * Formerly a four-item strip, this is now a full editorial section in the
 * spirit of Linear's "A new species of product tool": a manifesto heading,
 * numbered figures separated by hairlines (not cards), and one large
 * illustration per capability that depicts what the capability means.
 *
 * Figure titles state plainly what each capability does:
 *   1. All your regulators in one library
 *   2. Only the obligations that apply to you
 *   3. Every obligation has an owner and a due date
 *   4. Evidence filed against the obligation it proves
 *
 * Illustrations are isometric technical drawings (components/iso/)
 * computed from world coordinates and shaded by role from the site's
 * colour tokens, so they follow the OS light/dark scheme automatically.
 * The only motion is a slow pulse travelling along each connector so the
 * direction of flow reads at a glance, plus a soft ring at each
 * destination; both are pure CSS and render nothing under reduced motion.
 */

const FIGURES = [
  {
    figure: "Fig. 01",
    title: "All your regulators in one library",
    description:
      "Directives, circulars, and guidelines from every regulator that oversees you sit in one searchable library. Each entry links back to the source document it came from.",
    Illustration: CentralisedIllustration,
  },
  {
    figure: "Fig. 02",
    title: "Only the obligations that apply to you",
    description:
      "A requirement becomes your obligation only when it applies to your licences, entities, and activities. Sorvant checks it against your profile first, so requirements that do not apply stay out.",
    Illustration: ApplicabilityIllustration,
  },
  {
    figure: "Fig. 03",
    title: "Every obligation has an owner and a due date",
    description:
      "Each obligation becomes a task with a named owner, a due date, and a reviewer. Your team works from one queue instead of hunting through inboxes and spreadsheets.",
    Illustration: WorkflowIllustration,
  },
  {
    figure: "Fig. 04",
    title: "Evidence filed against the obligation it proves",
    description:
      "Policies, logs, and attestations are filed against the obligation they support, with a date and a reviewer. On audit day you export the file instead of assembling it from scratch.",
    Illustration: EvidenceIllustration,
  },
] as const;

export function ValueStrip() {
  return (
    <section
      aria-labelledby="value-strip-heading"
      className="border-b border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Manifesto heading — the muted continuation is demoted to a
            paragraph below it so the heading stays to two lines on mobile. */}
        <div className="w-full">
          <p className="type-eyebrow text-accent-text">
            Why Sorvant
          </p>
          <h2
            id="value-strip-heading"
            className="type-section-heading mt-4 text-foreground"
          >
            Every regulation in one place.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-body text-pretty">
            Sorvant turns directives from BoG, SEC, NCA, DPC, CSA, and other
            Ghanaian regulators into the obligations, tasks, and evidence your
            team has to produce.
          </p>
        </div>

        <ol className="mt-16 sm:mt-20">
          {FIGURES.map(({ figure, title, description, Illustration }) => (
            <li
              key={title}
              className="grid items-center gap-10 border-t border-border py-12 last:border-b sm:py-14 lg:grid-cols-12 lg:gap-0"
            >
              {/* Text rail */}
              <div className="lg:col-span-4 lg:pr-12">
                <p className="font-mono text-xs tracking-wider text-muted">
                  {figure}
                </p>
                <h3 className="type-figure-heading mt-3 text-foreground">
                  {title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-body text-pretty">
                  {description}
                </p>
              </div>

              {/* Large isometric illustration, split from the text by a
                  hairline on large screens rather than boxed in a card.
                  Each SVG carries role="img" + a summary label, so the
                  figure facts reach assistive tech as well as sighted
                  readers at every width. */}
              <div className="min-w-0 lg:col-span-8 lg:border-l lg:border-border lg:pl-12">
                <Illustration />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
