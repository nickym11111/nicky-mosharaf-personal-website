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

      <Story id="3d" title="Seeing molecules in 3D" stat="2.5x more alike in 3D" media={
          <div className="flex flex-col gap-4">
            <MoleculeCompare />
            <ModelFlow />
          </div>
        }>
        <p>
          Chemists have historically compared molecules by their 2D structure, but in reality molecules interact in 3D. In drug
          discovery, pairs of molecules with low 2D similarity but high 3D similarity are frequently missed in similarity searches, which
          makes them valuable and underused. The two molecules below are an example of this distinction. The issue is that the 3D
          comparison costs far more to compute.
        </p>
        <p>
          Therefore, our team was building a model that predicts 3D similarity accurately, trained on 3D scores we had already
          calculated, so chemists could get results much faster than by brute-force computation. I worked on three parts of making that
          model useful: training it reliably, feeding it better batches, and searching with it.
        </p>
      </Story>

      <Story id="training" label="PART 1 OF 3" title="Making training reliable" stat="3-day training runs" media={<TrainingBeforeAfter />}>
        <p>
          When I took over the project, the training code was written in plain PyTorch, with hand-written training loops and
          checkpointing. A run took about three days on an early, unreliable GPU cluster, and when it crashed there was no way to resume,
          so the work was lost. Each run also wrote static plots to its own files, which made runs hard to compare.
        </p>
        <p>
          I rebuilt it with PyTorch Lightning, which replaced most of that hand-written code. Training now restarts from the last
          checkpoint, and training across several GPUs works without manual setup. Every run logs to one live TensorBoard dashboard, so
          we could watch loss and accuracy as a run trained and compare model variations side by side. The best run reached an R² of 0.87
          on the test set, and it&apos;s the model used for search in part 3.
        </p>
        <p>Runs still took three days, though, which pointed to the next problem: choosing better data to train on.</p>
      </Story>

      <Story id="batches" label="PART 2 OF 3" title="Smarter batches on a graph" stat="3 min 36 s → 0.007 s" media={<BatchFigure />}>
        <p>
          Training batches were picked at random, so the model rarely saw the pairs that matter most. Within a batch, the model compares
          every molecule with every other one, and in a random batch most of those comparisons score close to zero, which gives it little
          to learn from.
        </p>
        <p>
          I wrote a GraphBatchSampler to fill batches with related molecules instead. It starts from a valuable pair, one with a 2D
          similarity below 0.1 but a 3D similarity above 0.4, and searches depth-first for more molecules linked to it above 0.3 in 3D.
          Then it fills the rest of the batch with other strong pairs, so most comparisons in a batch say something real about how
          molecules relate.
        </p>
        <p>
          I started with brute force to get something working and learn the dataset, which showed me the data was already clustered, so
          the clusters it built often came out one-sided. It was also slow: 3 minutes 36 seconds to build 100 batches from a 3.7 million
          row dataset. Rebuilding it on a NetworkX graph brought that down to 0.007 seconds, and in a scaling test on graphs from 2,000 to
          3 million rows, total build time fell from 3 minutes 7 seconds to 25 seconds. The molecules it targets ended up with 6x more
          representation in the test set.
        </p>
      </Story>

      <Story id="search" label="PART 3 OF 3" title="Search across a million molecules" stat="1M molecules" media={<SearchSteps />}>
        <p>
          Chemists wanted to take a list of molecules and find the closest matches in 3D across a whole DNA-encoded library (DEL). I
          built a BigQuery workflow for it: it loads the latest model checkpoint to turn molecules into vectors, uploads them in a table
          split by library with a vector index, and runs the search. Chemists can ask for the top K closest matches or for every molecule
          within a set distance, and filter either one to a single library.
        </p>
        <p>
          The index uses approximate nearest neighbour search, which skips most of the comparisons but keeps 95–99% of the accuracy of
          checking every vector, so a search over 1 million molecules stays fast and cheap. Searching within one library cuts the cost
          further.
        </p>
        <p>
          To make sure the shortcut wasn&apos;t missing matches, I also built a benchmark that works out how many top matches a search
          needs to return to catch every molecule within a given distance.
        </p>
      </Story>

      <Closing tools={JOB.tools} topic="GSK" />
    </CaseStudyPage>
  );
}
