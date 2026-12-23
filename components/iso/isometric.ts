/**
 * Geometry for isometric line drawings, as SVG path data. No dependencies.
 * Ported from the isometric-technical-drawing skill kernel
 * (scripts/isometric.js), keeping its function names.
 *
 * World axes: x runs to the lower right on screen, y to the lower left,
 * z straight up. The viewer looks down from the corner with the largest
 * x and y, so the faces it sees on a box are the top, the "left" face
 * (the one at the box's largest y, facing +y) and the "right" face
 * (at the largest x, facing +x).
 */

const COS30 = Math.cos(Math.PI / 6);

export type Point = readonly [x: number, y: number];
export type Ground = readonly [x: number, y: number];
export type World = readonly [x: number, y: number, z: number];

export interface Box {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  r?: number;
}

/** The faces a viewer sees, in the order they paint. */
export interface Faces {
  left: string;
  right: string;
  edges: string;
  top: string;
}

const cornersOf = ({ x, y, z, w, d, h }: Box): World[] =>
  [0, w].flatMap((dx) =>
    [0, d].flatMap((dy) => [0, h].map((dz) => [x + dx, y + dy, z + dz] as World)),
  );

/**
 * The outline of a rounded rectangle on the ground plane. It starts at the
 * point furthest left on screen and runs through the front corner, so
 * `points[0..split]` is the half that faces the viewer and `points[mid]`
 * is the front corner itself.
 */
export function rrect(x: number, y: number, w: number, d: number, r = 0, n = 6) {
  const arcs: readonly (readonly [number, number, number, number])[] = [
    [x + r, y + d - r, 135, 90],
    [x + w - r, y + d - r, 90, 0],
    [x + w - r, y + r, 0, -45],
    [x + w - r, y + r, -45, -90],
    [x + r, y + r, -90, -180],
    [x + r, y + d - r, -180, -225],
  ];
  const points: Ground[] = [];
  let mid = 0;
  let split = 0;
  arcs.forEach(([cx, cy, from, to], arc) => {
    let steps = r ? Math.max(2, Math.round((n * Math.abs(to - from)) / 90)) : 1;
    if (arc === 1 && steps % 2) steps += 1;
    for (let step = arc === 3 ? 1 : 0; step <= steps; step++) {
      const angle = ((from + ((to - from) * step) / steps) * Math.PI) / 180;
      points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
      if (arc === 1 && step === steps / 2) mid = points.length - 1;
    }
    if (arc === 2) split = points.length - 1;
  });
  return { points, mid, split };
}

/**
 * The scale and origin that fit `boxes` into a drawing `width` px wide with
 * `pad` px around it, so strokes stay at their true width with no scaled
 * group. Pass every box at every place it can reach.
 */
export function fit(boxes: readonly Box[], { width, pad = 0 }: { width: number; pad?: number }) {
  const unit = createIso();
  const points = boxes.flatMap((box) => cornersOf(box).map(([x, y, z]) => unit.iso(x, y, z)));
  const xs = points.map(([px]) => px);
  const ys = points.map(([, py]) => py);
  const [minX, maxX, minY, maxY] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const scale = (width - 2 * pad) / (maxX - minX);
  return {
    scale,
    origin: [pad - minX * scale, pad - minY * scale] as Point,
    width,
    height: Math.ceil((maxY - minY) * scale + 2 * pad),
  };
}

/**
 * Orders items so each paints after everything behind it. An item is behind
 * another when the two are apart along some axis and it sits on the low
 * side, away from the viewer. Items whose boxes overlap fall back to the
 * sum of their centres.
 */
export function depthSort<T>(items: readonly T[], boxOf: (item: T) => Box = (item) => item as Box): T[] {
  const boxes = items.map(boxOf);
  const behind = (a: Box, b: Box) => a.x + a.w <= b.x || a.y + a.d <= b.y || a.z + a.h <= b.z;
  const centre = ({ x, y, z, w, d, h }: Box) => x + w / 2 + y + d / 2 + z + h / 2;
  const pending = items.map((_, i) => i);
  const order: T[] = [];
  while (pending.length) {
    const free = pending.filter(
      (i) => pending.every((j) => j === i || !(behind(boxes[j], boxes[i]) && !behind(boxes[i], boxes[j]))),
    );
    const pool = free.length ? free : pending;
    const next = pool.reduce((a, b) => (centre(boxes[b]) < centre(boxes[a]) ? b : a));
    order.push(items[next]);
    pending.splice(pending.indexOf(next), 1);
  }
  return order;
}

export interface Iso {
  iso: (x: number, y: number, z?: number) => Point;
  pathOf: (points: readonly Point[], close?: boolean) => string;
  seg: (a: Point, b: Point) => string;
  face: (corners: readonly World[]) => string;
  quad: (x: number, y: number, w: number, d: number, z: number) => string;
  outline: (x: number, y: number, w: number, d: number, r: number, z: number) => string;
  slab: (box: Box, options?: { frontEdge?: boolean }) => Faces;
  cylinder: (c: { x: number; y: number; z: number; radius: number; h: number }) => Faces;
  openBox: (box: Box & { wall: number; floor: number }) => {
    outer: Faces;
    rim: string;
    innerRight: string;
    innerLeft: string;
    floor: string;
    innerEdges: string;
    inside: Box;
  };
  rising: (box: Box) => Faces & { base: string; silhouette: string; drop: number };
  extrude: (points: readonly Ground[], z: number, h: number) => Faces;
  ring: (plane: "x" | "y" | "z", centre: World, r: number, n?: number) => string;
  onPlane: (plane: "top" | "left" | "right", point: World) => string;
  shift: (dx?: number, dy?: number, dz?: number) => { x: number; y: number };
}

/**
 * A projection with its scale and origin baked in. Every helper returns SVG
 * path data in the same screen units, rounded to `precision` decimals.
 */
export function createIso({
  scale = 1,
  origin = [0, 0],
  precision = 2,
}: { scale?: number; origin?: Point; precision?: number } = {}): Iso {
  const [ox, oy] = origin;
  const factor = 10 ** precision;
  const round = (value: number) => Math.round(value * factor) / factor;

  const iso = (x: number, y: number, z = 0): Point => [
    ox + (x - y) * COS30 * scale,
    oy + ((x + y) / 2 - z) * scale,
  ];

  const pathOf = (points: readonly Point[], close = true) =>
    "M" + points.map(([px, py]) => `${round(px)} ${round(py)}`).join("L") + (close ? "Z" : "");

  const seg = (a: Point, b: Point) => `M${round(a[0])} ${round(a[1])}L${round(b[0])} ${round(b[1])}`;

  const face = (corners: readonly World[]) => pathOf(corners.map(([x, y, z]) => iso(x, y, z)));

  const quad = (x: number, y: number, w: number, d: number, z: number) =>
    face([
      [x, y, z],
      [x + w, y, z],
      [x + w, y + d, z],
      [x, y + d, z],
    ]);

  const outline = (x: number, y: number, w: number, d: number, r: number, z: number) =>
    pathOf(rrect(x, y, w, d, r).points.map(([px, py]) => iso(px, py, z)));

  function slab({ x, y, z, w, d, h, r = 0 }: Box, { frontEdge = true } = {}): Faces {
    const { points, mid, split } = rrect(x, y, w, d, r);
    const front = points.slice(0, split + 1);
    const low = front.map(([px, py]) => iso(px, py, z));
    const high = front.map(([px, py]) => iso(px, py, z + h));
    const uprights = frontEdge ? [0, mid, split] : [0, split];
    return {
      left: pathOf([...low.slice(0, mid + 1), ...high.slice(0, mid + 1).reverse()]),
      right: pathOf([...low.slice(mid), ...high.slice(mid).reverse()]),
      edges: pathOf(low, false) + uprights.map((i) => seg(low[i], high[i])).join(""),
      top: pathOf(points.map(([px, py]) => iso(px, py, z + h))),
    };
  }

  const cylinder = ({ x, y, z, radius, h }: { x: number; y: number; z: number; radius: number; h: number }) =>
    slab(
      { x: x - radius, y: y - radius, z, w: 2 * radius, d: 2 * radius, h, r: radius },
      { frontEdge: false },
    );

  function openBox({ x, y, z, w, d, h, wall, floor }: Box & { wall: number; floor: number }) {
    const [ix, iy, iw, id2] = [x + wall, y + wall, w - 2 * wall, d - 2 * wall];
    const [low, high] = [z + floor, z + h];
    const corner = iso(ix, iy, low);
    return {
      outer: slab({ x, y, z, w, d, h }),
      rim: outline(ix, iy, iw, id2, 0, high),
      innerRight: face([
        [ix, iy, high],
        [ix, iy + id2, high],
        [ix, iy + id2, low],
        [ix, iy, low],
      ]),
      innerLeft: face([
        [ix, iy, high],
        [ix + iw, iy, high],
        [ix + iw, iy, low],
        [ix, iy, low],
      ]),
      floor: quad(ix, iy, iw, id2, low),
      innerEdges:
        seg(corner, iso(ix, iy + id2, low)) + seg(corner, iso(ix + iw, iy, low)) + seg(corner, iso(ix, iy, high)),
      inside: { x: ix, y: iy, z: low, w: iw, d: id2, h: high - low },
    };
  }

  const bleed = 0.8;

  function rising(box: Box): Faces & { base: string; silhouette: string; drop: number } {
    const { x, y, z, w, d, h } = box;
    const { points, split } = rrect(x, y, w, d, box.r ?? 0);
    const [left, right2, near, far] = [x - bleed, x + w + bleed, y + d + bleed, y - bleed];
    const [bottom, top] = [z - bleed, z + h + bleed];
    return {
      ...slab(box),
      base: pathOf(
        points.slice(0, split + 1).map(([px, py]) => iso(px, py, z)),
        false,
      ),
      silhouette: pathOf([
        iso(left, near, top),
        iso(left, far, top),
        iso(right2, far, top),
        iso(right2, far, bottom),
        iso(right2, near, bottom),
        iso(left, near, bottom),
      ]),
      drop: h * scale,
    };
  }

  function extrude(points: readonly Ground[], z: number, h: number): Faces {
    const area = points.reduce((sum, [ax, ay], i) => {
      const [bx, by] = points[(i + 1) % points.length];
      return sum + ax * by - bx * ay;
    }, 0);
    const sign = Math.sign(area);
    const walls = points.map((a, i) => {
      const b = points[(i + 1) % points.length];
      const nx = (b[1] - a[1]) * sign;
      const ny = (a[0] - b[0]) * sign;
      return { a, b, nx, ny, seen: nx + ny > 1e-6 };
    });
    let left = "";
    let right = "";
    let edges = "";
    walls.forEach((wall, i) => {
      const [ax, ay] = wall.a;
      if (wall.seen) {
        const [bx, by] = wall.b;
        const side = pathOf([iso(ax, ay, z), iso(bx, by, z), iso(bx, by, z + h), iso(ax, ay, z + h)]);
        if (Math.abs(wall.nx) > Math.abs(wall.ny)) right += side;
        else left += side;
        edges += seg(iso(ax, ay, z), iso(bx, by, z));
      }
      const prev = walls[(i - 1 + walls.length) % walls.length];
      const turn = Math.abs(
        Math.atan2(prev.nx * wall.ny - prev.ny * wall.nx, prev.nx * wall.nx + prev.ny * wall.ny),
      );
      if (wall.seen !== prev.seen || (wall.seen && turn > 0.5)) {
        edges += seg(iso(ax, ay, z), iso(ax, ay, z + h));
      }
    });
    return { left, right, edges, top: pathOf(points.map(([px, py]) => iso(px, py, z + h))) };
  }

  function ring(plane: "x" | "y" | "z", [cx, cy, cz]: World, r: number, n = 32) {
    const points = Array.from({ length: n }, (_, k) => {
      const angle = (k / n) * 2 * Math.PI;
      const [u, v] = [r * Math.cos(angle), r * Math.sin(angle)];
      if (plane === "x") return iso(cx, cy + u, cz + v);
      if (plane === "y") return iso(cx + u, cy, cz + v);
      return iso(cx + u, cy + v, cz);
    });
    return pathOf(points);
  }

  function onPlane(plane: "top" | "left" | "right", [x, y, z]: World) {
    const o = iso(x, y, z);
    const [along, down] = {
      top: [iso(x + 1, y, z), iso(x, y + 1, z)],
      left: [iso(x + 1, y, z), iso(x, y, z - 1)],
      right: [iso(x, y - 1, z), iso(x, y, z - 1)],
    }[plane];
    const linear = [along[0] - o[0], along[1] - o[1], down[0] - o[0], down[1] - o[1]].map((value) =>
      Math.round(value * 1e4) / 1e4,
    );
    return `matrix(${linear.join(" ")} ${round(o[0])} ${round(o[1])})`;
  }

  const shift = (dx = 0, dy = 0, dz = 0) => {
    const [x0, y0] = iso(0, 0, 0);
    const [x1, y1] = iso(dx, dy, dz);
    return { x: round(x1 - x0), y: round(y1 - y0) };
  };

  return { iso, pathOf, seg, face, quad, outline, slab, cylinder, openBox, rising, extrude, ring, onPlane, shift };
}
