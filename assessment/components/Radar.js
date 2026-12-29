/* Five areas, 0 to 8. The same numbers stand next to it as bars. */
const CX = 220, CY = 172, R = 118;
const LINES = { knowledge: ["AI Knowledge"], daily: ["AI in", "Daily Work"], checking: ["Checking", "AI Output"], safe: ["Safe &", "Fair Use"], growth: ["Growth", "& Impact"] };
const at = (i, r) => { const t = (-90 + i * 72) * Math.PI / 180; return [CX + r * Math.cos(t), CY + r * Math.sin(t)]; };
const shape = (r) => [0, 1, 2, 3, 4].map((i) => at(i, r(i)).map((x) => x.toFixed(1)).join(",")).join(" ");

export default function Radar({ areas }) {
  return (
    <svg className="radar" viewBox="0 0 440 320" width="440" height="320" role="img" aria-label={`Score by area: ${areas.map((a) => `${a.name} ${a.score} out of 8`).join(", ")}`}>
      {[2, 4, 6, 8].map((s) => <polygon key={s} points={shape(() => (R * s) / 8)} fill="none" stroke="#D5E0EA" />)}
      {areas.map((a, i) => { const [x, y] = at(i, R); return <line key={a.key} x1={CX} y1={CY} x2={x} y2={y} stroke="#D5E0EA" />; })}
      <polygon points={shape((i) => (R * areas[i].score) / 8)} fill="#1F6FA8" fillOpacity=".16" stroke="#1F6FA8" strokeWidth="2" strokeLinejoin="round" />
      {areas.map((a, i) => { const [x, y] = at(i, (R * a.score) / 8); return <circle key={a.key} cx={x} cy={y} r="5" fill="#1F6FA8" stroke="#fff" strokeWidth="2" />; })}
      {areas.map((a, i) => {
        const [x, y] = at(i, R + 16), lines = LINES[a.key] ?? [a.name];
        const low = i === 2 || i === 3;
        return (
          <text key={a.key} x={x} y={y + (low ? 12 : i === 0 ? -2 : -4)} textAnchor={i === 0 ? "middle" : i < 3 ? "start" : "end"} fontSize="15" fontWeight="600" fill="#0E2A47">
            {lines.map((l, k) => <tspan key={l} x={x} dy={k ? 19 : 0}>{l}</tspan>)}
          </text>
        );
      })}
    </svg>
  );
}
