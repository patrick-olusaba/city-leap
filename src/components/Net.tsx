/** A loose weighted net draped over the runner: no rope or handle, wider than they are, with a wavy hem. */
const GROUND = 184;

/** u runs left to right, v from the ridge (0) down to the hem (1). */
const point = (u: number, v: number): [number, number] => {
  const hill = Math.exp(-Math.pow(Math.abs(u - 0.57) / 0.33, 2.8));
  const hem = GROUND + 8 * Math.sin(u * 23) + 4 * Math.sin(u * 9);
  const taper = Math.pow(Math.sin(Math.PI * u), 0.8); // 0 at both ends, so the net closes onto the road
  const ridge = hem - (30 + 160 * hill + 5 * Math.sin(u * 17)) * taper;
  const drape = Math.pow(v, 0.85); // cords bunch near the ridge
  return [6 + u * 288 + 7 * Math.sin(v * 5 + u * 11) * v * (1 - v), ridge + (hem - ridge) * drape];
};

const path = (at: (t: number) => [number, number], steps = 14) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const u = at(i / steps);
    const [x, y] = point(Math.min(1, Math.max(0, u[0])), u[1]);
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join('');

const LEAN = 0.22;
const cords: string[] = [];
for (let s = -LEAN; s <= 1 + 0.001; s += 0.055) {
  // two slanted families cross into diamonds
  for (const dir of [1, -1]) {
    const from = dir > 0 ? s : s + LEAN;
    const t0 = Math.max(0, Math.min(1, -from / (dir * LEAN)));
    const t1 = Math.max(0, Math.min(1, (1 - from) / (dir * LEAN)));
    const [a, b] = dir > 0 ? [t0, t1] : [t1, t0];
    if (b - a > 0.02) cords.push(path((t) => { const v = a + (b - a) * t; return [from + dir * LEAN * v, v]; }));
  }
}
const mesh = cords.join('');
const edge = path((t) => [t, 1], 60) + path((t) => [t, 0], 60);
const weights = [0.01, 0.2, 0.45, 0.72, 0.99].map((u) => point(u, 1));

export function Net() {
  return (
    <div className="fx fx--net">
      <svg viewBox="0 0 300 200" preserveAspectRatio="none" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={mesh} stroke="#fff" strokeOpacity=".55" strokeWidth="2.6" />
        <path d={mesh} stroke="#1a1c28" strokeWidth="1.1" />
        <path d={edge} stroke="#1a1c28" strokeWidth="1.8" />
        {weights.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y + 3} r="6.5" fill="#0c0e16" />
            <circle cx={x - 2} cy={y + 1} r="1.8" fill="#8f9bb5" />
          </g>
        ))}
      </svg>
      <div className="fx__dust">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}
