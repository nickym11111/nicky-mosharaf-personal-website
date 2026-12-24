import type { Metadata } from "next";
import Image from "next/image";
import { BackLink, CaseStudyPage, Closing, Story } from "@/components/casestudy/CaseStudy";
import { BatchFigure, ModelFlow, MoleculeCompare, SearchSteps, TrainingBeforeAfter } from "@/components/gsk/Figures";

export const metadata: Metadata = {
  title: "GSK",
  description:
    "Machine Learning Co-op at GSK, Fall 2025: training a model that sees molecules in 3D, a graph-based batch sampler, and vector search in BigQuery.",
};

const JOB = {
  company: "GSK",
  intro:
    "I spent the fall on a machine learning team at GSK, helping a model learn how molecules look in 3D so chemists can search huge libraries of them quickly.",
  tools: ["Python", "PyTorch", "PyTorch Lightning", "TensorBoard", "Pandas", "NetworkX", "BigQuery", "SQL"],
};

/**
 * The GSK case study, built like the Studio 3e8 one. Kept at the level of detail of my résumé:
 * no internal project names, code, dashboards or model results.
 */
export default function Gsk() {
  return (
    <CaseStudyPage>
      <header className="flex flex-col gap-8">
        <BackLink />
        <div className="grid items-center gap-10 sm:grid-cols-[1fr_220px]">
          <div className="flex flex-col gap-4">
            <h1 className="font-display text-5xl leading-[1.02] sm:text-[64px]">{JOB.company}</h1>
            <p className="text-lg leading-relaxed text-[#3a2e26]">{JOB.intro}</p>
          </div>
          <Image
            src="/images/gsk/team-polaroid.jpg"
            alt="A polaroid of the GSK co-op team, most of them making heart shapes with their hands"
            width={822}
            height={1000}
            sizes="220px"
            priority
            className="mx-auto h-auto w-[200px] rotate-[3deg] shadow-[0_12px_26px_rgba(80,50,20,0.28)] sm:w-[220px]"
          />
        </div>
      </header>

      <Story id="3d" title="Seeing molecules in 3D" stat="0.20 in 2D, 0.50 in 3D" media={
          <div className="flex flex-col gap-4">
            <MoleculeCompare />
            <ModelFlow />
          </div>
        }>
        <p>
          Chemists often compare molecules by their 2D structure, but how a drug binds depends on its shape in 3D. The two molecules below
          share little on paper, with a 2D similarity of 0.20, yet line up well in 3D, scoring 0.50. The catch is that the 3D comparison
          costs far more to compute.
        </p>
        <p>
          The team was training a model that turns each molecule into a vector, so that the distance between two vectors predicts how
          alike they are in 3D. Once every molecule has a vector, comparing them is quick. I worked on three parts of making that model
          useful.
        </p>
      </Story>

      <Story id="training" title="Training that survives a crash" stat="3-day training runs" media={<TrainingBeforeAfter />}>
        <p>
          I first wrote the training code in plain PyTorch. A run took about three days on an early, unreliable GPU cluster, and when it
          crashed there was no way to resume, so the work was lost. Each run also wrote static plots to its own files, which made runs
          hard to compare.
        </p>
        <p>
          I rebuilt it with PyTorch Lightning. Training now restarts from the last checkpoint, every run logs to one live TensorBoard
          dashboard where runs sit side by side, and training across several GPUs works without hand-written setup.
        </p>
      </Story>

      <Story id="batches" title="Smarter batches on a graph" stat="3 min 36 s → 0.007 s" media={<BatchFigure />}>
        <p>
          Training batches were picked at random, so the model rarely saw the pairs that matter most: molecules that look different in 2D
          but alike in 3D. I wrote a GraphBatchSampler that starts from one of those pairs and searches depth-first for more molecules
          connected to it, then fills the rest of the batch with other strong pairs. The model learns from groups of related molecules
          instead of scattered ones.
        </p>
        <p>
          My first version used brute force and took 3 minutes 36 seconds to build 100 batches from a 3.7 million row dataset. Rebuilding
          it on a NetworkX graph brought that down to 0.007 seconds. The molecules it targets ended up with 6x more representation in the
          test set.
        </p>
      </Story>

      <Story id="search" title="Search across a million molecules" stat="1M molecules" media={<SearchSteps />}>
        <p>
          Chemists wanted to take a list of molecules and find the closest matches in 3D across a whole library. I built a BigQuery
          workflow for it: it loads the latest model checkpoint to turn molecules into vectors, uploads them in a table split by library
          with a vector index, and runs the search.
        </p>
        <p>
          The index uses approximate nearest neighbour search, which skips most of the comparisons for a small loss in accuracy, so a
          search over 1 million molecules stays fast and cheap. Searching within one library cuts the cost further.
        </p>
      </Story>

      <Closing tools={JOB.tools} topic="GSK" />
    </CaseStudyPage>
  );
}
