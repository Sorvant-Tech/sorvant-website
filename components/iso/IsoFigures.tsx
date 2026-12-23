import type { CSSProperties, ReactNode } from "react";
import { createIso, depthSort, fit, type Box, type Faces, type Iso } from "./isometric";

/**
 * Isometric technical drawings for the "Why Sorvant" figures.
 *
 * Every point comes from `iso(x, y, z)` in the projection kernel
 * (components/iso/isometric.ts); no screen coordinate is typed by hand
 * for geometry. Faces are shaded by role through the `--iso-*` custom
 * properties (see app/globals.css), mapped from the Sorvant design
 * tokens: surface -> --iso-surface, foreground -> --iso-ink,
 * accent -> --iso-accent. The accent appears only on the part each
 * figure's data controls. Labels sit outside the objects in a row
 * above, joined by straight leaders, per the isometric skill.
 *
 * Mapping, one sentence each:
 *   Fig. 01 — five regulator trays converge into one library
 *             enclosure; the highlighted filed slab is the indexed
 *             instrument.
 *   Fig. 02 — every requirement enters the licence-profile filter;
 *             only slabs that apply come out the other side.
 *   Fig. 03 — one obligation document is the hero, its owner and
 *             due date labelled; review and sign-off trail behind
 *             as dashed ghost steps (not done, so not blue).
 *   Fig. 04 — three distinct evidence documents sit level on
 *             terraces, chained into an accent audit pack whose
 *             seal and export arrow mark the finished export.
 */

const DISPLAY_WIDTH = 760;
const PAD = 14;
const LABEL_ROW = 46;
const FOOTER_ROW = 26;

function frameFor(boxes: readonly Box[]) {
  const frame = fit(boxes, { width: DISPLAY_WIDTH, pad: PAD });
  const height = LABEL_ROW + frame.height + FOOTER_ROW;
  const k = createIso({
    scale: frame.scale,
    origin: [frame.origin[0], frame.origin[1] + LABEL_ROW],
  });
  return { k, height };
}

/* ------------------------------------------------------------------ */
/* Shared drawing helpers                                              */
/* ------------------------------------------------------------------ */

function Solid({
  faces,
  accent = false,
  dashed = false,
}: {
  faces: Faces;
  accent?: boolean;
  dashed?: boolean;
}) {
  const cls = [accent ? "iso-accent-solid" : "", dashed ? "iso-dashed" : ""].filter(Boolean).join(" ");
  return (
    <g className={cls || undefined}>
      <path className="iso-left" d={faces.left} />
      <path className="iso-right" d={faces.right} />
      <path className="iso-edges" d={faces.edges} />
      <path className="iso-top" d={faces.top} />
    </g>
  );
}

function OpenBox({
  k,
  box,
  clipId,
  children,
}: {
  k: Iso;
  box: Box & { wall: number; floor: number };
  clipId: string;
  children?: ReactNode;
}) {
  const ob = k.openBox(box);
  return (
    <g>
      <Solid faces={ob.outer} />
      <clipPath id={clipId}>
        <path d={ob.rim} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <path className="iso-right" d={ob.innerRight} />
        <path className="iso-left" d={ob.innerLeft} />
        <path className="iso-left" d={ob.floor} />
        <path className="iso-edges" d={ob.innerEdges} />
        {children}
      </g>
      <path className="iso-edges" d={ob.rim} />
    </g>
  );
}

/** Detail rectangle on the right face (+x) of a box. */
const onSide = (k: Iso, xFace: number, y0: number, y1: number, z0: number, z1: number) =>
  k.face([
    [xFace, y0, z1],
    [xFace, y1, z1],
    [xFace, y1, z0],
    [xFace, y0, z0],
  ]);

/** A row of short upright vent lines on the left face. */
const vents = (k: Iso, yFace: number, xs: readonly number[], z0: number, z1: number) =>
  xs.map((x) => k.seg(k.iso(x, yFace, z0), k.iso(x, yFace, z1))).join("");

interface IsoLabelProps {
  anchor: readonly [number, number];
  name: string;
  value?: string;
  /** Short value shown below sm in place of `value` (full value swaps out). */
  shortValue?: string;
  side?: "start" | "middle" | "end";
}

function IsoLabel({ anchor, name, value, shortValue, side = "middle" }: IsoLabelProps) {
  const [x, y] = anchor;
  const tx = side === "middle" ? x : side === "start" ? x + 8 : x - 8;
  const valueStyle = {
    fill: "var(--foreground)",
    fontFamily: "var(--font-geist-mono)",
  } as const;
  return (
    <g>
      <line className="iso-leader" x1={x} y1={y} x2={x} y2={LABEL_ROW - 4} />
      <circle className="iso-anchor" cx={x} cy={y} r={2.5} />
      <text
        className="iso-name"
        x={tx}
        y={15}
        textAnchor={side}
        fontSize={11}
        fontWeight={600}
        style={{ fill: "var(--text-muted)", fontFamily: "var(--font-geist-sans)" }}
      >
        {name}
      </text>
      {value ? (
        <text
          className={`iso-value ${shortValue ? "iso-lv-full" : ""}`}
          x={tx}
          y={30}
          textAnchor={side}
          fontSize={11}
          fontWeight={500}
          letterSpacing={0.3}
          style={valueStyle}
        >
          {value}
        </text>
      ) : null}
      {shortValue ? (
        <text
          className="iso-value iso-lv-short"
          x={tx}
          y={30}
          textAnchor={side}
          fontSize={12}
          fontWeight={500}
          letterSpacing={0.3}
          style={valueStyle}
        >
          {shortValue}
        </text>
      ) : null}
    </g>
  );
}

function FooterText({
  x,
  y,
  children,
  anchor = "start",
  mono = true,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
}) {
  return (
    <text
      className="iso-footer"
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={11}
      letterSpacing={1.4}
      style={{
        fill: "var(--text-faint)",
        fontFamily: mono ? "var(--font-geist-mono)" : "var(--font-geist-sans)",
      }}
    >
      {children}
    </text>
  );
}

/** Short pulse travelling along a connector, in the path's direction. */
function FlowPath({ d, delay = 0, white = false }: { d: string; delay?: number; white?: boolean }) {
  return (
    <path
      d={d}
      pathLength={100}
      fill="none"
      strokeWidth={2.8}
      strokeLinecap="round"
      className="illustration-flow"
      style={{
        stroke: white ? "#ffffff" : "var(--accent)",
        strokeOpacity: white ? 0.9 : 0.7,
        animationDelay: `${delay}s`,
      }}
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
  end?: number;
  delay?: number;
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      strokeWidth={1.4}
      className="illustration-halo"
      style={{ stroke: "var(--accent)", "--halo-end": end, animationDelay: `${delay}s` } as CSSProperties}
    />
  );
}

/** Small filled check badge marking a verified / completed node. */
function CheckBadge({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) {
  const s = r / 10;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <circle r={10} className="iso-badge" />
      <path
        d="M -4.5 0.5 L -1.5 3.5 L 5 -3.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 01 — All your regulators in one library                        */
/* Five regulator trays on the ground plane converge along axis-       */
/* routed connectors into one open library enclosure.                  */
/* ------------------------------------------------------------------ */

const FIG1_SOURCES = [
  { abbr: "BoG", y: 6 },
  { abbr: "SEC", y: 42 },
  { abbr: "NCA", y: 78 },
  { abbr: "DPC", y: 114 },
  { abbr: "CSA", y: 150 },
] as const;

const FIG1_LIBRARY: Box & { wall: number; floor: number } = {
  x: 118,
  y: 6,
  z: 0,
  w: 92,
  d: 72,
  h: 36,
  wall: 4,
  floor: 4,
};

function fig1SourceDocs(k: Iso, y: number) {
  const lower: Box = { x: 8, y, z: 0, w: 36, d: 30, h: 6 };
  const upper: Box = { x: 8, y, z: 7, w: 36, d: 30, h: 6 };
  return (
    <g>
      <Solid faces={k.slab(lower)} />
      <Solid faces={k.slab(upper)} />
      <path
        className="iso-etchline"
        d={k.quad(14, y + 7, 24, 3.5, 13) + k.quad(14, y + 14, 16, 3.5, 13)}
      />
      {/* Regulator stamp on the top sheet: two rings, front-right. */}
      <path className="iso-etch-strong" d={k.ring("z", [35, y + 22, 13], 5.5)} />
      <path className="iso-etch-strong" d={k.ring("z", [35, y + 22, 13], 2.6)} />
    </g>
  );
}

export function CentralisedIllustration() {
  const sourceBoxes: Box[] = FIG1_SOURCES.flatMap(({ y }) => [
    { x: 8, y, z: 0, w: 36, d: 30, h: 13 },
  ]);
  const { k, height } = frameFor([...sourceBoxes, FIG1_LIBRARY]);

  const filedSlabs: (Box & { accent?: boolean })[] = [0, 1, 2].map((i) => ({
    x: 130,
    y: 18,
    z: 6 + i * 9,
    w: 68,
    d: 48,
    h: 8,
    accent: i === 2,
  }));

  // Ground connectors with square turns: +x, then along y to the
  // library lane, then +x into the enclosure. Painted before solids.
  const connector = (y0: number) =>
    k.pathOf(
      [
        k.iso(44, y0 + 15, 1),
        k.iso(104, y0 + 15, 1),
        k.iso(104, 42, 1),
        k.iso(118, 42, 1),
      ],
      false,
    );

  // Trace-back: dashed lane from the library front face back to the
  // BoG source sheet — every filed entry links to its origin.
  const traceBack = k.pathOf(
    [
      k.iso(160, 80, 1),
      k.iso(104, 80, 1),
      k.iso(104, 21, 1),
      k.iso(44, 21, 1),
    ],
    false,
  );

  const libraryCx = k.iso(164, 42, 36);

  return (
    <svg
      viewBox={`0 0 ${DISPLAY_WIDTH} ${height}`}
      className="iso h-auto w-full"
      role="img"
      focusable="false"
      aria-label="Five stamped regulator directive sheets — Bank of Ghana, SEC, NCA, Data Protection Commission and Cyber Security Authority — converge into one structured regulatory library. Filed entries are versioned, searchable and traceable back to their source sheet."
    >
      <path className="iso-trace" d={traceBack} />
      {FIG1_SOURCES.map(({ y }) => (
        <path key={y} className="iso-connector" d={connector(y)} />
      ))}
      {FIG1_SOURCES.map(({ y }, i) => (
        <FlowPath key={y} d={connector(y)} delay={-0.72 * i} />
      ))}

      {depthSort(FIG1_SOURCES, ({ y }) => ({ x: 8, y, z: 0, w: 36, d: 30, h: 13 })).map(({ abbr, y }) => (
        <g key={abbr}>{fig1SourceDocs(k, y)}</g>
      ))}

      <OpenBox k={k} box={FIG1_LIBRARY} clipId="fig1-library">
        {depthSort(filedSlabs, (s) => s).map((slabBox, i) => (
          <Solid key={i} faces={k.slab(slabBox)} accent={slabBox.accent} />
        ))}
        <path
          className="iso-etchline"
          d={k.quad(140, 28, 46, 4, 32) + k.quad(140, 38, 32, 4, 32)}
        />
      </OpenBox>

      {/* One quiet panel inset on the library's right face. */}
      <path className="iso-etch" d={onSide(k, 210, 22, 56, 11, 25)} />

      {FIG1_SOURCES.map(({ abbr, y }) => (
        <IsoLabel key={abbr} anchor={k.iso(26, y + 15, 13)} name={abbr} />
      ))}
      <IsoLabel
        anchor={libraryCx}
        name="Regulatory library"
        value="ONE STRUCTURED REGISTER"
        shortValue="ONE REGISTER"
      />

      <FooterText x={PAD} y={height - 8}>
        SCATTERED ACROSS REGULATORS
      </FooterText>
      <FooterText x={libraryCx[0]} y={height - 8} anchor="middle">
        VERSIONED · SEARCHABLE · TRACEABLE
      </FooterText>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 02 — Only the obligations that apply to you                    */
/* A tall unfiltered stack enters the licence-profile filter           */
/* housing; only three applicable obligation slabs come out.           */
/* ------------------------------------------------------------------ */

const FIG2_PROFILE_PLATE: Box = { x: 88, y: 30, z: 56, w: 34, d: 22, h: 3 };
const FIG2_FILTER: Box & { wall: number; floor: number } = {
  x: 76,
  y: 22,
  z: 0,
  w: 58,
  d: 44,
  h: 42,
  wall: 4,
  floor: 4,
};

export function ApplicabilityIllustration() {
  const inputSlabs: Box[] = [0, 1, 2, 3, 4, 5].map((i) => ({
    x: 6 + (i % 2 ? 1.5 : 0),
    y: 27 + (i % 2 ? 0 : 1.5),
    z: i * 5.5,
    w: 40,
    d: 34,
    h: 5,
  }));
  const outputSlabs: Box[] = [0, 1, 2].map((i) => ({
    x: 168,
    y: 27,
    z: i * 8,
    w: 44,
    d: 34,
    h: 7,
  }));
  const { k, height } = frameFor([
    ...inputSlabs,
    FIG2_FILTER,
    FIG2_PROFILE_PLATE,
    ...outputSlabs,
  ]);

  const busIn = k.pathOf([k.iso(47.5, 44, 1.5), k.iso(76, 44, 1.5)], false);
  const busOut = k.pathOf([k.iso(134, 44, 1.5), k.iso(168, 44, 1.5)], false);

  const inputTop = k.iso(26, 44, 32.5);
  const plateTop = k.iso(105, 41, 59);
  const outputTop = k.iso(190, 44, 23);
  const badgeAt = k.iso(212, 61, 23);

  return (
    <svg
      viewBox={`0 0 ${DISPLAY_WIDTH} ${height}`}
      className="iso h-auto w-full"
      role="img"
      focusable="false"
      aria-label="Every requirement in the library — six of them — passes through a licence-profile filter. Only the three obligations that apply to you come out the other side, checked and filed. Everything else stays in the library."
    >
      <path className="iso-connector" d={busIn} />
      <path className="iso-connector-accent" d={busOut} />
      <FlowPath d={busIn} delay={-0.8} />
      <FlowPath d={busOut} white />

      {depthSort(inputSlabs, (s) => s).map((slabBox, i) => (
        <Solid key={i} faces={k.slab(slabBox)} />
      ))}
      <path
        className="iso-etchline"
        d={k.quad(13, 35, 26, 3.5, 32.5) + k.quad(13, 42, 18, 3.5, 32.5)}
      />

      {/* Filter housing with grille bars on its left face and a
          seamed filter element inside, its top just below the rim. */}
      <OpenBox k={k} box={FIG2_FILTER} clipId="fig2-filter">
        <Solid faces={k.slab({ x: 86, y: 29, z: 8, w: 38, d: 30, h: 30 })} />
        <path
          className="iso-etch"
          d={[34, 41, 48]
            .map((yy) => k.seg(k.iso(90, yy, 38), k.iso(120, yy, 38)))
            .join("")}
        />
      </OpenBox>
      <path
        className="iso-etch"
        d={vents(k, 66, [88, 94, 100, 106, 112, 118, 124], 13, 31)}
      />

      {/* Licence certificate, exploded above the housing: a sheet
          with rule lines, an accent seal ring and ribbon tails. */}
      <Solid faces={k.slab(FIG2_PROFILE_PLATE)} />
      <path
        className="iso-etchline"
        d={k.quad(92, 34, 14, 2.5, 59) + k.quad(92, 39, 10, 2.5, 59)}
      />
      <path className="iso-accent-line" d={k.ring("z", [113, 41, 59], 6.5)} />
      <path className="iso-accent-line" d={k.ring("z", [113, 41, 59], 3)} />
      <path
        className="iso-accent-line"
        d={
          k.seg(k.iso(110.5, 45, 59), k.iso(108, 51, 59)) +
          k.seg(k.iso(115.5, 45, 59), k.iso(118, 51, 59))
        }
      />
      <path
        className="iso-leader"
        d={k.seg(k.iso(105, 41, 42), k.iso(105, 41, 56))}
        strokeDasharray="3 4"
      />

      {depthSort(outputSlabs, (s) => s).map((slabBox, i) => (
        <Solid key={i} faces={k.slab(slabBox)} accent />
      ))}
      <CheckBadge cx={badgeAt[0] - 2} cy={badgeAt[1] - 2} r={11} />
      <Halo cx={outputTop[0]} cy={outputTop[1]} r={12} end={1.5} delay={-2.4} />

      <IsoLabel anchor={inputTop} name="Every requirement" value="6 IN THE LIBRARY" shortValue="6 IN" />
      <IsoLabel anchor={plateTop} name="Your licence profile" value="THE FILTER KEY" shortValue="FILTER KEY" />
      <IsoLabel anchor={outputTop} name="Applies to you" value="3 OBLIGATIONS OUT" shortValue="3 OUT" />

      <FooterText x={DISPLAY_WIDTH - PAD} y={height - 8} anchor="end">
        EVERYTHING ELSE STAYS IN THE LIBRARY
      </FooterText>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 03 — Every obligation has an owner and a due date              */
/* One obligation document is the hero — owner and due date are its    */
/* two labelled facts. Review and sign-off trail behind as small       */
/* dashed ghost steps: not done yet, so not blue.                      */
/* ------------------------------------------------------------------ */

const FIG3_PLINTH: Box = { x: 0, y: 24, z: 0, w: 170, d: 52, h: 6 };
const FIG3_UNDER_SHEET: Box = { x: 2, y: 30, z: 6, w: 56, d: 36, h: 3 };
const FIG3_SHEET: Box = { x: 5, y: 33, z: 9, w: 54, d: 34, h: 4 };
const FIG3_REVIEW_GHOST: Box = { x: 86, y: 36, z: 6, w: 22, d: 20, h: 10 };
const FIG3_SIGNOFF_GHOST: Box = { x: 122, y: 38, z: 6, w: 18, d: 18, h: 6 };

export function WorkflowIllustration() {
  const { k, height } = frameFor([
    FIG3_PLINTH,
    FIG3_UNDER_SHEET,
    FIG3_SHEET,
    FIG3_REVIEW_GHOST,
    FIG3_SIGNOFF_GHOST,
  ]);

  const trackDone = k.pathOf([k.iso(30, 70, 6.4), k.iso(97, 70, 6.4)], false);
  const trackNext = k.pathOf([k.iso(97, 70, 6.4), k.iso(131, 70, 6.4)], false);

  const dueAnchor = k.iso(12, 61, 13);
  const obligationAnchor = k.iso(14, 36, 13);
  const ownerAnchor = k.iso(54, 36, 13);
  const reviewAnchor = k.iso(97, 46, 16);
  const signoffAnchor = k.iso(131, 47, 12);

  return (
    <svg
      viewBox={`0 0 ${DISPLAY_WIDTH} ${height}`}
      className="iso h-auto w-full"
      role="img"
      focusable="false"
      aria-label="One obligation, end to end: obligation OBL-BOG-042, owned by the CISO, due 04 December. Review and sign-off follow, with evidence filed."
    >
      <Solid faces={k.slab(FIG3_PLINTH)} />

      <path className="iso-connector-accent" d={trackDone} />
      <path className="iso-connector" d={trackNext} strokeDasharray="5 5" />
      <FlowPath d={trackDone} white delay={-1.2} />
      <FlowPath d={trackNext} delay={-1.2} />

      <Solid faces={k.slab(FIG3_UNDER_SHEET)} />
      <Solid faces={k.slab(FIG3_SHEET)} accent />
      <path
        className="iso-etchline"
        d={k.quad(12, 38, 34, 3, 13) + k.quad(12, 45, 26, 3, 13)}
      />
      {/* Due-date chip drawn on the sheet, front-left. */}
      <path className="iso-light" d={k.quad(10, 58, 5, 4, 13)} />

      <Solid faces={k.slab(FIG3_REVIEW_GHOST)} dashed />
      <Solid faces={k.slab(FIG3_SIGNOFF_GHOST)} dashed />
      <Halo cx={reviewAnchor[0]} cy={reviewAnchor[1]} r={10} end={1.4} delay={-1.2} />

      <IsoLabel anchor={dueAnchor} name="Due date" value="04 DEC" />
      <IsoLabel anchor={obligationAnchor} name="Obligation" value="OBL-BOG-042" />
      <IsoLabel anchor={ownerAnchor} name="Owner" value="CISO · ASSIGNED" shortValue="CISO" />
      <IsoLabel anchor={reviewAnchor} name="Review" />
      <IsoLabel anchor={signoffAnchor} name="Signed off" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fig. 04 — Evidence filed against the obligation it proves           */
/* Three level terraces hold three distinct evidence documents — a     */
/* bound policy, a ruled log, a signed attestation — chained at one    */
/* height into an accent audit pack with a large seal and an export    */
/* arrow leaving its side. Accumulation, not decline.                  */
/* ------------------------------------------------------------------ */

const FIG4_TERRACES: readonly (Box & { docAccent?: boolean })[] = [
  { x: 2, y: 30, z: 0, w: 42, d: 38, h: 14 },
  { x: 52, y: 30, z: 0, w: 42, d: 38, h: 14 },
  { x: 102, y: 30, z: 0, w: 42, d: 38, h: 14, docAccent: true },
];
const FIG4_PACK: Box = { x: 158, y: 22, z: 0, w: 64, d: 52, h: 28, r: 3 };
/** Framing-only box reserving room for the export arrow. */
const FIG4_ARROW_SPACE: Box = { x: 222, y: 52, z: 0, w: 26, d: 16, h: 10 };

function fig4DocDetail(k: Iso, t: Box, i: number) {
  const top = t.h + 6;
  if (i === 0) {
    // Bound policy: twin binding seams on the front face, rule lines on top.
    return (
      <g>
        <path
          className="iso-etch"
          d={
            k.seg(k.iso(t.x + 7, 62, top - 1.5), k.iso(t.x + 30, 62, top - 1.5)) +
            k.seg(k.iso(t.x + 7, 62, top - 3.5), k.iso(t.x + 30, 62, top - 3.5))
          }
        />
        <path
          className="iso-etchline"
          d={k.quad(t.x + 10, 44, 22, 3, top) + k.quad(t.x + 10, 51, 15, 3, top)}
        />
      </g>
    );
  }
  if (i === 1) {
    // Ruled log: three tight rows with tick marks down the left edge.
    return (
      <g>
        <path
          className="iso-etchline"
          d={
            k.quad(t.x + 12, 40, 20, 2.5, top) +
            k.quad(t.x + 12, 46, 20, 2.5, top) +
            k.quad(t.x + 12, 52, 14, 2.5, top)
          }
        />
        <path
          className="iso-etch"
          d={[41, 47, 53]
            .map((yy) => k.seg(k.iso(t.x + 8, yy, top), k.iso(t.x + 10.5, yy, top)))
            .join("")}
        />
      </g>
    );
  }
  // Signed attestation: signature squiggle + small seal ring.
  const squiggle = k.pathOf(
    Array.from({ length: 13 }, (_, j) => {
      const a = (j / 12) * Math.PI * 3;
      return k.iso(t.x + 10 + j * 1.6, 48 + Math.sin(a) * 1.8, top);
    }),
    false,
  );
  return (
    <g>
      <path className="iso-etchline" d={k.quad(t.x + 10, 40, 20, 2.5, top)} />
      <path className="iso-etch-strong" d={squiggle} />
      <path className="iso-etch-strong" d={k.ring("z", [t.x + 34, 42, top], 3.6)} />
    </g>
  );
}

export function EvidenceIllustration() {
  const docs: Box[] = FIG4_TERRACES.map((t) => ({
    x: t.x + 5,
    y: 36,
    z: t.h,
    w: 32,
    d: 26,
    h: 6,
  }));
  const { k, height } = frameFor([
    ...FIG4_TERRACES,
    ...docs,
    FIG4_PACK,
    FIG4_ARROW_SPACE,
  ]);

  // Level chain along the terrace top front edges at one height,
  // into the pack's back face. Painted after the terraces (it runs
  // just above their tops) and before the pack, which covers its tail.
  const chainDone = k.pathOf([k.iso(23, 65, 15.2), k.iso(123, 65, 15.2)], false);
  const chainNext = k.pathOf([k.iso(123, 65, 15.2), k.iso(179, 65, 15.2)], false);

  // Export arrow leaving the pack's right face.
  const exportArrow =
    k.pathOf([k.iso(222, 60, 10), k.iso(246, 60, 10)], false) +
    k.seg(k.iso(246, 60, 10), k.iso(240, 55.5, 10)) +
    k.seg(k.iso(246, 60, 10), k.iso(240, 64.5, 10));

  const sealTop = k.iso(190, 48, 35);
  const labels: { anchor: readonly [number, number]; name: string; value: string; shortValue?: string }[] = [
    { anchor: k.iso(23, 49, 20), name: "Obligation logged", value: "04 DEC" },
    { anchor: k.iso(73, 49, 20), name: "Evidence filed", value: "06 DEC" },
    { anchor: k.iso(123, 49, 20), name: "Reviewed", value: "11 DEC" },
    { anchor: sealTop, name: "Audit pack", value: "READY TO EXPORT", shortValue: "EXPORT" },
  ];

  return (
    <svg
      viewBox={`0 0 ${DISPLAY_WIDTH} ${height}`}
      className="iso h-auto w-full"
      role="img"
      focusable="false"
      aria-label="Evidence filed against the obligation it proves, dated and linked: obligation logged 04 December, evidence filed 06 December, reviewed 11 December. One export — the whole trail, intact — as a sealed audit pack ready to export."
    >
      {depthSort(FIG4_TERRACES, (t) => t).map((t, i) => (
        <g key={i}>
          <Solid faces={k.slab(t)} />
          <Solid faces={k.slab(docs[i])} accent={t.docAccent} />
          {fig4DocDetail(k, t, i)}
        </g>
      ))}

      <path className="iso-connector-accent" d={chainDone} />
      <path className="iso-connector" d={chainNext} strokeDasharray="5 5" />
      <FlowPath d={chainDone} white delay={-0.6} />
      <FlowPath d={chainNext} delay={-2.4} />

      {/* Sealed audit pack — the payoff: accent-tinted, large seal. */}
      <Solid faces={k.slab(FIG4_PACK)} accent />
      <path
        className="iso-etch"
        d={
          k.seg(k.iso(162, 74, 20), k.iso(218, 74, 20)) +
          k.seg(k.iso(222, 26, 20), k.iso(222, 70, 20))
        }
      />
      <Solid faces={k.cylinder({ x: 190, y: 48, z: 28, radius: 13, h: 7 })} accent />
      <path className="iso-etch" d={k.ring("z", [190, 48, 28], 17)} />
      <path className="iso-connector-accent" d={exportArrow} />

      {docs.map((d, i) => {
        const at = k.iso(d.x + d.w, d.y + d.d, d.z + d.h);
        return <CheckBadge key={i} cx={at[0] - 3} cy={at[1] - 3} r={10} />;
      })}
      <Halo cx={sealTop[0]} cy={sealTop[1]} r={16} end={1.5} delay={-2.4} />

      {labels.map((l) => (
        <IsoLabel key={l.name} anchor={l.anchor} name={l.name} value={l.value} shortValue={l.shortValue} />
      ))}

      <FooterText x={PAD} y={height - 8}>
        DATED · LINKED · REVIEWABLE
      </FooterText>
      <FooterText x={sealTop[0]} y={height - 8} anchor="middle">
        ONE EXPORT. THE WHOLE TRAIL, INTACT.
      </FooterText>
    </svg>
  );
}
