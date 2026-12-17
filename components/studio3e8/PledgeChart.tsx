/**
 * Kickstarter pledges over the first 13 days, from the team's pledge-tracker posts.
 * Values are the running total at each post; the line stops at the Dec 13 peak.
 */
const GOAL = 308_000;
const POINTS: { day: number; pledged: number }[] = [
  { day: 0, pledged: 0 },
  { day: 0.95, pledged: 100_022 }, // Dec 1, 10:40 PM, 31 backers
  { day: 3.7, pledged: 169_041 }, // Dec 4, 50 backers
  { day: 4.85, pledged: 205_957 }, // Dec 5, 62 backers
  { day: 6.6, pledged: 225_728 }, // Dec 7, 68 backers
  { day: 8.9, pledged: 244_716 }, // Dec 9, 76 backers
  { day: 12.6, pledged: 265_481 }, // Dec 13, 83 backers (peak)
];

const W = 516;
const H = 220; // plot height; the goal line sits at the top
const TOP = 10;
const x = (day: number) => (day / 13) * W;
const y = (v: number) => TOP + H - (v / GOAL) * H;

export default function PledgeChart() {
  const line = POINTS.map((p) => `${x(p.day).toFixed(1)},${y(p.pledged).toFixed(1)}`).join(" ");
  const first = POINTS[1];
  const peak = POINTS[POINTS.length - 1];

  return (
    <figure className="m-0 flex flex-col gap-2.5 rounded-lg border border-[#e7dcc6] bg-[#fffdf6] px-5 pb-4 pt-5">
      <figcaption className="flex justify-between text-[13px] text-[#5a4e44]">
        <span className="font-semibold text-[#2a2320]">Pledged, first 13 days</span>
        <span>Goal $308K</span>
      </figcaption>
      <svg
        role="img"
        aria-label="Pledges climbed from zero to $100K on day one and $265K by day 13, 86 percent of the $308K goal"
        viewBox={`0 0 ${W} 250`}
        className="block h-auto w-full overflow-visible"
      >
        <line x1="0" y1={TOP} x2={W} y2={TOP} stroke="#3e5c76" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="0" y1={TOP + H} x2={W} y2={TOP + H} stroke="#e7dcc6" />
        <polyline points={line} fill="none" stroke="#b8733f" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={x(first.day)} cy={y(first.pledged)} r="5" fill="#b8733f" />
        <circle cx={x(peak.day)} cy={y(peak.pledged)} r="5" fill="#b8733f" />
        <text x={x(first.day) + 10} y={y(first.pledged) + 16} fontSize="13" fill="#2a2320">
          $100K · day 1
        </text>
        <text x={x(peak.day) - 8} y={y(peak.pledged) + 22} textAnchor="end" fontSize="13" fill="#2a2320">
          $265K · day 13
        </text>
        <text x="0" y="247" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fill="#5a4e44">
          DEC 1
        </text>
        <text x={W} y="247" textAnchor="end" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fill="#5a4e44">
          DEC 13
        </text>
      </svg>
      <a
        href="https://www.kickstarter.com/projects/studio-3e8/mesa-1-metal-3d-printing-on-your-desktop"
        target="_blank"
        rel="noopener noreferrer"
        className="self-start text-[13px] text-[#3a2e26] underline underline-offset-4 hover:text-[#2a2320]"
      >
        See the campaign on Kickstarter ↗<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </figure>
  );
}
