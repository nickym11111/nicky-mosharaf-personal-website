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

/** The sampler's cluster, its key, and the speed-up from brute force to a graph. */
export function BatchFigure() {
  return (
    <div className="flex flex-col gap-4">
      <figure className={`${CARD} m-0 grid items-center gap-5 p-5 sm:grid-cols-[1.2fr_1fr]`}>
        <ClusterSketch />
        <figcaption className="flex flex-col gap-3 text-[14px] leading-snug text-[#3a2e26]">
          <span className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[7px] h-1 w-5 shrink-0 rounded-full" style={{ backgroundColor: RUST }} />
            <span>
              <strong className="font-semibold">Central pair:</strong> under 0.1 alike in 2D, over 0.4 alike in 3D
            </span>
          </span>
          <span className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[7px] h-0.5 w-5 shrink-0 rounded-full" style={{ backgroundColor: BLUE }} />
            <span>
              <strong className="font-semibold">Found from each side:</strong> over 0.3 alike in 3D
            </span>
          </span>
          <span className="text-[#5a4e44]">A batch of 64 holds a few of these clusters, topped up with other strong pairs.</span>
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
