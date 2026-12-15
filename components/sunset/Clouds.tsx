/**
 * Flat cartoon clouds that float in the sky behind the page. Each cloud is a few circles on a
 * rounded base, all one colour, so together they read as one clean shape with a flat bottom.
 * Their colour comes from the --cloud CSS variable, which <Sky> blends as you scroll.
 */
type Shape = { circles: [number, number, number][]; base: [number, number, number, number] };

// viewBox is 0 0 200 100 for every shape; base = [x, y, width, height] of the flat bottom
const SHAPES: Shape[] = [
  { circles: [[52, 66, 26], [92, 50, 38], [138, 60, 30], [166, 74, 18]], base: [30, 66, 150, 30] },
  { circles: [[60, 62, 30], [108, 56, 36], [146, 70, 22]], base: [36, 66, 128, 30] },
  { circles: [[44, 72, 18], [78, 58, 28], [118, 46, 36], [156, 66, 24]], base: [28, 70, 150, 26] },
];

const CLOUDS = [
  { shape: 0, left: "5vw", top: "16vh", width: "clamp(150px, 20vw, 280px)", drift: 95, delay: 0 },
  { shape: 1, left: "56vw", top: "12vh", width: "clamp(110px, 13vw, 190px)", drift: 120, delay: -40 },
  { shape: 2, left: "30vw", top: "60vh", width: "clamp(160px, 22vw, 300px)", drift: 105, delay: -20 },
  { shape: 1, left: "76vw", top: "44vh", width: "clamp(120px, 15vw, 210px)", drift: 130, delay: -70 },
  { shape: 0, left: "10vw", top: "82vh", width: "clamp(100px, 12vw, 170px)", drift: 110, delay: -55 },
];

function Cloud({ shape }: { shape: Shape }) {
  const [x, y, w, h] = shape.base;
  return (
    <svg viewBox="0 0 200 100" className="block h-auto w-full" aria-hidden="true">
      <g fill="var(--cloud, #ffffff)">
        {shape.circles.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
        <rect x={x} y={y} width={w} height={h} rx={h / 2} />
      </g>
    </svg>
  );
}

export default function Clouds() {
  return (
    <>
      <style>{`
        @keyframes cloud-drift { from { transform: translateX(-3vw) } to { transform: translateX(3vw) } }
        .cloud-drift { animation: cloud-drift ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .cloud-drift { animation: none } }
      `}</style>
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="cloud-drift absolute"
          style={{
            left: c.left,
            top: c.top,
            width: c.width,
            animationDuration: `${c.drift}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          <Cloud shape={SHAPES[c.shape]} />
        </div>
      ))}
    </>
  );
}
