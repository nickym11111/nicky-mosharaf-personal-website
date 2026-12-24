import Image from "next/image";
import BeforeAfter from "@/components/casestudy/BeforeAfter";

/**
 * The figures on the GSK case study. The plots and graphs are the real ones from my co-op deck
 * (cleared to share); the diagrams around them are drawn in the site's style.
 */

const CARD = "rounded-lg border border-[#e7dcc6] bg-[#fffdf6]";
const LABEL = "font-mono text-[11px] font-semibold tracking-[1.5px] text-[#5a4e44]";
const RUST = "#b8733f";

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
  return (
    <figure className="m-0 flex flex-col gap-4">
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <div className={`${CARD} overflow-hidden`}>
          <div className="grid grid-cols-2 border-b border-[#e7dcc6]">
            <p className={`${LABEL} px-3.5 py-2.5`}>PLAIN PYTORCH</p>
            <p className={`${LABEL} border-l border-[#e7dcc6] px-3.5 py-2.5`} style={{ color: RUST }}>
              LIGHTNING
            </p>
          </div>
          <dl className="m-0">
            {[
              ["A crash lost the run", "Restarts from the last checkpoint"],
              ["Static plots written to files", "A live TensorBoard dashboard"],
              ["Each run logged on its own", "Runs compared side by side"],
              ["Multi-GPU set up by hand", "Multi-GPU built in"],
            ].map(([before, after]) => (
              <div key={before} className="grid grid-cols-2 border-b border-[#efe6d4] last:border-b-0">
                <dt className="px-3.5 py-2.5 text-[14px] leading-snug text-[#7a6a5c]">{before}</dt>
                <dd className="m-0 border-l border-[#e7dcc6] px-3.5 py-2.5 text-[14px] font-medium leading-snug">{after}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-1.5">
          <Image
            src="/images/gsk/static-loss.png"
            alt="A static matplotlib plot of train and test loss for a single plain PyTorch run, saved to a file"
            width={715}
            height={542}
            sizes="(min-width: 640px) 352px, 90vw"
            className="h-auto w-full rounded-lg border border-[#e7dcc6] bg-white"
          />
          <span className={LABEL}>BEFORE: ONE STATIC PLOT PER RUN</span>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Image
          src="/images/gsk/tensorboard-loss.png"
          alt="The TensorBoard dashboard showing the training loss of four runs on one live chart, with a table comparing them"
          width={1454}
          height={583}
          sizes="(min-width: 768px) 720px, 90vw"
          className="h-auto w-full rounded-lg border border-[#e7dcc6] bg-white"
        />
        <span className={LABEL}>AFTER: EVERY RUN ON ONE LIVE TENSORBOARD CHART</span>
      </div>
    </figure>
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
            <Image
              src="/images/gsk/cluster.png"
              alt="One cluster from the sampler: a central pair joined by a red line, with molecules found from each side in green and yellow"
              width={579}
              height={447}
              sizes="(min-width: 640px) 320px, 85vw"
              className="h-auto w-full rounded-md bg-white"
            />
          </div>
          <div className="flex flex-col gap-2">
            <p className={LABEL}>A BATCH OF 64</p>
            <Image
              src="/images/gsk/batch-64.png"
              alt="A full batch of 64 molecules: several coloured clusters, each built around a red central pair, plus loose pairs that fill the rest"
              width={560}
              height={428}
              sizes="(min-width: 640px) 320px, 85vw"
              className="h-auto w-full rounded-md bg-white"
            />
          </div>
        </div>
        <figcaption className="flex flex-col gap-2.5 border-t border-dashed border-[#e7dcc6] pt-4 text-[14px] leading-snug text-[#3a2e26]">
          <span className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[7px] h-1 w-5 shrink-0 rounded-full bg-[#e8352b]" />
            <span>
              <strong className="font-semibold">Central pair:</strong> under 0.1 alike in 2D, over 0.4 alike in 3D
            </span>
          </span>
          <span className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[7px] flex h-1 w-5 shrink-0 overflow-hidden rounded-full">
              <span className="w-1/2 bg-[#2e8b2e]" />
              <span className="w-1/2 bg-[#e6d31e]" />
            </span>
            <span>
              <strong className="font-semibold">Found from each side:</strong> over 0.3 alike in 3D. In the batch, each colour is one
              cluster, and the loose pairs fill the rest.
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

      <BeforeAfter
        before={{
          src: "/images/gsk/scaling-brute.png",
          width: 789,
          height: 590,
          alt: "Brute force: average batch time climbs to about 11 seconds as the graph grows to 1.5 million edges",
        }}
        after={{
          src: "/images/gsk/scaling-graph.png",
          width: 789,
          height: 590,
          alt: "On a graph: average batch time stays near zero at every size; only the one-time graph build grows",
        }}
        caption="Batch time as the graph grows. Brute force slows with every batch; the graph version pays a one-time build cost, then each batch is near instant."
      />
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
