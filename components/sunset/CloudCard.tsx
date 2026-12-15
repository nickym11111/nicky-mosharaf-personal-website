/**
 * A text card shaped like a flat cartoon cloud: a white rounded body with puffs along its top.
 * Puff positions and sizes are percentages of the card's width, so the shape scales with it
 * (smaller puffs on a phone). Cards bob gently; they stay still for reduced motion.
 */
type Puff = { x: number; r: number; dy: number }; // centre x and radius as % of width, dy in px

const SHAPES: Puff[][] = [
  [
    { x: 14.7, r: 9.6, dy: 0 },
    { x: 41.3, r: 14, dy: -30 },
    { x: 72, r: 11, dy: -12 },
    { x: 90.7, r: 6.7, dy: 14 },
  ],
  [
    { x: 18.8, r: 11, dy: -6 },
    { x: 56.3, r: 13.3, dy: -16 },
    { x: 85.9, r: 8.1, dy: 6 },
  ],
  [
    { x: 10.7, r: 6.7, dy: 4 },
    { x: 33.3, r: 10.4, dy: -20 },
    { x: 60, r: 13.3, dy: -38 },
    { x: 85.3, r: 8.9, dy: -6 },
  ],
];

export default function CloudCard({
  shape = 0,
  bob = 7,
  className = "",
  children,
}: {
  shape?: 0 | 1 | 2;
  /** Seconds per bob; give neighbouring cards different values so they don't move together. */
  bob?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`cloud-bob relative ${className}`} style={{ animationDuration: `${bob}s` }}>
      {SHAPES[shape].map((p) => (
        <div
          key={p.x}
          aria-hidden="true"
          className="absolute top-0 aspect-square rounded-full bg-white"
          style={{
            left: `${p.x - p.r}%`,
            width: `${p.r * 2}%`,
            transform: `translateY(calc(-50% + ${p.dy}px))`,
          }}
        />
      ))}
      <div className="relative rounded-[40px] bg-white px-7 py-7 sm:rounded-[56px] sm:px-10 sm:py-8">{children}</div>
    </div>
  );
}

/** The keyframes for CloudCard's gentle bob; render once on the page. */
export function CloudCardStyles() {
  return (
    <style>{`
      @keyframes cloud-bob { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
      .cloud-bob { animation: cloud-bob ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) { .cloud-bob { animation: none } }
    `}</style>
  );
}
