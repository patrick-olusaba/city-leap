/** A draped rope net: diamond mesh over a dome, every cord sagging between two knots. */
const ROWS = 9;
const COLS = 8;

type P = [number, number];
const node = (row: number, col: number): P => {
  const v = row / ROWS; // 0 = crown, 1 = hem
  const u = ((col + (row % 2) / 2) / (COLS - 0.5)) * 2 - 1;
  const half = 16 + 82 * Math.pow(v, 0.45); // bell shape
  const wrinkle = Math.sin(row * 2.3 + col * 1.7) * 3;
  return [100 + u * half + wrinkle, 16 + v * 176 + (1 - u * u) * -10 * (1 - v) + u * u * 14 * (1 - v) + wrinkle / 2];
};

const f = ([x, y]: P) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const cord = (a: P, b: P, sag = 5) => `M${f(a)}Q${f([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag])} ${f(b)}`;

const knots: P[] = [];
const cords: string[] = [];
for (let r = 0; r <= ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    knots.push(node(r, c));
    if (r === ROWS) continue;
    cords.push(cord(node(r, c), node(r + 1, c)));
    const d = r % 2 ? c + 1 : c - 1; // the other diagonal
    if (d >= 0 && d < COLS) cords.push(cord(node(r, c), node(r + 1, d)));
  }
}
const edge = [0, COLS - 1].flatMap((c) => Array.from({ length: ROWS }, (_, r) => cord(node(r, c), node(r + 1, c), 3)));
const crown = Array.from({ length: COLS - 1 }, (_, c) => cord(node(0, c), node(0, c + 1), -4));
const hem = Array.from({ length: COLS - 1 }, (_, c) => cord(node(ROWS, c), node(ROWS, c + 1), 9));
const mesh = cords.join('');
const border = [...edge, ...crown, ...hem].join('');

/** Outline, rope, then a dashed highlight that reads as twisted fibre. */
function Rope({ d, width }: { d: string; width: number }) {
  return (
    <>
      <path d={d} stroke="#2b1a08" strokeWidth={width + 2.2} />
      <path d={d} stroke="#b98a4a" strokeWidth={width} />
      <path d={d} stroke="#f4dba6" strokeWidth={width * 0.45} strokeDasharray="2.5 3" />
    </>
  );
}

export function Net() {
  return (
    <div className="fx fx--net">
      <svg viewBox="0 0 200 210" preserveAspectRatio="none" fill="none" strokeLinecap="round">
        <Rope d="M100 6V-240" width={5} />
        <Rope d={mesh} width={2.4} />
        <Rope d={border} width={4.2} />
        {knots.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="2.6" fill="#8a5f2c" stroke="#2b1a08" strokeWidth="1" />)}
        <circle cx="100" cy="8" r="9" fill="#8a5f2c" stroke="#2b1a08" strokeWidth="2.5" />
        {Array.from({ length: COLS }, (_, c) => node(ROWS, c)).map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y + 6})`}>
            <ellipse rx="7" ry="8" fill="#39435a" stroke="#0d1322" strokeWidth="2" />
            <ellipse cx="-2" cy="-3" rx="2" ry="2.6" fill="#aab6cf" />
          </g>
        ))}
      </svg>
      <div className="fx__dust">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}
