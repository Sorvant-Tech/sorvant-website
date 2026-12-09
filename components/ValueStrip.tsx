import type { CSSProperties, ReactNode } from "react";

/**
 * The section directly under the hero / live demo.
 *
 * Formerly a four-item strip, this is now a full editorial section in the
 * spirit of Linear's "A new species of product tool": a manifesto heading,
 * numbered figures separated by hairlines (not cards), and one large static
 * line illustration per capability that depicts what the capability means.
 *
 * Figure titles state plainly what each capability does:
 *   1. All your regulators in one library
 *   2. Only the obligations that apply to you
 *   3. Every obligation has an owner and a due date
 *   4. Evidence filed against the obligation it proves
 *
 * Illustrations are SVG line drawings using the site's existing colour
 * tokens, so they follow the OS light/dark scheme automatically. The only
 * motion is a slow pulse travelling along each connector so the direction
 * of flow reads at a glance, plus a soft ring at each destination; both
 * are pure CSS and render nothing under reduced motion.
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

              {/* Large line illustration, split from the text by a
                  hairline on large screens rather than boxed in a card. */}
              <div
                aria-hidden="true"
                className="min-w-0 lg:col-span-8 lg:border-l lg:border-border lg:pl-12"
              >
                <Illustration />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Shared SVG helpers                                                  */
/* ------------------------------------------------------------------ */

const LINE = "var(--border-strong)";
const INK = "var(--foreground)";
const ACCENT = "var(--accent)";
const ACCENT_TEXT = "var(--accent-text)";
const MUTED = "var(--text-muted)";
const FAINT = "var(--text-faint)";
const SURFACE = "var(--surface-card)";
const BACKGROUND = "var(--background)";

interface SvgTextProps {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
  spacing?: number;
}

function SvgText({
  x,
  y,
  children,
  size = 13,
  weight = 500,
  fill = MUTED,
  anchor = "start",
  mono = false,
  spacing,
}: SvgTextProps) {
  // Sub-13-unit labels would render at ~5px on a 320px viewport
  // (760-unit viewBox scaled down), so hide them below sm; the
  // diagram shapes themselves stay.
  return (
    <text
      className={size < 13 ? "hidden sm:block" : undefined}
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      letterSpacing={spacing}
      style={{
        fontFamily: mono ? "var(--font-geist-mono)" : "var(--font-geist-sans)",
      }}
    >
      {children}
    </text>
  );
}

/** Small filled check badge used to mark a verified / completed node. */
function CheckBadge({
  cx,
  cy,
  r = 10,
}: {
  cx: number;
  cy: number;
  r?: number;
}) {
  const s = r / 10;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <circle r={10} fill={ACCENT} />
      <path
        d="M -4.5 0.5 L -1.5 3.5 L 5 -3.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

interface FlowProps {
  stroke?: string;
  width?: number;
  opacity?: number;
  /** Negative delay phases the pulse along its connector at page load. */
  delay?: number;
}

/**
 * Short pulse travelling along a connector path, in the direction the
 * path is drawn. Accent on faint lines; white on lines that are already
 * accent, so the pulse contrasts whatever it runs over.
 */
function FlowPath({
  d,
  stroke = ACCENT,
  width = 2.8,
  opacity = 0.9,
  delay = 0,
}: FlowProps & { d: string }) {
  return (
    <path
      d={d}
      pathLength={100}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeOpacity={opacity}
      strokeLinecap="round"
      className="illustration-flow"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

function FlowLine({
  x1,
  y1,
  x2,
  y2,
  stroke = ACCENT,
  width = 2.8,
  opacity = 0.9,
  delay = 0,
}: FlowProps & { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      pathLength={100}
      stroke={stroke}
      strokeWidth={width}
      strokeOpacity={opacity}
      strokeLinecap="round"
      className="illustration-flow"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

/** Soft expanding ring at a connector's destination. */
function Halo({
  cx,
  cy,
  r,
  end = 1.7,
  delay = 0,
}: {
  cx: number;
  cy: number;
  r: number;
  /** Scale the ring reaches as it fades; suits the ring's base size. */
  end?: number;
  delay?: number;
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke={ACCENT}
      strokeWidth={1.4}
      className="illustration-halo"
      style={
        { "--halo-end": end, animationDelay: `${delay}s` } as CSSProperties
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 01 — Centralised regulatory intelligence                       */
/* Scattered instruments, one from each regulator, converge along      */
/* lines into a single structured library.                             */
/* ------------------------------------------------------------------ */

const SOURCES = ["BoG", "SEC", "NCA", "DPC", "CSA"] as const;
const SOURCE_CENTRES = [70, 138, 206, 274, 342] as const;

function CentralisedIllustration() {
  return (
    <svg
      viewBox="0 0 760 400"
      className="h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      {/* Blueprint ring behind the hub */}
      <circle
        cx={556}
        cy={206}
        r={150}
        fill="none"
        stroke={LINE}
        strokeOpacity={0.45}
        strokeDasharray="3 7"
      />

      <SvgText x={16} y={22} size={11} mono spacing={1.5} fill={FAINT}>
        REGULATORS &amp; INSTRUMENTS
      </SvgText>

      {/* Converging lines: many sources -> one library */}
      {SOURCE_CENTRES.map((cy, i) => (
        <path
          key={cy}
          d={`M 166 ${cy} C 320 ${cy}, 320 206, 452 206`}
          fill="none"
          stroke={i === 2 ? ACCENT : FAINT}
          strokeWidth={i === 2 ? 1.8 : 1.4}
          strokeOpacity={i === 2 ? 1 : 0.9}
        />
      ))}

      {/* Pulses travelling each line into the library, staggered so the
          sources arrive in turn rather than all at once. */}
      {SOURCE_CENTRES.map((cy, i) => (
        <FlowPath
          key={cy}
          d={`M 166 ${cy} C 320 ${cy}, 320 206, 452 206`}
          stroke={i === 2 ? "#ffffff" : ACCENT}
          opacity={i === 2 ? 0.9 : 0.55}
          delay={-0.72 * i}
        />
      ))}

      {/* Source documents */}
      {SOURCES.map((abbr, i) => {
        const cy = SOURCE_CENTRES[i];
        const top = cy - 23;
        return (
          <g key={abbr}>
            <rect
              x={16}
              y={top}
              width={150}
              height={46}
              rx={7}
              fill={BACKGROUND}
              stroke={LINE}
              strokeWidth={1.3}
            />
            <SvgText x={32} y={cy - 4} size={15} weight={600} fill={INK}>
              {abbr}
            </SvgText>
            <rect
              x={32}
              y={cy + 5}
              width={72}
              height={5}
              rx={2.5}
              fill={LINE}
            />
            <rect
              x={32}
              y={cy + 14}
              width={44}
              height={5}
              rx={2.5}
              fill={LINE}
              opacity={0.6}
            />
            <circle cx={166} cy={cy} r={3.5} fill={FAINT} />
          </g>
        );
      })}

      {/* Central library */}
      <g>
        <rect
          x={452}
          y={102}
          width={208}
          height={208}
          rx={10}
          fill={SURFACE}
          stroke={INK}
          strokeWidth={1.5}
        />
        <SvgText x={476} y={134} size={16} weight={600} fill={INK}>
          Regulatory library
        </SvgText>
        <line x1={452} y1={150} x2={660} y2={150} stroke={LINE} />
        {[170, 208, 246].map((y, i) => (
          <g key={y}>
            <rect
              x={476}
              y={y}
              width={160}
              height={26}
              rx={5}
              fill={BACKGROUND}
              stroke={i === 1 ? ACCENT : LINE}
              strokeWidth={i === 1 ? 1.4 : 1.1}
            />
            <circle
              cx={490}
              cy={y + 13}
              r={4}
              fill={i === 1 ? ACCENT : FAINT}
            />
            <rect x={504} y={y + 10} width={84} height={6} rx={3} fill={LINE} />
            {i === 1 ? <CheckBadge cx={626} cy={y + 13} r={7} /> : null}
          </g>
        ))}
        <line
          x1={476}
          y1={286}
          x2={636}
          y2={286}
          stroke={LINE}
          strokeDasharray="3 5"
        />
        <circle cx={452} cy={206} r={4.5} fill={ACCENT} />
        <Halo cx={452} cy={206} r={7} end={1.9} delay={-1.44} />
      </g>

      <SvgText x={16} y={392} size={11} mono spacing={1.5} fill={FAINT}>
        SCATTERED ACROSS REGULATORS
      </SvgText>
      <SvgText x={556} y={340} size={12.5} anchor="middle" fill={MUTED}>
        One structured library
      </SvgText>
      <SvgText
        x={556}
        y={360}
        size={10.5}
        mono
        spacing={1.2}
        anchor="middle"
        fill={FAINT}
      >
        VERSIONED · SEARCHABLE · TRACEABLE
      </SvgText>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 02 — Organisation-specific obligations                         */
/* Every clause passes through the filter of your licence profile;     */
/* only the obligations that apply to you come out the other side.     */
/* ------------------------------------------------------------------ */

const APPLICABLE_CODES = ["OBL-BOG-042", "OBL-DPC-017", "OBL-CSA-008"] as const;
const CLAUSE_WIDTHS = [150, 128, 156, 110, 140, 96] as const;

function ApplicabilityIllustration() {
  return (
    <svg
      viewBox="0 0 760 400"
      className="h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      <SvgText x={24} y={48} size={11} mono spacing={1.5} fill={MUTED}>
        EVERY REQUIREMENT
      </SvgText>
      {/* Header for the obligations column, sitting directly above the
          first card (top at y=102) and left-aligned with the cards —
          mirroring EVERY REQUIREMENT, whose baseline sits 24 units
          above the library stack (top at y=72). */}
      <SvgText x={504} y={78} size={11} mono spacing={1.5} fill={ACCENT_TEXT}>
        APPLIES TO YOU
      </SvgText>

      {/* Licence profile — the filter key */}
      <g>
        <rect
          x={272}
          y={18}
          width={216}
          height={34}
          rx={17}
          fill={BACKGROUND}
          stroke={LINE}
          strokeWidth={1.3}
        />
        <circle cx={294} cy={35} r={4} fill={ACCENT} />
        <SvgText
          x={386}
          y={40}
          size={13}
          weight={600}
          fill={INK}
          anchor="middle"
        >
          Your licence profile
        </SvgText>
      </g>

      {/* Inflow lines: the library stack into the filter.
          Each line ends on the funnel's edge at that height. */}
      {[
        { y: 128, x2: 328 },
        { y: 200, x2: 368 },
        { y: 272, x2: 323 },
      ].map(({ y, x2 }, i) => (
        <line
          key={y}
          x1={214}
          y1={y}
          x2={x2}
          y2={y}
          stroke={i === 1 ? ACCENT : FAINT}
          strokeWidth={i === 1 ? 1.8 : 1.4}
        />
      ))}

      {/* Pulses travelling into the filter, in the lines' direction. */}
      {[
        { y: 128, x2: 328 },
        { y: 200, x2: 368 },
        { y: 272, x2: 323 },
      ].map(({ y, x2 }, i) => (
        <FlowLine
          key={y}
          x1={214}
          y1={y}
          x2={x2}
          y2={y}
          stroke={i === 1 ? "#ffffff" : ACCENT}
          opacity={i === 1 ? 0.9 : 0.55}
          delay={-0.8 * i}
        />
      ))}

      {/* The unfiltered stack */}
      <g>
        <rect
          x={24}
          y={72}
          width={190}
          height={272}
          rx={10}
          fill={SURFACE}
          stroke={LINE}
          strokeWidth={1.3}
        />
        {CLAUSE_WIDTHS.map((w, i) => (
          <rect
            key={i}
            x={44}
            y={104 + i * 36}
            width={w}
            height={7}
            rx={3.5}
            fill={LINE}
            opacity={i === 1 ? 1 : 0.55}
          />
        ))}
        {/* Centred in the stack (x=24..214, centre 119) and sized to fit
            inside it — at the size the other mono footers use this string
            is wider than the box and spills over its right edge. */}
        <SvgText
          x={119}
          y={328}
          size={9}
          mono
          spacing={0.6}
          anchor="middle"
          fill={FAINT}
        >
          ACTS · DIRECTIVES · CIRCULARS
        </SvgText>
      </g>

      {/* The filter */}
      <g>
        <polygon
          points="302,84 458,84 392,196 458,308 302,308 368,196"
          fill={ACCENT}
          fillOpacity={0.05}
          stroke={FAINT}
          strokeWidth={1.4}
        />
        <line
          x1={335}
          y1={140}
          x2={425}
          y2={140}
          stroke={FAINT}
          strokeWidth={1.2}
        />
        <line
          x1={368}
          y1={196}
          x2={392}
          y2={196}
          stroke={ACCENT}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <line
          x1={335}
          y1={252}
          x2={425}
          y2={252}
          stroke={FAINT}
          strokeWidth={1.2}
        />
        {/* Key dropping into the filter */}
        <line
          x1={380}
          y1={52}
          x2={380}
          y2={84}
          stroke={FAINT}
          strokeDasharray="3 4"
        />
        <Halo cx={392} cy={196} r={9} end={1.8} delay={-2.4} />
      </g>

      {/* Outflow: only what applies reaches the register */}
      <line
        x1={392}
        y1={200}
        x2={492}
        y2={200}
        stroke={ACCENT}
        strokeWidth={1.8}
      />
      <line
        x1={492}
        y1={128}
        x2={492}
        y2={272}
        stroke={ACCENT}
        strokeWidth={1.5}
      />
      {[128, 200, 272].map((cy) => (
        <line
          key={cy}
          x1={492}
          y1={cy}
          x2={504}
          y2={cy}
          stroke={ACCENT}
          strokeWidth={1.5}
        />
      ))}

      {/* Pulse leaving the filter for the register — the one that applied. */}
      <FlowLine
        x1={392}
        y1={200}
        x2={492}
        y2={200}
        stroke="#ffffff"
        delay={-2.4}
      />

      {APPLICABLE_CODES.map((code, i) => {
        const cy = [128, 200, 272][i];
        const top = cy - 26;
        return (
          <g key={code}>
            <rect
              x={504}
              y={top}
              width={232}
              height={52}
              rx={8}
              fill={BACKGROUND}
              stroke={i === 0 ? ACCENT : LINE}
              strokeWidth={i === 0 ? 1.5 : 1.3}
            />
            <circle
              cx={532}
              cy={cy}
              r={11}
              fill={i === 0 ? ACCENT : "none"}
              stroke={ACCENT}
              strokeWidth={1.4}
            />
            <path
              d={`M 527 ${cy + 0.5} L 530.5 ${cy + 4} L 538 ${cy - 4}`}
              fill="none"
              stroke={i === 0 ? "#ffffff" : ACCENT}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <SvgText
              x={556}
              y={cy - 2}
              size={12.5}
              mono
              weight={600}
              fill={INK}
            >
              {code}
            </SvgText>
            <rect
              x={556}
              y={cy + 8}
              width={118}
              height={6}
              rx={3}
              fill={LINE}
              opacity={0.8}
            />
          </g>
        );
      })}

      {/* Centred under the obligations column (x=504..736, centre 620). */}
      <SvgText x={620} y={340} size={12.5} anchor="middle" fill={FAINT}>
        Everything else stays in the library.
      </SvgText>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 03 — Structured compliance workflows                           */
/* One obligation travelling a single owned, dated path from           */
/* requirement to sign-off.                                            */
/* ------------------------------------------------------------------ */

const WORKFLOW_NODES = [
  {
    cx: 64,
    above: true,
    title: "Obligation",
    detail: "OBL-BOG-042",
    detailFill: ACCENT_TEXT,
  },
  {
    cx: 222,
    above: false,
    title: "Owner",
    detail: "CISO · ASSIGNED",
    detailFill: FAINT,
  },
  {
    cx: 380,
    above: true,
    title: "In progress",
    detail: "DUE 04 DEC",
    detailFill: ACCENT_TEXT,
  },
  {
    cx: 538,
    above: false,
    title: "Review",
    detail: "HEAD OF COMPLIANCE",
    detailFill: FAINT,
  },
  {
    cx: 696,
    above: true,
    title: "Signed off",
    detail: "EVIDENCE FILED",
    detailFill: FAINT,
  },
] as const;

function WorkflowIllustration() {
  return (
    <svg
      viewBox="0 0 760 400"
      className="h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      {/* Faint blueprint guides */}
      <line
        x1={40}
        y1={118}
        x2={720}
        y2={118}
        stroke={LINE}
        strokeOpacity={0.5}
        strokeDasharray="3 7"
      />
      <line
        x1={40}
        y1={292}
        x2={720}
        y2={292}
        stroke={LINE}
        strokeOpacity={0.5}
        strokeDasharray="3 7"
      />

      {/* Left-aligned with the first node's labels below (centred on
          cx=64: the mono detail starts at x≈22, the title at x≈24) —
          not the guide line at x=40, which left it looking indented. */}
      <SvgText
        x={22}
        y={56}
        size={11}
        mono
        spacing={1.5}
        anchor="start"
        fill={FAINT}
      >
        ONE OBLIGATION, END TO END
      </SvgText>
      <SvgText
        x={380}
        y={368}
        size={11}
        mono
        spacing={1.5}
        anchor="middle"
        fill={FAINT}
      >
        EVERY STEP OWNED, DATED, TRACEABLE
      </SvgText>

      {/* End ticks */}
      <line
        x1={64}
        y1={186}
        x2={64}
        y2={214}
        stroke={FAINT}
        strokeWidth={1.4}
      />
      <line
        x1={696}
        y1={186}
        x2={696}
        y2={214}
        stroke={FAINT}
        strokeWidth={1.4}
      />

      {/* Track: completed in accent, remaining dashed */}
      <line
        x1={64}
        y1={200}
        x2={538}
        y2={200}
        stroke={ACCENT}
        strokeWidth={2.5}
      />
      <line
        x1={538}
        y1={200}
        x2={696}
        y2={200}
        stroke={FAINT}
        strokeWidth={1.6}
        strokeDasharray="5 6"
      />

      {/* Pulses travelling the track toward sign-off: a white highlight
          over the completed section, accent over the dashed remainder. */}
      <FlowLine
        x1={64}
        y1={200}
        x2={538}
        y2={200}
        stroke="#ffffff"
        delay={-1.2}
      />
      <FlowLine
        x1={538}
        y1={200}
        x2={696}
        y2={200}
        opacity={0.55}
        delay={-1.2}
      />

      {WORKFLOW_NODES.map((node) => (
        <g key={node.title}>
          {/* Labels alternate above / below the track */}
          {node.above ? (
            <>
              <line
                x1={node.cx}
                y1={166}
                x2={node.cx}
                y2={173}
                stroke={FAINT}
                strokeWidth={1.4}
              />
              <SvgText
                x={node.cx}
                y={158}
                size={11}
                mono
                spacing={1}
                anchor="middle"
                fill={node.detailFill}
              >
                {node.detail}
              </SvgText>
              <SvgText
                x={node.cx}
                y={132}
                size={16}
                weight={600}
                anchor="middle"
                fill={INK}
              >
                {node.title}
              </SvgText>
            </>
          ) : (
            <>
              <line
                x1={node.cx}
                y1={227}
                x2={node.cx}
                y2={240}
                stroke={FAINT}
                strokeWidth={1.4}
              />
              <SvgText
                x={node.cx}
                y={266}
                size={16}
                weight={600}
                anchor="middle"
                fill={INK}
              >
                {node.title}
              </SvgText>
              <SvgText
                x={node.cx}
                y={288}
                size={11}
                mono
                spacing={1}
                anchor="middle"
                fill={node.detailFill}
              >
                {node.detail}
              </SvgText>
            </>
          )}
        </g>
      ))}

      {/* Node 1 — the obligation itself */}
      <circle cx={64} cy={200} r={27} fill={INK} />
      <rect
        x={54}
        y={190}
        width={20}
        height={3.5}
        rx={1.75}
        fill={BACKGROUND}
      />
      <rect
        x={54}
        y={198}
        width={14}
        height={3.5}
        rx={1.75}
        fill={BACKGROUND}
      />
      <rect
        x={54}
        y={206}
        width={17}
        height={3.5}
        rx={1.75}
        fill={BACKGROUND}
      />

      {/* Node 2 — owner assigned */}
      <circle
        cx={222}
        cy={200}
        r={27}
        fill={BACKGROUND}
        stroke={ACCENT}
        strokeWidth={2}
      />
      <circle
        cx={222}
        cy={193}
        r={6.5}
        fill="none"
        stroke={ACCENT}
        strokeWidth={1.9}
      />
      <path
        d="M 209 214 a 13 11 0 0 1 26 0"
        fill="none"
        stroke={ACCENT}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <CheckBadge cx={244} cy={222} r={8} />

      {/* Node 3 — work in progress, against the clock */}
      <circle
        cx={380}
        cy={200}
        r={27}
        fill={BACKGROUND}
        stroke={ACCENT}
        strokeWidth={2}
      />
      <circle
        cx={380}
        cy={200}
        r={11}
        fill="none"
        stroke={ACCENT}
        strokeWidth={1.9}
      />
      <line
        x1={380}
        y1={200}
        x2={380}
        y2={192}
        stroke={ACCENT}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <line
        x1={380}
        y1={200}
        x2={386}
        y2={204}
        stroke={ACCENT}
        strokeWidth={1.9}
        strokeLinecap="round"
      />

      {/* Node 4 — review (current step) */}
      <Halo cx={538} cy={200} r={31} end={1.22} delay={-1.2} />
      <circle
        cx={538}
        cy={200}
        r={27}
        fill={BACKGROUND}
        stroke={ACCENT}
        strokeWidth={2}
      />
      <circle
        cx={534}
        cy={196}
        r={8.5}
        fill="none"
        stroke={MUTED}
        strokeWidth={1.9}
      />
      <line
        x1={541}
        y1={203}
        x2={548}
        y2={210}
        stroke={MUTED}
        strokeWidth={1.9}
        strokeLinecap="round"
      />

      {/* Node 5 — signed off, still to come */}
      <circle
        cx={696}
        cy={200}
        r={27}
        fill={BACKGROUND}
        stroke={FAINT}
        strokeWidth={1.6}
        strokeDasharray="5 5"
      />
      <path
        d="M 684 200.5 L 693 209 L 708 193"
        fill="none"
        stroke={FAINT}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 04 — Audit-ready evidence management                           */
/* A dated chain of custody stepping down from obligation to a         */
/* sealed audit pack: logged, filed, reviewed, exported.               */
/* ------------------------------------------------------------------ */

const TRAIL_STEPS = [
  {
    cx: 104,
    cy: 92,
    date: "04 DEC",
    title: "Obligation logged",
    sub: "OBL-BOG-042",
  },
  {
    cx: 278,
    cy: 152,
    date: "06 DEC",
    title: "Evidence filed",
    sub: "DRILL LOG · PDF",
  },
  {
    cx: 452,
    cy: 212,
    date: "11 DEC",
    title: "Reviewed",
    sub: "INTERNAL AUDIT",
  },
] as const;

function TrailDocument({
  cx,
  cy,
  title,
  sub,
  accent,
}: {
  cx: number;
  cy: number;
  title: string;
  sub: string;
  accent?: boolean;
}) {
  const w = 170;
  const h = 60;
  const x = cx - w / 2;
  const y = cy - h / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={BACKGROUND}
        stroke={accent ? ACCENT : LINE}
        strokeWidth={accent ? 1.5 : 1.3}
      />
      {/* Document glyph */}
      <rect
        x={x + 16}
        y={cy - 13}
        width={17}
        height={26}
        rx={2.5}
        fill="none"
        stroke={MUTED}
        strokeWidth={1.4}
      />
      <line
        x1={x + 21}
        y1={cy - 4}
        x2={x + 28}
        y2={cy - 4}
        stroke={MUTED}
        strokeWidth={1.4}
      />
      <line
        x1={x + 21}
        y1={cy + 2}
        x2={x + 28}
        y2={cy + 2}
        stroke={MUTED}
        strokeWidth={1.4}
      />
      <SvgText x={x + 44} y={cy - 1} size={13.5} weight={600} fill={INK}>
        {title}
      </SvgText>
      <SvgText x={x + 44} y={cy + 17} size={10} mono spacing={0.8} fill={FAINT}>
        {sub}
      </SvgText>
      <CheckBadge cx={x + w - 2} cy={y + 2} r={10} />
    </g>
  );
}

function EvidenceIllustration() {
  return (
    <svg
      viewBox="0 0 760 400"
      className="h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      {/* Faint ring behind the sealed pack */}
      <circle
        cx={634}
        cy={276}
        r={104}
        fill="none"
        stroke={LINE}
        strokeOpacity={0.45}
        strokeDasharray="3 7"
      />

      {/* Chain of custody */}
      <line
        x1={104}
        y1={92}
        x2={452}
        y2={212}
        stroke={ACCENT}
        strokeWidth={2.2}
      />
      <line
        x1={452}
        y1={212}
        x2={560}
        y2={248}
        stroke={FAINT}
        strokeWidth={1.6}
        strokeDasharray="5 6"
      />

      {/* Pulses travelling the chain of custody toward the sealed pack. */}
      <FlowLine
        x1={104}
        y1={92}
        x2={452}
        y2={212}
        stroke="#ffffff"
        delay={-0.6}
      />
      <FlowLine
        x1={452}
        y1={212}
        x2={560}
        y2={248}
        opacity={0.55}
        delay={-2.4}
      />

      {TRAIL_STEPS.map((step, i) => (
        <g key={step.title}>
          <SvgText
            x={step.cx - 85}
            y={step.cy - 42}
            size={11}
            mono
            spacing={1.2}
            fill={FAINT}
          >
            {step.date}
          </SvgText>
          <TrailDocument
            cx={step.cx}
            cy={step.cy}
            title={step.title}
            sub={step.sub}
            accent={i === TRAIL_STEPS.length - 1}
          />
        </g>
      ))}

      {/* The sealed audit pack */}
      <g>
        <rect
          x={544}
          y={224}
          width={180}
          height={104}
          rx={10}
          fill={SURFACE}
          stroke={INK}
          strokeWidth={1.5}
        />
        {/* Folder tab */}
        <rect
          x={568}
          y={208}
          width={58}
          height={20}
          rx={5}
          fill={SURFACE}
          stroke={INK}
          strokeWidth={1.5}
        />
        <line
          x1={568}
          y1={228}
          x2={626}
          y2={228}
          stroke={SURFACE}
          strokeWidth={2}
        />

        {/* Stacked contents */}
        <rect x={568} y={250} width={132} height={6} rx={3} fill={LINE} />
        <rect
          x={568}
          y={264}
          width={108}
          height={6}
          rx={3}
          fill={LINE}
          opacity={0.7}
        />

        <SvgText x={568} y={296} size={17} weight={600} fill={INK}>
          Audit pack
        </SvgText>
        <SvgText
          x={568}
          y={316}
          size={10.5}
          mono
          spacing={1.2}
          fill={ACCENT_TEXT}
        >
          READY TO EXPORT
        </SvgText>

        {/* Seal */}
        <CheckBadge cx={718} cy={230} r={17} />
        <Halo cx={718} cy={230} r={19} end={1.5} delay={-2.4} />
      </g>

      <SvgText x={29} y={372} size={11} mono spacing={1.5} fill={FAINT}>
        DATED · LINKED · REVIEWABLE
      </SvgText>
      <SvgText x={634} y={366} size={12.5} anchor="middle" fill={MUTED}>
        One export. The whole trail, intact.
      </SvgText>
    </svg>
  );
}
