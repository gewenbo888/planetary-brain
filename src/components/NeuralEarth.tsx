"use client";

import { motion } from "framer-motion";

// Fixed pseudo-coordinates for 32 sensor nodes on a stylized globe.
// Computed once; deterministic so SSR matches client.
const NODES = Array.from({ length: 36 }).map((_, i) => {
  const lon = (i * 47) % 360 - 180;
  const lat = ((i * 31) % 140) - 70;
  return { lon, lat, key: i };
});

function project(lon: number, lat: number, R: number) {
  const phi = (lat * Math.PI) / 180;
  const theta = (lon * Math.PI) / 180;
  const x = R * Math.cos(phi) * Math.sin(theta);
  const y = R * Math.sin(phi);
  const z = R * Math.cos(phi) * Math.cos(theta);
  return { x, y, z };
}

export function NeuralEarth({ size = 560 }: { size?: number }) {
  const R = size * 0.42;
  const cx = size / 2;
  const cy = size / 2;
  const visible = NODES.map((n) => ({ ...n, ...project(n.lon, n.lat, R) }))
    .filter((p) => p.z > -R * 0.05);

  // Build a sparse connectivity graph among visible front-hemisphere nodes
  const edges: Array<[number, number]> = [];
  for (let i = 0; i < visible.length; i++) {
    for (let j = i + 1; j < visible.length; j++) {
      const a = visible[i];
      const b = visible[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < R * 0.55 && (i * 7 + j * 3) % 5 === 0) edges.push([i, j]);
    }
  }

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full">
      <defs>
        <radialGradient id="earth-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4d8bff" stopOpacity="0.18" />
          <stop offset="65%" stopColor="#0c1726" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#04060c" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="earth-rim" cx="50%" cy="50%" r="50%">
          <stop offset="80%" stopColor="#4d8bff" stopOpacity="0" />
          <stop offset="100%" stopColor="#4d8bff" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      {/* outer orbit rings */}
      <g transform={`translate(${cx} ${cy})`} fill="none">
        <motion.circle
          r={R * 1.18}
          stroke="#4d8bff"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 8"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          r={R * 1.32}
          stroke="#a47df4"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="2 12"
          initial={{ rotate: 0 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 130, repeat: Infinity, ease: "linear" }}
        />
      </g>

      {/* earth body */}
      <circle cx={cx} cy={cy} r={R} fill="url(#earth-core)" />
      <circle cx={cx} cy={cy} r={R} fill="url(#earth-rim)" />

      {/* parallels and meridians */}
      <g stroke="#4d8bff" strokeOpacity="0.22" fill="none" strokeWidth="0.6">
        {[-60, -30, 0, 30, 60].map((lat) => {
          const phi = (lat * Math.PI) / 180;
          const ry = R * Math.cos(phi) * 0.0;
          const cyy = cy - R * Math.sin(phi);
          const rxx = R * Math.cos(phi);
          return <ellipse key={lat} cx={cx} cy={cyy} rx={rxx} ry={ry === 0 ? Math.max(1, rxx * 0.18) : ry} />;
        })}
        {[-60, -30, 0, 30, 60].map((lon) => {
          const theta = (lon * Math.PI) / 180;
          const rx = R * Math.abs(Math.sin(theta));
          return <ellipse key={lon} cx={cx} cy={cy} rx={rx === 0 ? 0.5 : rx} ry={R} />;
        })}
      </g>

      {/* equator + axis tilt */}
      <ellipse cx={cx} cy={cy} rx={R} ry={R * 0.18} fill="none" stroke="#4d8bff" strokeOpacity="0.45" strokeWidth="0.8" />

      {/* edges (signal arcs) */}
      <g>
        {edges.map(([i, j], k) => {
          const a = visible[i];
          const b = visible[j];
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const liftZ = Math.max(0, (R - Math.hypot(mx, my)) * 0.35);
          const lift = liftZ / R;
          const cpy = my - (R * 0.18) * (0.4 + lift);
          const d = `M ${cx + a.x} ${cy - a.y} Q ${cx + mx} ${cy - cpy} ${cx + b.x} ${cy - b.y}`;
          const stroke = k % 3 === 0 ? "#3ed8a3" : k % 3 === 1 ? "#4d8bff" : "#a47df4";
          return (
            <g key={`${i}-${j}`}>
              <path d={d} stroke={stroke} strokeOpacity="0.32" strokeWidth="0.6" fill="none" />
              <path
                d={d}
                stroke={stroke}
                strokeOpacity="0.95"
                strokeWidth="1.1"
                fill="none"
                strokeDasharray="4 24"
                style={{ animation: `dataflow ${3 + (k % 5)}s linear infinite` }}
              />
            </g>
          );
        })}
      </g>

      {/* nodes */}
      <g>
        {visible.map((p, i) => {
          const c = i % 3 === 0 ? "#3ed8a3" : i % 3 === 1 ? "#4d8bff" : "#a47df4";
          const r = 1.6 + (p.z / R) * 1.4;
          return (
            <g key={p.key} transform={`translate(${cx + p.x} ${cy - p.y})`}>
              <circle r={r * 3.4} fill={c} opacity={0.08} />
              <motion.circle
                r={r}
                fill={c}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2 + (i % 4) * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.07 }}
              />
            </g>
          );
        })}
      </g>

      <style>{`
        @keyframes dataflow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -28; }
        }
      `}</style>
    </svg>
  );
}
