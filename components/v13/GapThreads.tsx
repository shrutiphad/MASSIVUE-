"use client";
import { useEffect, useRef, type RefObject } from "react";
import type { MotionValue } from "framer-motion";

type RGB = [number, number, number];
const INK: RGB = [14, 42, 71], BLUE: RGB = [31, 111, 168], SKY: RGB = [141, 184, 221], WHITE: RGB = [255, 255, 255];
const LOOSE: RGB[] = [INK, BLUE, [194, 129, 31], INK, [214, 90, 58], BLUE, [47, 133, 89]];   // navy, blue, amber, coral, green
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const blend = (a: RGB, b: RGB, t: number): RGB => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

/* Loose threads → one stream.
   progress (scroll): 0.27–0.52 pulls every thread through the MASSIVUE Academy knot, left to right.
   step 2 (clock): threads turn light and small lights run along them towards the right.
   Drawn only while the section is on screen. */
export default function GapThreads({ progress, step, knot, reach }:
  { progress: MotionValue<number>; step: number; knot: RefObject<HTMLElement | null>; reach: "tangled" | "short" }) {
  const cv = useRef<HTMLCanvasElement | null>(null);
  const stepRef = useRef(step);
  useEffect(() => { stepRef.current = step; }, [step]);

  useEffect(() => {
    const c = cv.current, g = c?.getContext("2d");
    if (!c || !g) return;
    let W = 0, H = 0, cx = 0, cy = 0, phone = false, raf = 0, last = 0, clock = 0, light = 0;
    const fit = () => {
      const r = c.getBoundingClientRect(), k = knot.current?.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height; phone = window.innerWidth < 960;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = k ? k.left - r.left + k.width / 2 : W / 2;
      cy = k ? k.top - r.top + k.height / 2 : H * 0.8;
    };
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; clock += dt;
      const p = progress.get();
      const pull = clamp((p - 0.27) / 0.25);
      const goal = stepRef.current === 2 ? 1 : 0;
      light += (goal - light) * Math.min(1, dt * 5);
      const N = phone ? 22 : 44, P = phone ? 40 : 72;
      const wild = phone ? Math.min(120, H * 0.2) : Math.min(240, H * 0.28);
      const fanL = phone ? 40 : 84, fanR = phone ? 26 : 52, mid = cx / W;
      const room = clamp((H - cy - (phone ? 50 : 72)) / (wild * 0.85));
      g.clearRect(0, 0, W, H);
      g.lineCap = "round"; g.lineJoin = "round";
      for (let i = 0; i < N; i++) {
        const o = (i / (N - 1)) * 2 - 1;                       // place in the ordered stream, -1 top to 1 bottom
        const a = rnd(i), b = rnd(i + 50), d = rnd(i + 100), e = rnd(i + 150);
        const lucky = reach === "short" ? i % 11 === 4 : a > 0.45;
        const len = lucky ? 1.02 : reach === "short" ? 0.2 + 0.42 * a : 0.38 + 0.6 * b;
        const end = mix(len, 1.02, smooth(pull * 1.5 - 0.3));
        const f1 = 0.6 + 1.1 * b, f2 = 1.5 + 1.8 * d, dir = i % 2 ? 1 : -1;
        const col = blend(blend(LOOSE[i % LOOSE.length], BLUE, smooth(pull * 1.4)), i % 4 ? SKY : WHITE, light);
        g.strokeStyle = `rgba(${col.map(Math.round).join()},${mix(mix(0.55, 0.8, pull), 0.72, light)})`;
        g.lineWidth = phone ? mix(1.5, 1.3, pull) : mix(1.9, 1.5, pull);
        let x = 0, y = 0;
        const at = (u: number) => {
          const k = smooth(pull * 1.7 - u * 0.7);              // order travels left to right
          const drift = wild * (0.32 * (a * 2 - 1)
            + (0.25 + 0.75 * u) * (0.42 * Math.sin(6.283 * (f1 * u + c1) + clock * 0.45 * dir) + 0.26 * Math.sin(6.283 * (f2 * u + e) - clock * 0.7))) - wild * 0.12;
          const loose = cy + (drift > 0 ? drift * room : drift);   // stay clear of the labels underneath
          const s = u < mid ? 1 - smooth(u / mid) : smooth((u - mid) / ((1 - mid) * 0.72));
          const neat = cy + o * (3 + (u < mid ? fanL : fanR) * s);
          return mix(loose, neat, k);
        };
        const c1 = d;
        g.beginPath();
        for (let j = 0; j <= P; j++) {
          const u = (j / P) * end;
          x = u * W; y = at(u);
          if (j) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.stroke();
        const stub = (1 - smooth(pull * 2)) * (lucky ? 0 : 1); // a thread that stops short ends in a dot
        if (stub > 0.01) { g.fillStyle = `rgba(${col.map(Math.round).join()},${0.9 * stub})`; g.beginPath(); g.arc(x, y, phone ? 2.8 : 3.8, 0, 6.283); g.fill(); }
        if (light > 0.05 && i % 2 === 0) {                     // lights running along the stream
          const u = (clock * (0.16 + 0.1 * b) + a) % 1;
          g.fillStyle = `rgba(255,255,255,${0.95 * light * Math.sin(Math.PI * u)})`;
          g.beginPath(); g.arc(u * W, at(u), phone ? 1.9 : 2.6, 0, 6.283); g.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(c);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())); io.observe(c);
    return () => { stop(); ro.disconnect(); io.disconnect(); };
  }, [progress, knot, reach]);

  return <canvas ref={cv} className="gap-threads" aria-hidden="true" />;
}
