"use client";

import { useEffect, useRef } from "react";

/*
 * Scroll-driven 3D room tour. An original two-room apartment plan (10 m x 8 m)
 * starts as a flat drawing, its walls rise into 3D, every room is furnished,
 * then the camera walks through it at eye level: living, kitchen, bath, bedroom.
 * Three.js is loaded only when this section mounts; it renders only while the
 * scroll position changes. Without WebGL a real project photo shows instead.
 */

type V3 = [number, number, number];
type Three = typeof import("three");

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeOut = (t: number) => 1 - (1 - t) ** 3;

function progress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
}

export const captions = [
  { at: 0, n: "01", t: "It starts with your floor plan", b: "Send us a plan, or a few photos and rough measurements." },
  { at: 0.13, n: "02", t: "We turn it into 3D", b: "Real walls, windows and dimensions, to scale." },
  { at: 0.29, n: "03", t: "Then design every room", b: "Layout, materials, lighting and furniture, all together." },
  { at: 0.46, n: "04", t: "Walk through: living & dining", b: "Floor-to-ceiling glass, room for everyone to gather." },
  { at: 0.6, n: "05", t: "The kitchen", b: "A timber island under warm pendant light." },
  { at: 0.71, n: "06", t: "The bathroom", b: "A timber soaking tub for Japanese-style calm." },
  { at: 0.82, n: "07", t: "The bedroom", b: "Quiet, simple, made for rest." },
  { at: 0.93, n: "✓", t: "Decide with confidence", b: "You see every room before anything is built." },
];

const W = 10, D = 8, H = 2.7;

function cameraKeys(aspect: number) {
  const plan = Math.max(9.8 / 0.728, 12.6 / (0.728 * aspect));
  const iso = plan * (aspect < 1 ? 1.12 : 0.95);
  const dir = (x: number, y: number, z: number, d: number): V3 => {
    const l = Math.hypot(x, y, z);
    return [5 + (x / l) * d, (y / l) * d, 4 + (z / l) * d];
  };
  const C: V3 = [5, 0, 4];
  const k = (p: number, pos: V3, look: V3) => ({ p, pos, look });
  return [
    k(0, [5, plan, 4.001], C),
    k(0.12, [5, plan, 4.001], C),
    k(0.27, dir(0.55, 1, 1.05, iso), [5, 0.6, 4]),
    k(0.41, dir(-0.6, 0.95, 1.05, iso), [5, 0.6, 4]),
    k(0.49, [5.4, 1.6, 3.4], [1.8, 0.8, 7.2]),
    k(0.56, [5.2, 1.6, 3.7], [1.6, 0.8, 7.0]),
    k(0.62, [4.6, 1.6, 6.4], [2.6, 1.0, 0.8]),
    k(0.68, [4.2, 1.6, 5.8], [2.4, 1.0, 0.8]),
    k(0.705, [5.3, 1.55, 3.2], [9, 1.4, 3.2]),
    k(0.73, [7.6, 1.55, 3.2], [7.6, 1.2, 0]),
    k(0.755, [7.3, 1.6, 2.35], [9.2, 0.5, 0.5]),
    k(0.8, [7.1, 1.6, 2.25], [9.0, 0.6, 0.3]),
    k(0.82, [7.6, 1.55, 3.2], [7.6, 1.2, 8]),
    k(0.84, [7.6, 1.55, 4.7], [8.5, 1.2, 7]),
    k(0.865, [9.6, 1.65, 4.75], [6.6, 0.5, 6.2]),
    k(0.91, [9.6, 1.65, 5.0], [6.6, 0.5, 6.0]),
    k(1, dir(0.45, 1.15, 1, iso * 1.02), [5, 0.3, 4]),
  ];
}

function buildScene(T: Three) {
  const scene = new T.Scene();
  scene.background = new T.Color("#f7f5f1");

  const hemi = new T.HemisphereLight("#fffaf0", "#cdbfa8", 1.7);
  scene.add(hemi);
  const sun = new T.DirectionalLight("#fff1da", 2.3);
  sun.position.set(13, 16, 11);
  sun.target.position.set(5, 0, 4);
  sun.castShadow = true;
  const sc = sun.shadow.camera;
  sc.left = sc.bottom = -9;
  sc.right = sc.top = 9;
  sc.near = 1;
  sc.far = 45;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);

  const mat = (c: string, o: Record<string, unknown> = {}) => new T.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
  const lineMat = new T.LineBasicMaterial({ color: "#1e3a5c", transparent: true, opacity: 0 });
  const wallLine = new T.LineBasicMaterial({ color: "#1e3a5c", transparent: true, opacity: 0 });
  const noteMat = new T.LineBasicMaterial({ color: "#1e3a5c", transparent: true, opacity: 1 });

  const wallMat = mat("#1e3a5c", { roughness: 0.95 });
  const glassMat = mat("#cfe2e8", { transparent: true, opacity: 0, roughness: 0.1, depthWrite: false });
  const floors = {
    timber: mat("#f7f5f1"),
    light: mat("#f7f5f1"),
    stone: mat("#f7f5f1"),
  };
  const floorTo = { timber: new T.Color("#cfa678"), light: new T.Color("#dcbd94"), stone: new T.Color("#cdc8bf") };
  const paper = new T.Color("#f7f5f1");

  const C = {
    timber: mat("#c49a6c"),
    dark: mat("#7a5638"),
    pale: mat("#d9b88d"),
    hinoki: mat("#e0c597"),
    linen: mat("#e8e0d0"),
    white: mat("#f4f2ed", { roughness: 0.5 }),
    stone: mat("#d9d4ca", { roughness: 0.6 }),
    olive: mat("#7f8b5c", { flatShading: true }),
    verm: mat("#d8684d"),
    black: mat("#33363a", { roughness: 0.5 }),
    water: mat("#a9cdd3", { roughness: 0.15 }),
    rug: mat("#e4dccb"),
    mirror: mat("#dfe8ea", { roughness: 0.1, metalness: 0.2 }),
    lamp: mat("#fff1d6", { emissive: "#ffd79a", emissiveIntensity: 1.4 }),
  };

  type Range = [number, number];
  function box(parent: InstanceType<Three["Object3D"]>, x: Range, y: Range, z: Range, m: InstanceType<Three["Material"]>, o: { edges?: InstanceType<Three["LineBasicMaterial"]> | null; shadow?: boolean } = {}) {
    const g = new T.BoxGeometry(x[1] - x[0], y[1] - y[0], z[1] - z[0]);
    const mesh = new T.Mesh(g, m);
    mesh.position.set((x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2);
    mesh.castShadow = mesh.receiveShadow = o.shadow !== false;
    parent.add(mesh);
    const e = o.edges === undefined ? lineMat : o.edges;
    if (e) {
      const l = new T.LineSegments(new T.EdgesGeometry(g), e);
      l.position.copy(mesh.position);
      parent.add(l);
    }
    return mesh;
  }
  function cyl(parent: InstanceType<Three["Object3D"]>, x: number, z: number, r: number, y0: number, y1: number, m: InstanceType<Three["Material"]>) {
    const mesh = new T.Mesh(new T.CylinderGeometry(r, r, y1 - y0, 20), m);
    mesh.position.set(x, (y0 + y1) / 2, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function ball(parent: InstanceType<Three["Object3D"]>, x: number, y: number, z: number, r: number, m: InstanceType<Three["Material"]>, detail = 3) {
    const mesh = new T.Mesh(new T.IcosahedronGeometry(r, detail), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }

  // Ground and floors
  const ground = new T.Mesh(new T.PlaneGeometry(80, 80), mat("#f4f0e9"));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(5, -0.03, 4);
  ground.receiveShadow = true;
  scene.add(ground);
  const floorG = new T.Group();
  scene.add(floorG);
  box(floorG, [0, 6], [-0.02, 0], [0, 8], floors.timber, { edges: null });
  box(floorG, [6, 10], [-0.02, 0], [2.6, 3.8], floors.timber, { edges: null });
  box(floorG, [6, 10], [-0.02, 0], [3.8, 8], floors.light, { edges: null });
  box(floorG, [6, 10], [-0.02, 0], [0, 2.6], floors.stone, { edges: null });

  // Walls (built full height; the group is squashed flat for the plan view)
  const walls = new T.Group();
  scene.add(walls);
  const glass: InstanceType<Three["Mesh"]>[] = [];
  type Op = { a: number; b: number; sill: number; head: number; glass?: boolean };
  function wall(axis: "x" | "z", at: number, from: number, to: number, t: number, ops: Op[] = []) {
    const span = (a: number, b: number): [Range, Range] =>
      axis === "x" ? [[a, b], [at - t / 2, at + t / 2]] : [[at - t / 2, at + t / 2], [a, b]];
    const piece = (a: number, b: number, y0: number, y1: number) => {
      const [x, z] = span(a, b);
      box(walls, x, [y0, y1], z, wallMat, { edges: wallLine });
    };
    let pos = from;
    for (const o of [...ops].sort((p, q) => p.a - q.a)) {
      if (o.a > pos) piece(pos, o.a, 0, H);
      if (o.sill > 0) piece(o.a, o.b, 0, o.sill);
      if (o.head < H) piece(o.a, o.b, o.head, H);
      if (o.glass) {
        const [x, z] = axis === "x" ? [[o.a, o.b] as Range, [at - 0.01, at + 0.01] as Range] : [[at - 0.01, at + 0.01] as Range, [o.a, o.b] as Range];
        glass.push(box(walls, x, [o.sill, o.head], z, glassMat, { edges: null, shadow: false }));
      }
      pos = o.b;
    }
    if (pos < to) piece(pos, to, 0, H);
  }
  const ext = 0.14, int = 0.1;
  wall("x", 0, -ext / 2, W + ext / 2, ext, [
    { a: 2, b: 4, sill: 1.05, head: 2.1, glass: true },
    { a: 8.4, b: 9.6, sill: 1.4, head: 2.1, glass: true },
  ]);
  wall("x", D, -ext / 2, W + ext / 2, ext, [
    { a: 0.8, b: 4.6, sill: 0, head: 2.4, glass: true },
    { a: 7.5, b: 9.2, sill: 0.9, head: 2.1, glass: true },
  ]);
  wall("z", 0, ext / 2, D - ext / 2, ext, [{ a: 3.2, b: 4.1, sill: 0, head: 2.1 }]);
  wall("z", W, ext / 2, D - ext / 2, ext, [{ a: 5, b: 6.6, sill: 0.9, head: 2.1, glass: true }]);
  wall("z", 6, ext / 2, D - ext / 2, int, [{ a: 2.6, b: 3.8, sill: 0, head: H }]);
  wall("x", 2.6, 6 + int / 2, W - ext / 2, int, [{ a: 7.2, b: 8, sill: 0, head: 2.1 }]);
  wall("x", 3.8, 6 + int / 2, W - ext / 2, int, [{ a: 7.2, b: 8, sill: 0, head: 2.1 }]);

  const ceiling = new T.Mesh(new T.PlaneGeometry(W, D), mat("#f6f4ef", { side: T.DoubleSide }));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(5, H, 4);
  ceiling.visible = false;
  scene.add(ceiling);

  // Plan annotations: room names, dimensions, door swings
  const notes = new T.Group();
  scene.add(notes);
  const labelMats: InstanceType<Three["MeshBasicMaterial"]>[] = [];
  function label(text: string, sub: string, x: number, z: number, w: number, rot = 0) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 160;
    const g = c.getContext("2d")!;
    g.fillStyle = "#1e3a5c";
    g.textAlign = "center";
    g.font = "600 54px system-ui, sans-serif";
    g.fillText(text, 256, sub ? 70 : 100);
    if (sub) {
      g.globalAlpha = 0.7;
      g.font = "40px system-ui, sans-serif";
      g.fillText(sub, 256, 130);
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    const m = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
    labelMats.push(m);
    const mesh = new T.Mesh(new T.PlaneGeometry(w, (w * 160) / 512), m);
    mesh.rotation.set(-Math.PI / 2, 0, rot);
    mesh.position.set(x, 0.02, z);
    notes.add(mesh);
  }
  label("KITCHEN", "6.0 × 3.0 m", 3, 1.5, 2.6);
  label("LIVING / DINING", "6.0 × 5.0 m", 3, 5.4, 3.2);
  label("BATH", "4.0 × 2.6 m", 8, 1.35, 2.2);
  label("BEDROOM", "4.0 × 4.2 m", 8, 5.9, 2.4);
  label("10.0 m", "", 5, -0.85, 1.8);
  label("8.0 m", "", -0.85, 4, 1.8, Math.PI / 2);
  const line = (pts: [number, number][]) => {
    const g = new T.BufferGeometry().setFromPoints(pts.map(([x, z]) => new T.Vector3(x, 0.02, z)));
    notes.add(new T.Line(g, noteMat));
  };
  line([[0, -0.45], [W, -0.45]]);
  line([[0, -0.6], [0, -0.3]]);
  line([[W, -0.6], [W, -0.3]]);
  line([[-0.45, 0], [-0.45, D]]);
  line([[-0.6, 0], [-0.3, 0]]);
  line([[-0.6, D], [-0.3, D]]);
  const arc = (hx: number, hz: number, r: number, a0: number, a1: number) => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 16; i++) {
      const a = a0 + ((a1 - a0) * i) / 16;
      pts.push([hx + r * Math.cos(a), hz + r * Math.sin(a)]);
    }
    line(pts);
    line([[hx, hz], [hx + r * Math.cos(a1), hz + r * Math.sin(a1)]]);
  };
  arc(0.07, 3.2, 0.9, Math.PI / 2, 0);
  arc(7.2, 2.6, 0.8, 0, -Math.PI / 2);
  arc(7.2, 3.8, 0.8, 0, Math.PI / 2);

  // Furniture, grouped so each piece can drop in on its own
  const items: { g: InstanceType<Three["Group"]>; at: number }[] = [];
  const item = (at: number, build: (g: InstanceType<Three["Group"]>) => void) => {
    const g = new T.Group();
    build(g);
    g.visible = false;
    scene.add(g);
    items.push({ g, at });
  };
  const E = { edges: null };

  // Kitchen
  item(0.285, (g) => {
    box(g, [0.07, 5.1], [0, 0.86], [0.07, 0.66], C.white);
    box(g, [0.07, 5.1], [0.86, 0.9], [0.07, 0.68], C.stone);
    box(g, [0.4, 1.8], [1.55, 1.6], [0.07, 0.36], C.timber);
  });
  item(0.292, (g) => box(g, [5.15, 5.93], [0, 2.1], [0.07, 0.75], C.white));
  item(0.3, (g) => {
    box(g, [1.6, 4.2], [0, 0.86], [1.75, 2.55], C.timber);
    box(g, [1.55, 4.25], [0.86, 0.92], [1.7, 2.6], C.stone);
  });
  item(0.31, (g) => {
    for (const x of [2.2, 2.9, 3.6]) {
      cyl(g, x, 2.95, 0.04, 0, 0.64, C.black);
      cyl(g, x, 2.95, 0.17, 0.64, 0.7, C.timber);
    }
  });
  item(0.318, (g) => {
    for (const x of [2.2, 2.9, 3.6]) {
      cyl(g, x, 2.15, 0.008, 1.95, H, C.black);
      ball(g, x, 1.85, 2.15, 0.14, C.lamp);
    }
  });

  // Living / dining
  item(0.325, (g) => box(g, [0.6, 3.9], [0, 0.012], [5.0, 7.3], C.rug, E));
  item(0.333, (g) => {
    box(g, [0.8, 3.7], [0.08, 0.42], [6.85, 7.8], C.linen);
    box(g, [0.8, 3.7], [0.42, 0.82], [7.55, 7.8], C.linen);
    box(g, [0.8, 1.0], [0.42, 0.62], [6.85, 7.55], C.linen);
    box(g, [3.5, 3.7], [0.42, 0.62], [6.85, 7.55], C.linen);
    box(g, [0.85, 3.65], [0, 0.08], [6.9, 7.75], C.dark, E);
    box(g, [1.15, 1.55], [0.42, 0.76], [7.3, 7.52], C.verm);
    box(g, [2.95, 3.35], [0.42, 0.76], [7.3, 7.52], C.olive);
  });
  item(0.341, (g) => {
    box(g, [1.6, 2.9], [0.32, 0.37], [5.6, 6.3], C.timber);
    box(g, [1.75, 2.75], [0, 0.32], [5.7, 6.2], C.dark);
  });
  item(0.349, (g) => {
    box(g, [4.5, 5.4], [0.72, 0.76], [4.0, 5.6], C.timber);
    box(g, [4.6, 5.3], [0, 0.72], [4.15, 4.23], C.dark);
    box(g, [4.6, 5.3], [0, 0.72], [5.37, 5.45], C.dark);
  });
  item(0.357, (g) => {
    for (const [cx, back] of [[4.2, [4.0, 4.04]], [5.7, [5.86, 5.9]]] as [number, Range][])
      for (const cz of [4.4, 5.2]) {
        box(g, [cx - 0.2, cx + 0.2], [0.42, 0.46], [cz - 0.2, cz + 0.2], C.pale);
        box(g, back, [0.46, 0.85], [cz - 0.18, cz + 0.18], C.pale);
        box(g, [cx - 0.17, cx + 0.17], [0, 0.42], [cz - 0.17, cz + 0.17], C.dark, E);
      }
  });
  item(0.365, (g) => box(g, [0.07, 0.5], [0, 0.55], [4.6, 6.4], C.dark));
  item(0.372, (g) => {
    cyl(g, 0.45, 7.45, 0.22, 0, 0.45, C.stone);
    ball(g, 0.45, 0.95, 7.45, 0.36, C.olive, 1);
    ball(g, 0.3, 1.3, 7.5, 0.26, C.olive, 1);
    ball(g, 0.6, 1.25, 7.35, 0.24, C.olive, 1);
  });
  item(0.38, (g) => {
    cyl(g, 4.0, 7.5, 0.12, 0, 0.03, C.black);
    cyl(g, 4.0, 7.5, 0.015, 0.03, 1.45, C.black);
    cyl(g, 4.0, 7.5, 0.19, 1.35, 1.6, C.lamp);
  });

  // Bathroom
  item(0.388, (g) => {
    box(g, [8.25, 9.9], [0, 0.48], [0.08, 0.95], C.hinoki);
    box(g, [8.25, 9.9], [0.48, 0.62], [0.08, 0.16], C.hinoki);
    box(g, [8.25, 9.9], [0.48, 0.62], [0.87, 0.95], C.hinoki);
    box(g, [8.25, 8.33], [0.48, 0.62], [0.16, 0.87], C.hinoki);
    box(g, [9.82, 9.9], [0.48, 0.62], [0.16, 0.87], C.hinoki);
    box(g, [8.33, 9.82], [0.48, 0.52], [0.16, 0.87], C.water, E);
  });
  item(0.396, (g) => {
    box(g, [6.1, 7.2], [0.45, 0.85], [0.07, 0.6], C.timber);
    box(g, [6.4, 6.9], [0.85, 0.97], [0.15, 0.5], C.white);
    box(g, [6.3, 7.0], [1.15, 1.9], [0.07, 0.09], C.mirror);
  });
  item(0.404, (g) => {
    box(g, [6.07, 6.25], [0, 0.8], [1.7, 2.1], C.white);
    box(g, [6.25, 6.75], [0, 0.42], [1.72, 2.08], C.white);
  });

  // Bedroom
  item(0.412, (g) => box(g, [6.8, 9.4], [0, 0.012], [4.8, 7.0], C.rug, E));
  item(0.42, (g) => {
    box(g, [6.07, 6.2], [0, 1.05], [4.95, 6.75], C.timber);
    box(g, [6.2, 8.2], [0, 0.32], [5.0, 6.7], C.dark);
    box(g, [6.25, 8.15], [0.32, 0.52], [5.05, 6.65], C.white);
    box(g, [6.9, 8.18], [0.52, 0.58], [5.02, 6.68], C.linen);
    box(g, [6.3, 6.75], [0.52, 0.66], [5.15, 5.8], C.white);
    box(g, [6.3, 6.75], [0.52, 0.66], [5.9, 6.55], C.white);
  });
  item(0.428, (g) => {
    box(g, [6.1, 6.55], [0, 0.5], [4.45, 4.85], C.timber);
    box(g, [6.1, 6.55], [0, 0.5], [6.85, 7.25], C.timber);
    ball(g, 6.32, 0.62, 4.65, 0.1, C.lamp);
  });
  item(0.436, (g) => box(g, [8.3, 9.93], [0, 2.2], [3.86, 4.45], C.pale));

  return { scene, sun, walls, wallMat, wallLine, lineMat, glassMat, glass, floors, floorTo, paper, ceiling, labelMats, noteMat, items };
}

export function Tour3D() {
  const section = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current, st = stage.current;
    if (!sec || !st) return;
    let cancelled = false;
    let cleanup = () => {};
    const caps = sec.querySelectorAll<HTMLElement>("[data-cap]");
    const setCaps = (p: number) => {
      const i = captions.reduce((n, c, k) => (p >= c.at ? k : n), 0);
      caps.forEach((c, k) => c.classList.toggle("is-on", k === i));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    setCaps(0);

    import("three").then((T) => {
      if (cancelled) return;
      let renderer: InstanceType<Three["WebGLRenderer"]>;
      try {
        renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch {
        sec.classList.add("no-webgl");
        return;
      }
      const small = window.innerWidth < 700;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 2 : 1.75));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFSoftShadowMap;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      st.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const s = buildScene(T);
      s.sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
      const camera = new T.PerspectiveCamera(40, 1, 0.05, 200);
      let keys = cameraKeys(1);
      const wallFrom = new T.Color("#1e3a5c"), wallTo = new T.Color("#f3f0ea");
      const pos = new T.Vector3(), look = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3();

      function apply(p: number) {
        // Camera along its keyframes
        let i = 0;
        while (i < keys.length - 2 && p >= keys[i + 1].p) i++;
        const k0 = keys[i], k1 = keys[i + 1];
        const t = ease(seg(p, k0.p, k1.p));
        pos.lerpVectors(a.fromArray(k0.pos), b.fromArray(k1.pos), t);
        look.lerpVectors(a.fromArray(k0.look), b.fromArray(k1.look), t);
        camera.position.copy(pos);
        camera.lookAt(look);
        // A wider lens indoors, so a phone held upright still sees the room
        const wide = clamp((2 * Math.atan(Math.tan((38 * Math.PI) / 180) / Math.min(camera.aspect, 1.4)) * 180) / Math.PI, 56, 82);
        camera.fov = 40 + (wide - 40) * clamp((5 - pos.y) / 3);
        camera.updateProjectionMatrix();

        // Walls rise and turn from drawing ink to plaster
        const rise = ease(seg(p, 0.13, 0.27));
        s.walls.scale.y = 0.025 + 0.975 * rise;
        s.wallMat.color.lerpColors(wallFrom, wallTo, seg(p, 0.13, 0.19));
        s.wallLine.opacity = 0.5 * rise;
        s.glassMat.opacity = 0.35 * seg(p, 0.2, 0.27);
        const fade = 1 - seg(p, 0.19, 0.28);
        s.labelMats.forEach((m) => (m.opacity = fade));
        s.noteMat.opacity = fade;

        // Floors take their finish, furniture drops in
        const f = seg(p, 0.27, 0.34);
        s.floors.timber.color.lerpColors(s.paper, s.floorTo.timber, f);
        s.floors.light.color.lerpColors(s.paper, s.floorTo.light, f);
        s.floors.stone.color.lerpColors(s.paper, s.floorTo.stone, f);
        s.lineMat.opacity = 0.35 * seg(p, 0.28, 0.33);
        for (const it of s.items) {
          const u = seg(p, it.at, it.at + 0.035);
          it.g.visible = u > 0;
          it.g.position.y = (1 - easeOut(u)) * 2.6;
        }
        s.ceiling.visible = pos.y < H - 0.05;
      }

      let cur = 0, tgt = progress(sec), raf = 0, onScreen = true;
      const draw = () => {
        cur += (tgt - cur) * 0.12;
        if (Math.abs(tgt - cur) < 0.0005) cur = tgt;
        apply(cur);
        renderer.render(s.scene, camera);
        raf = cur !== tgt && onScreen ? requestAnimationFrame(draw) : 0;
      };
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(draw);
      };
      const onScroll = () => {
        tgt = progress(sec);
        setCaps(tgt);
        if (onScreen) kick();
      };
      const resize = () => {
        const w = st.clientWidth, h = st.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        keys = cameraKeys(w / h);
        apply(cur);
        renderer.render(s.scene, camera);
      };
      const io = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen) onScroll();
      });
      io.observe(sec);
      const ro = new ResizeObserver(resize);
      ro.observe(st);
      resize();
      cur = tgt;
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("scroll", onScroll);
        renderer.dispose();
        renderer.domElement.remove();
      };
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={section} className="fd-tour relative h-[760vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-cream">
        <div className="h-[3px] w-full bg-navy/10">
          <div ref={bar} className="h-full origin-left bg-vermilion" style={{ transform: "scaleX(0)" }} />
        </div>
        <div className="relative z-10 mx-auto h-[8.5rem] w-full max-w-2xl px-5 pt-5 md:h-[9rem]">
          {captions.map((c) => (
            <div key={c.n} data-cap className="fd-cap px-5 pt-5">
              <p className="text-[0.75rem] font-semibold tracking-[0.2em] text-vermilion">{c.n === "✓" ? "THE RESULT" : `STEP ${c.n}`}</p>
              <p className="title mt-1 text-[1.55rem] !leading-snug md:text-[2rem]">{c.t}</p>
              <p className="mt-1 text-[0.95rem] text-navy/70">{c.b}</p>
            </div>
          ))}
        </div>
        <div ref={stage} className="fd-stage relative min-h-0 flex-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/portfolio/old-meets-new/08.jpg"
            alt="A living room designed by NAMI"
            loading="lazy"
            className="fd-fallback absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
