/* The bloom: five petals, one for each area. During the test they fill as you answer; on the result their length is your score. */
import { motion } from "framer-motion";
import { SKILLS as AREAS } from "../lib/engine";
import { petal } from "../lib/petal";
import { COLOR, SHORT } from "../lib/site";

const EASE = [0.16, 1, 0.3, 1];
/* where the names stand, around a petal length of 100 */
const NAME = [[0, -112, "middle"], [103, -34, "start"], [68, 104, "start"], [-68, 104, "end"], [-103, -34, "end"]];

/* values: 0 to 1 for each area key */
/* one petal on its own. v = how far it has grown, 0 to 1 */
export function Petal({ skill, v = 1, ghost = false, soft = false, className = "" }) {
  return (
    <svg className={`petal ${className}`} viewBox="-42 -101 84 102" aria-hidden="true">
      {ghost && <path className="petal-0" d={petal(100)} />}
      <motion.path d={petal(100)} fill={COLOR[skill]} opacity={soft ? 0.5 : 1} style={{ originX: 0.5, originY: 1 }} initial={{ scale: 0 }} whileInView={{ scale: Math.max(0.1, v) }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }} />
    </svg>
  );
}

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
