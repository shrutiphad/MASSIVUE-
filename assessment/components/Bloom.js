/* The bloom: five petals, one for each area. During the test they fill as you answer; on the result their length is your score. */
import { motion } from "framer-motion";
import { SKILLS as AREAS } from "../lib/engine";
import { COLOR, SHORT } from "../lib/site";

export const petal = (l, w = l * 0.5) => `M0 0C${w * 0.95} ${-l * 0.3} ${w * 1.1} ${-l} 0 ${-l}C${-w * 1.1} ${-l} ${-w * 0.95} ${-l * 0.3} 0 0Z`;
const EASE = [0.16, 1, 0.3, 1];
/* where the names stand, around a petal length of 100 */
const NAME = [[0, -112, "middle"], [103, -34, "start"], [68, 104, "start"], [-68, 104, "end"], [-103, -34, "end"]];

/* values: 0 to 1 for each area key */
export default function Bloom({ values, names = false, grow = false, label, className = "" }) {
  return (
    <svg className={`bloom ${className}`} viewBox={names ? "-180 -132 360 252" : "-106 -106 212 196"} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {AREAS.map((a, i) => (
        <g key={a.key} transform={`rotate(${i * 72})`}>
          <path className="petal-0" d={petal(100)} />
          <motion.path d={petal(100)} fill={COLOR[a.key]} style={{ originX: 0.5, originY: 1 }}
            initial={{ scale: grow ? 0 : values[a.key] ?? 0 }} animate={{ scale: values[a.key] ?? 0 }} transition={{ duration: grow ? 1 : 0.5, delay: grow ? 0.15 + i * 0.12 : 0, ease: EASE }} />
        </g>
      ))}
      <circle r="5" className="bloom-c" />
      {names && AREAS.map((a, i) => <text key={a.key} x={NAME[i][0]} y={NAME[i][1]} textAnchor={NAME[i][2]}>{SHORT[a.key]}</text>)}
    </svg>
  );
}
