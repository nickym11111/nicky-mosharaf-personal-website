import Image from "next/image";

/**
 * The figures on the GSK case study. Everything is redrawn in the site's style rather than taken
 * from internal screenshots: no code, dashboards, file paths, project names or model results.
 */

const CARD = "rounded-lg border border-[#e7dcc6] bg-[#fffdf6]";
const LABEL = "font-mono text-[11px] font-semibold tracking-[1.5px] text-[#5a4e44]";
const RUST = "#b8733f";
const BLUE = "#3e5c76";

/** The same two molecules compared in 2D (they look different) and in 3D (they line up). */
export function MoleculeCompare() {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <div className={`${CARD} grid gap-5 p-5 sm:grid-cols-2 sm:gap-6`}>
        <div className="flex flex-col gap-3">
          <p className={LABEL}>IN 2D</p>
          <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-md bg-white p-3">
            <Image src="/images/gsk/molecule-a.png" alt="" width={380} height={174} className="h-auto w-[78%]" />
            <Image src="/images/gsk/molecule-b.png" alt="" width={341} height={201} className="h-auto w-[70%]" />
          </div>
          <p className="text-[15px]">
            Similarity <span className="font-display text-2xl">0.20</span>
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className={LABEL}>IN 3D</p>
          <div className="flex flex-1 items-center justify-center overflow-hidden rounded-md bg-[#efefef]">
            <Image src="/images/gsk/overlay-3d.jpg" alt="" width={448} height={244} className="h-auto w-full" />
          </div>
          <p className="text-[15px]">
            Similarity <span className="font-display text-2xl">0.50</span>
          </p>
        </div>
      </div>
      <figcaption className="text-sm text-[#5a4e44]">
        Two molecules that share little on paper but line up closely in 3D, laid over each other in purple and green.
      </figcaption>
    </figure>
  );
}

/**
 * What the team's model does, in four steps: a molecule written as text becomes tokens, then a
 * vector. It's trained so that the distance between two molecules' vectors matches how unalike
 * they are in 3D. Only the shape of the idea: no layer sizes or settings.
 */
export function ModelFlow() {
  const steps = [
    { label: "MOLECULE", body: <span className="font-mono text-[13px]">OC1=CC=CC=C1</span>, note: "written as text (SMILES)" },
    { label: "TOKENS", body: <span className="font-mono text-[13px]">314 525 6 …</span>, note: "split into known pieces" },
    { label: "MODEL", body: <span className="font-display text-lg">Transformer</span>, note: "the part being trained" },
    { label: "VECTOR", body: <span className="font-mono text-[13px]">0.31, 0.82, …</span>, note: "its place in 3D space" },
  ];
  return (
    <figure className={`${CARD} m-0 flex flex-col gap-5 p-5`}>
      <ol className="m-0 flex list-none flex-col items-stretch gap-2 p-0 sm:flex-row">
        {steps.map((s, i) => (
          <li key={s.label} className="contents">
            {i > 0 && (
              <span aria-hidden="true" className="self-center text-lg text-[#b8a988] sm:px-0.5">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
            <div className="flex flex-1 flex-col gap-1 rounded-md bg-white px-3 py-2.5 sm:min-w-0">
              <span className={LABEL} style={i === 2 ? { color: RUST } : undefined}>
                {s.label}
              </span>
              {s.body}
              <span className="text-[12.5px] leading-snug text-[#5a4e44]">{s.note}</span>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-dashed border-[#e7dcc6] pt-4 text-[14.5px] leading-snug text-[#3a2e26]">
        <strong className="font-semibold">Trained so that</strong>{" "}the distance between two molecules&apos; vectors matches how unalike
        they are in 3D. Then a 3D comparison is just a distance between two lists of numbers.
      </figcaption>
    </figure>
  );
}

/** Training before and after the PyTorch Lightning rebuild. */
export function TrainingBeforeAfter() {
  const rows = [
    ["A crash lost the run", "Restarts from the last checkpoint"],
    ["Static plots written to files", "A live TensorBoard dashboard"],
    ["Each run logged on its own", "Runs compared side by side"],
    ["Multi-GPU set up by hand", "Multi-GPU built in"],
  ];
  return (
    <div className={`${CARD} overflow-hidden`}>
      <div className="grid grid-cols-2 border-b border-[#e7dcc6]">
        <p className={`${LABEL} px-5 py-3`}>PLAIN PYTORCH</p>
        <p className={`${LABEL} border-l border-[#e7dcc6] px-5 py-3`} style={{ color: BLUE }}>
          PYTORCH LIGHTNING
        </p>
      </div>
      <dl className="m-0">
        {rows.map(([before, after]) => (
          <div key={before} className="grid grid-cols-2 border-b border-[#efe6d4] last:border-b-0">
            <dt className="px-5 py-3 text-[15px] text-[#7a6a5c]">{before}</dt>
            <dd className="m-0 border-l border-[#e7dcc6] px-5 py-3 text-[15px] font-medium">{after}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * One cluster the sampler builds: a central pair that looks different in 2D but alike in 3D (rust),
 * and the molecules found from each side of it by a depth-first search (blue).
 */
export function ClusterSketch() {
  const nodes: Record<string, [number, number]> = {
    a: [150, 120],
    b: [235, 135],
    c: [195, 60],
    d: [235, 18],
    e: [60, 88],
    f: [62, 150],
    g: [345, 132],
    h: [295, 200],
    i: [350, 245],
  };
  const outer = [
    ["a", "c"],
    ["c", "d"],
    ["a", "e"],
    ["a", "f"],
    ["b", "g"],
    ["b", "h"],
    ["h", "i"],
  ];
  return (
    <svg viewBox="0 0 400 260" role="img" aria-labelledby="cluster-title" className="block h-auto w-full">
      <title id="cluster-title">
        A cluster: two central molecules joined by a thick line, each with a few more molecules branching off it.
      </title>
      {outer.map(([p, q]) => (
        <line key={p + q} x1={nodes[p][0]} y1={nodes[p][1]} x2={nodes[q][0]} y2={nodes[q][1]} stroke={BLUE} strokeWidth="2" />
      ))}
      <line x1={nodes.a[0]} y1={nodes.a[1]} x2={nodes.b[0]} y2={nodes.b[1]} stroke={RUST} strokeWidth="4" strokeLinecap="round" />
      {Object.entries(nodes).map(([k, [x, y]]) => (
        <circle
          key={k}
          cx={x}
          cy={y}
          r={k === "a" || k === "b" ? 9 : 7}
          fill={k === "a" || k === "b" ? RUST : "#fffdf6"}
          stroke={k === "a" || k === "b" ? RUST : BLUE}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

/** A small seeded random generator, so the batch sketch draws the same way on every render. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A whole batch of 64 molecules: 5 clusters like the one in ClusterSketch, and 10 other strong
 * pairs that fill the rest of the batch.
 */
export function BatchSketch() {
  const rand = seeded(7);
  const at = (x: number, y: number, len: number, angle: number): [number, number] => [x + len * Math.cos(angle), y + len * Math.sin(angle)];
  type Edge = { from: [number, number]; to: [number, number]; central: boolean };
  const edges: Edge[] = [];
  const nodes: { p: [number, number]; central: boolean }[] = [];

  const centres: [number, number][] = [
    [70, 70],
    [200, 55],
    [330, 80],
    [120, 190],
    [285, 195],
  ];
  centres.forEach(([cx, cy], ci) => {
    const angle = rand() * Math.PI;
    const a = at(cx, cy, 13, angle + Math.PI);
    const b = at(cx, cy, 13, angle);
    edges.push({ from: a, to: b, central: true });
    nodes.push({ p: a, central: true }, { p: b, central: true });
    // more molecules, found from either side of the central pair
    for (const [start, base] of [
      [a, angle + Math.PI],
      [b, angle],
    ] as const) {
      let tip = start;
      // 9 molecules per cluster (8 in the first), so the batch comes to exactly 64
      const branches = start === a || ci === 0 ? [2, 1] : [2, 2];
      branches.forEach((length, k) => {
        tip = start;
        const dir = base + (k === 0 ? -0.7 : 0.7) + (rand() - 0.5) * 0.5;
        for (let step = 0; step < length; step++) {
          const next = at(tip[0], tip[1], 17 + rand() * 6, dir + (rand() - 0.5) * 0.6);
          edges.push({ from: tip, to: next, central: false });
          nodes.push({ p: next, central: false });
          tip = next;
        }
      });
    }
  });
  const pairs: [number, number][] = [
    [25, 140],
    [160, 120],
    [250, 125],
    [375, 145],
    [40, 240],
    [205, 240],
    [370, 235],
    [140, 20],
    [270, 15],
    [380, 25],
  ];
  for (const [x, y] of pairs) {
    const angle = rand() * Math.PI;
    const a = at(x, y, 8, angle + Math.PI);
    const b = at(x, y, 8, angle);
    edges.push({ from: a, to: b, central: false });
    nodes.push({ p: a, central: false }, { p: b, central: false });
  }

  return (
    <svg viewBox="0 0 400 260" role="img" aria-labelledby="batch-title" className="block h-auto w-full">
      <title id="batch-title">A batch of 64 molecules: 5 clusters, each around a central pair, and 10 separate pairs filling the rest.</title>
      {edges.map((e, i) => (
        <line
          key={i}
          x1={e.from[0]}
          y1={e.from[1]}
          x2={e.to[0]}
          y2={e.to[1]}
          stroke={e.central ? RUST : BLUE}
          strokeWidth={e.central ? 3 : 1.5}
          strokeLinecap="round"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.p[0]} cy={n.p[1]} r={n.central ? 4.5 : 3.5} fill={n.central ? RUST : "#fffdf6"} stroke={n.central ? RUST : BLUE} strokeWidth="1.5" />
      ))}
    </svg>
  );
}

/** The sampler's cluster, its key, and the speed-up from brute force to a graph. */
export function BatchFigure() {
  return (
    <div className="flex flex-col gap-4">
      <figure className={`${CARD} m-0 flex flex-col gap-5 p-5`}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <p className={LABEL}>ONE CLUSTER</p>
            <ClusterSketch />
          </div>
          <div className="flex flex-col gap-2">
            <p className={LABEL}>A BATCH OF 64</p>
            <BatchSketch />
          </div>
        </div>
        <figcaption className="flex flex-col gap-2.5 border-t border-dashed border-[#e7dcc6] pt-4 text-[14px] leading-snug text-[#3a2e26]">
          <span className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[7px] h-1 w-5 shrink-0 rounded-full" style={{ backgroundColor: RUST }} />
            <span>
              <strong className="font-semibold">Central pair:</strong> under 0.1 alike in 2D, over 0.4 alike in 3D
            </span>
          </span>
          <span className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[7px] h-0.5 w-5 shrink-0 rounded-full" style={{ backgroundColor: BLUE }} />
            <span>
              <strong className="font-semibold">Everything else:</strong> over 0.3 alike in 3D, found from each side of a pair or added to
              fill the batch
            </span>
          </span>
        </figcaption>
      </figure>

      <figure className={`${CARD} m-0 flex flex-col gap-4 p-5`}>
        <p className="text-[14px] font-semibold">Building 100 batches from 3.7 million rows</p>
        {[
          { name: "Brute force", time: "3 min 36 s", width: "100%", color: "#c9b79a" },
          { name: "On a graph", time: "0.007 s", width: "3px", color: RUST },
        ].map((r) => (
          <div key={r.name} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-4 text-[14px]">
              <span>{r.name}</span>
              <span className="font-display text-xl">{r.time}</span>
            </div>
            <div className="h-3 w-full rounded-full bg-[#f1e9da]">
              <div className="h-3 rounded-full" style={{ width: r.width, backgroundColor: r.color }} />
            </div>
          </div>
        ))}
        <figcaption className="text-sm text-[#5a4e44]">The graph version is too fast to show at this scale.</figcaption>
      </figure>
    </div>
  );
}

/** The vector search workflow in three steps. */
export function SearchSteps() {
  const steps = [
    { n: "1", title: "Embed", text: "The latest model checkpoint turns each molecule into a vector." },
    { n: "2", title: "Upload", text: "Vectors go to BigQuery in a table split by library, with a vector index." },
    { n: "3", title: "Search", text: "The closest matches for each molecule, or every match within a distance." },
  ];
  return (
    <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">
      {steps.map((s) => (
        <li key={s.n} className={`${CARD} flex flex-col gap-2 p-5`}>
          <span className="font-display text-3xl leading-none" style={{ color: RUST }}>
            {s.n}
          </span>
          <span className="font-display text-[22px]">{s.title}</span>
          <span className="text-[14.5px] leading-snug text-[#3a2e26]">{s.text}</span>
        </li>
      ))}
    </ol>
  );
}
