import Image from "next/image";

type Shot = { src: string; width: number; height: number; alt: string };

/**
 * Two screenshots of the same screen, before and after my change. Tall screens sit side by side;
 * wide ones (`stack`) go one above the other, so neither gets too small to read.
 */
export default function BeforeAfter({ before, after, stack = false, caption }: { before: Shot; after: Shot; stack?: boolean; caption?: string }) {
  return (
    <figure className="m-0 flex flex-col gap-3">
      <div className={`grid gap-4 ${stack ? "" : "grid-cols-2"}`}>
        {(
          [
            ["BEFORE", before],
            ["AFTER", after],
          ] as const
        ).map(([label, shot]) => (
          <div key={label} className="flex flex-col gap-1.5">
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes={stack ? "(min-width: 768px) 720px, 90vw" : "(min-width: 768px) 352px, 45vw"}
              className="h-auto w-full rounded-lg border border-[#e7dcc6]"
            />
            <span className="font-mono text-[11px] font-semibold tracking-[1px] text-[#5a4e44]">{label}</span>
          </div>
        ))}
      </div>
      {caption && <figcaption className="text-sm text-[#5a4e44]">{caption}</figcaption>}
    </figure>
  );
}
