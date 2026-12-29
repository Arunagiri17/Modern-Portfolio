"use client";

import React from "react";
import { motion } from "framer-motion";
import { SiDocker, SiFastapi, SiMysql, SiReact } from "react-icons/si";

const c = (name: string, alpha?: number) =>
  alpha === undefined ? `rgb(var(--c-${name}))` : `rgb(var(--c-${name}) / ${alpha})`;

const PURPLE = c("purple");
const AWS = c("aws");
const OK = c("ok");
const DANGER = c("danger");
const INFO = c("info");
const PANEL = c("surface");
const LINE = c("scene-line");
const INK = c("ink");
const BODY = c("body");

/** `still` is true when the visitor prefers reduced motion: scenes show their final frame. */
type SceneProps = { still: boolean };

const Frame = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 480 360" role="img" aria-label={label} className="w-full h-auto overflow-visible">
    {children}
  </svg>
);

/** Draws a stroke from nothing to full length. */
const draw = (still: boolean, delay = 0, duration = 0.8) => ({
  initial: still ? false : { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: {
    pathLength: { delay, duration, ease: "easeInOut" },
    opacity: { delay, duration: 0.01 },
  },
}) as const;

/** Springs an element into place. */
const pop = (still: boolean, delay = 0, y = 24) => ({
  initial: still ? false : { opacity: 0, y, scale: 0.85 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay, type: "spring", stiffness: 210, damping: 17 },
}) as const;

/** Keeps an element drifting gently up and down. */
const Float = ({ still, by = 7, time = 4, children }: SceneProps & { by?: number; time?: number; children: React.ReactNode }) => (
  <motion.g
    animate={still ? undefined : { y: [0, -by, 0] }}
    transition={{ duration: time, repeat: Infinity, ease: "easeInOut" }}
  >
    {children}
  </motion.g>
);

/** A soft offset shape that lifts a panel off the canvas. */
const Panel = ({ x, y, w, h, r = 16, stroke = LINE }: { x: number; y: number; w: number; h: number; r?: number; stroke?: string }) => (
  <>
    <rect x={x + 8} y={y + 12} width={w} height={h} rx={r} fill={INK} fillOpacity={0.07} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={PANEL} stroke={stroke} strokeWidth={1.5} />
  </>
);

/* 1. An ECG trace that leaves the monitor and becomes code. */
const ECG = "M28 190 H84 l12 -16 12 16 h18 l9 14 17 -92 20 124 13 -46 h20 l14 -20 16 20 H308";
const HEART = "M0 10 C-3 4 -14 2 -14 -6 C-14 -13 -4 -14 0 -7 C4 -14 14 -13 14 -6 C14 2 3 4 0 10 Z";

const HeartbeatScene = ({ still }: SceneProps) => (
  <Frame label="A heartbeat trace leaving a medical monitor and turning into a code symbol">
    <motion.g {...pop(still)}>
      <Panel x={10} y={68} w={276} h={214} r={22} />
      <g stroke={c("danger", 0.13)}>
        {[104, 132, 160, 188, 216, 244].map((y) => <path key={y} d={`M24 ${y} H272`} />)}
        {[52, 80, 108, 136, 164, 192, 220, 248].map((x) => <path key={x} d={`M${x} 90 V268`} />)}
      </g>
    </motion.g>
    <g transform="translate(46 100)">
      <motion.path
        d={HEART} fill={DANGER}
        animate={still ? undefined : { scale: [1, 1.35, 1, 1.2, 1] }}
        transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.35 }}
      />
    </g>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <motion.path d={ECG} stroke={DANGER} strokeWidth={5} {...draw(still, 0.35, 1.1)} />
      {!still && (
        <motion.path
          d={ECG} stroke={c("pulse")} strokeWidth={5}
          initial={{ pathLength: 0.07, pathOffset: 0, opacity: 0 }}
          animate={{ pathOffset: [0, 0.93], opacity: [0, 1, 1, 0] }}
          transition={{ delay: 2.2, duration: 1.4, repeat: Infinity, repeatDelay: 0.5, ease: "linear" }}
        />
      )}
    </g>
    <Float still={still}>
      <g fill="none" stroke={PURPLE} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round">
        <motion.path d="M352 140 L308 190 L352 240" {...draw(still, 1.35, 0.3)} />
        <motion.path d="M402 118 L374 262" {...draw(still, 1.55, 0.25)} />
        <motion.path d="M424 140 L468 190 L424 240" {...draw(still, 1.7, 0.3)} />
      </g>
    </Float>
  </Frame>
);

/* 2. A page assembling itself, then being clicked. */
const Chip = ({ x, y, w, text, color }: { x: number; y: number; w: number; text: string; color: string }) => (
  <>
    <rect x={x + 4} y={y + 6} width={w} height={36} rx={18} fill={INK} fillOpacity={0.08} />
    <rect x={x} y={y} width={w} height={36} rx={18} fill={PANEL} stroke={color} strokeWidth={2} />
    <text x={x + w / 2} y={y + 23} textAnchor="middle" fontSize={14} fontWeight={600} fill={color} className="font-mono">{text}</text>
  </>
);

const FrontendScene = ({ still }: SceneProps) => (
  <Frame label="A web page assembling itself block by block, then a cursor clicking its button">
    <motion.g {...pop(still)}>
      <Panel x={40} y={36} w={400} h={288} r={18} />
      <path d="M40 72 H440" stroke={LINE} strokeWidth={1.5} />
      {[DANGER, AWS, OK].map((color, i) => <circle key={color} cx={62 + i * 18} cy={54} r={5.5} fill={color} />)}
      <rect x={130} y={46} width={190} height={16} rx={8} fill={LINE} fillOpacity={0.5} />
    </motion.g>
    <motion.g {...pop(still, 0.25)}>
      <rect x={60} y={90} width={360} height={116} rx={12} fill={c("info", 0.12)} />
      <rect x={78} y={108} width={170} height={16} rx={8} fill={INK} />
      <rect x={78} y={134} width={124} height={9} rx={4.5} fill={BODY} fillOpacity={0.45} />
    </motion.g>
    <motion.g {...pop(still, 0.45)}>
      <circle cx={352} cy={148} r={38} fill={c("info", 0.28)} />
      <path d="M326 168 l18 -26 14 16 10 -12 16 22 Z" fill={INFO} />
      <circle cx={368} cy={126} r={7} fill={AWS} />
    </motion.g>
    <motion.g {...pop(still, 0.6)}>
      <motion.rect
        x={78} y={158} width={92} height={32} rx={10} fill={PURPLE}
        animate={still ? undefined : { scale: [1, 0.88, 1] }}
        transition={{ delay: 1.95, duration: 0.3 }}
      />
    </motion.g>
    {[INFO, AWS, OK].map((color, i) => (
      <motion.g key={color} {...pop(still, 0.75 + i * 0.12)}>
        <rect x={60 + i * 124} y={222} width={112} height={84} rx={12} fill={c("surface-tint")} stroke={LINE} />
        <rect x={72 + i * 124} y={234} width={24} height={24} rx={8} fill={color} />
        <rect x={72 + i * 124} y={270} width={78} height={8} rx={4} fill={BODY} fillOpacity={0.45} />
        <rect x={72 + i * 124} y={285} width={52} height={8} rx={4} fill={BODY} fillOpacity={0.25} />
      </motion.g>
    ))}
    <motion.g {...pop(still, 1.15)}>
      <Float still={still} time={3.6}><Chip x={352} y={14} w={118} text="<Hero />" color={INFO} /></Float>
    </motion.g>
    <motion.g {...pop(still, 1.3)}>
      <Float still={still} time={4.4}><Chip x={4} y={300} w={112} text="<Card />" color={PURPLE} /></Float>
    </motion.g>
    {!still && (
      <motion.circle
        cx={136} cy={176} fill="none" stroke={PURPLE} strokeWidth={3}
        initial={{ r: 6, opacity: 0 }}
        animate={{ r: 56, opacity: [0, 0.8, 0] }}
        transition={{ delay: 2.05, duration: 0.7, ease: "easeOut" }}
      />
    )}
    <motion.path
      d="M0 0 L0 27 L7.5 21 L12.5 32 L17.5 30 L12.5 19 L22 19 Z"
      fill={INK} stroke={PANEL} strokeWidth={2}
      initial={still ? false : { x: 420, y: 330, opacity: 0 }}
      animate={{ x: 134, y: 172, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.7, ease: "easeInOut" }}
    />
  </Frame>
);

/* 3. The layers behind a screen, pulled apart. */
const PLATES = [
  { y: 82, from: 98, color: INFO, name: "React", Logo: SiReact, brand: "#149ECA" },
  { y: 180, from: 0, color: PURPLE, name: "FastAPI", Logo: SiFastapi, brand: "#009688" },
  { y: 278, from: -98, color: OK, name: "MySQL", Logo: SiMysql, brand: "#4479A1" },
];
const CX = 180;
/** Lays a 100 x 100 drawing flat on a plate. */
const flat = (y: number) => `matrix(1.5 0.62 -1.5 0.62 ${CX} ${y - 62})`;

const BackendScene = ({ still }: SceneProps) => (
  <Frame label="A screen lifting away to reveal the API and database layers behind it, with data moving between them">
    {[...PLATES].reverse().map((plate) => {
      const { y, color, name, Logo, brand } = plate;
      return (
        <motion.g
          key={name}
          initial={still ? false : { y: plate.from, opacity: 0.4 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, type: "spring", stiffness: 70, damping: 13 }}
        >
          <path d={`M${CX - 150} ${y} L${CX} ${y + 62} L${CX + 150} ${y} V${y + 15} L${CX} ${y + 77} L${CX - 150} ${y + 15} Z`} fill={color} />
          <path d={`M${CX} ${y - 62} L${CX + 150} ${y} L${CX} ${y + 62} L${CX - 150} ${y} Z`} fill={PANEL} stroke={color} strokeWidth={2.5} strokeLinejoin="round" />
          {name === "React" && (
            <g transform={flat(y)}>
              <rect x={12} y={12} width={76} height={12} rx={3} fill={color} />
              <rect x={12} y={32} width={44} height={56} rx={4} fill={c("info", 0.25)} />
              <rect x={64} y={32} width={24} height={24} rx={4} fill={PURPLE} />
              <rect x={64} y={64} width={24} height={24} rx={4} fill={AWS} />
            </g>
          )}
          {/* Always white, so brand colours stay readable in the dark theme. */}
          <circle cx={CX} cy={y} r={38} fill="#FFFFFF" />
          <Logo x={CX - 29} y={y - 29} size={58} color={brand} title={name} />
        </motion.g>
      );
    })}
    {!still && [
      { x: CX - 104, from: 100, to: 268, color: PURPLE, delay: 1.3 },
      { x: CX + 104, from: 268, to: 100, color: OK, delay: 2.1 },
      { x: CX - 84, from: 108, to: 276, color: PURPLE, delay: 2.5 },
      { x: CX + 84, from: 276, to: 108, color: OK, delay: 3.2 },
    ].map((p) => (
      <motion.circle
        key={p.delay} cx={p.x} r={6} fill={p.color} stroke={PANEL} strokeWidth={2}
        initial={{ cy: p.from, opacity: 0 }}
        animate={{ cy: [p.from, p.to], opacity: [0, 1, 1, 0] }}
        transition={{ delay: p.delay, duration: 1.3, repeat: Infinity, repeatDelay: 1.1, ease: "easeInOut" }}
      />
    ))}
    {PLATES.map(({ y, color, name }, i) => (
      <motion.g key={name} {...pop(still, 1 + i * 0.15, 0)}>
        <path d={`M${CX + 152} ${y} H362`} stroke={color} strokeWidth={2} strokeDasharray="3 5" />
        <text x={370} y={y + 6} fontSize={19} fontWeight={700} fill={color}>{name}</text>
      </motion.g>
    ))}
  </Frame>
);

/* 4. A package riding through the pipeline. */
const STAGES = ["Merge", "Build", "Test", "Dev"];

const PipelineScene = ({ still }: SceneProps) => (
  <Frame label="A package moving through merge, build, test and dev, with each stage passing">
    <path d="M20 118 H460" stroke={LINE} strokeWidth={26} strokeLinecap="round" />
    <motion.path d="M20 118 H460" stroke={c("ok", 0.35)} strokeWidth={26} strokeLinecap="round" {...draw(still, 0.4, 2.3)} />
    {!still && (
      <motion.path
        d="M20 118 H460" stroke={OK} strokeWidth={3} strokeDasharray="10 16" strokeOpacity={0.7}
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -52 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
      />
    )}
    {STAGES.map((stage, i) => {
      const x = 72 + i * 112;
      const at = 0.65 + i * 0.58;
      return (
        <g key={stage}>
          <circle cx={x} cy={118} r={35} fill={PANEL} stroke={LINE} strokeWidth={4} />
          {!still && (
            <motion.circle
              cx={x} cy={118} fill="none" stroke={OK} strokeWidth={3}
              initial={{ r: 35, opacity: 0 }} animate={{ r: 58, opacity: [0, 0.7, 0] }}
              transition={{ delay: at + 0.1, duration: 0.7, ease: "easeOut" }}
            />
          )}
          <motion.circle
            cx={x} cy={118} r={35} fill={OK}
            initial={still ? false : { scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: at, type: "spring", stiffness: 260, damping: 16 }}
          />
          <motion.path
            d={`M${x - 14} 119 l10 10 19 -21`} stroke={PANEL} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round"
            {...draw(still, at + 0.15, 0.2)}
          />
          <text x={x} y={182} textAnchor="middle" fontSize={17} fontWeight={600} fill={INK}>{stage}</text>
        </g>
      );
    })}
    {!still && (
      <motion.g
        initial={{ x: 0, opacity: 0 }}
        animate={{ x: [0, 388], y: [0, -5, 0, -5, 0], opacity: [0, 1, 1, 1, 0] }}
        transition={{ delay: 0.4, duration: 2.1, ease: "linear" }}
      >
        <SiDocker x={10} y={34} size={48} color="#2496ED" title="Docker" />
      </motion.g>
    )}
    <motion.g {...pop(still, 0.15)}>
      <Panel x={36} y={214} w={408} h={120} r={16} />
      {[DANGER, AWS, OK].map((color, i) => <circle key={color} cx={56 + i * 14} cy={232} r={4} fill={color} />)}
      <g className="font-mono" fontSize={15}>
        <motion.text x={56} y={262} fill={BODY} {...pop(still, 0.5, 8)}>$ git merge feature</motion.text>
        <motion.text x={56} y={287} fill={BODY} {...pop(still, 1.5, 8)}>running checks...</motion.text>
        <motion.text x={56} y={313} fontWeight={700} fill={OK} {...pop(still, 2.75, 8)}>Pipeline passed. Dev is live.</motion.text>
      </g>
    </motion.g>
  </Frame>
);

/* 5. Official AWS architecture icons (public/aws) in orbit around the certification badge. */
const SERVICES = ["VPC", "EC2", "S3", "RDS", "IAM", "ECS"].map((name, i) => {
  const angle = (i * Math.PI) / 3 - Math.PI / 2;
  return { name, x: Math.round(240 + Math.cos(angle) * 146), y: Math.round(172 + Math.sin(angle) * 146) };
});
const spin = (still: boolean, to: number) => ({
  animate: still ? undefined : { rotate: to },
  transition: { duration: 60, repeat: Infinity, ease: "linear" },
}) as const;

const CloudScene = ({ still }: SceneProps) => (
  <Frame label="AWS services VPC, EC2, S3, RDS, IAM and ECS orbiting the AWS Certified Solutions Architect Associate badge">
    <circle cx={240} cy={180} r={104} fill={c("aws", 0.1)} />
    <motion.g {...spin(still, 360)}>
      {/* Invisible, larger than everything in the orbit, so the group always turns about the badge. */}
      <circle cx={240} cy={180} r={230} fill="none" />
      <circle cx={240} cy={180} r={146} fill="none" stroke={c("aws", 0.5)} strokeWidth={2} strokeDasharray="4 9" />
      {SERVICES.map((s, i) => (
        <motion.g key={s.name} {...spin(still, -360)}>
          <motion.g {...pop(still, 0.3 + i * 0.12, 0)}>
            <rect x={s.x - 25} y={s.y - 21} width={56} height={56} rx={12} fill={INK} fillOpacity={0.12} />
            <image href={`/aws/${s.name.toLowerCase()}.svg`} x={s.x - 28} y={s.y - 28} width={56} height={56} style={{ clipPath: "inset(0 round 12px)" }} />
            <text x={s.x} y={s.y + 47} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK}>{s.name}</text>
          </motion.g>
        </motion.g>
      ))}
    </motion.g>
    {!still && [0, 1].map((i) => (
      <motion.circle
        key={i} cx={240} cy={180} fill="none" stroke={AWS} strokeWidth={2}
        initial={{ r: 70, opacity: 0 }} animate={{ r: 130, opacity: [0, 0.5, 0] }}
        transition={{ delay: 1.6 + i * 1.3, duration: 2.6, repeat: Infinity, ease: "easeOut" }}
      />
    ))}
    <motion.g
      initial={still ? false : { scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 0.9, type: "spring", stiffness: 130, damping: 12 }}
    >
      <image href="/aws/saa-badge.png" x={155} y={95} width={170} height={170} />
    </motion.g>
  </Frame>
);

/* 6. An incident, a fix, and a recovery. */
const CALM = "M46 236 l26 -6 26 7 26 -6 22 5";
const SPIKE = "M146 236 l20 -74 15 20 24 -92 18 34 15 -24";
const RECOVER = "M238 100 l22 66 20 44 28 20 30 6 30 -7 30 6 34 -3";

const ProductionScene = ({ still }: SceneProps) => (
  <Frame label="A production error graph that spikes, then recovers after a fix, while each service turns healthy again">
    <motion.g
      animate={still ? undefined : { x: [0, -5, 6, -5, 4, 0] }}
      transition={{ delay: 1.15, duration: 0.45 }}
    >
      <motion.g {...pop(still)}>
        <Panel x={24} y={20} w={432} h={240} r={20} />
        <text x={46} y={54} fontSize={18} fontWeight={700} fill={INK}>Production errors</text>
        {[100, 145, 190, 235].map((y) => <path key={y} d={`M46 ${y} H434`} stroke={LINE} strokeOpacity={0.5} />)}
      </motion.g>
      <motion.path
        d={`${SPIKE} L238 240 H146 Z`} fill={c("danger", 0.16)}
        initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.3 }}
      />
      <g fill="none" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={CALM} stroke={OK} {...draw(still, 0.35, 0.5)} />
        <motion.path d={SPIKE} stroke={DANGER} {...draw(still, 0.85, 0.65)} />
        <motion.path d={RECOVER} stroke={OK} {...draw(still, 2.3, 0.9)} />
      </g>
      <motion.g {...pop(still, 2.05, 0)}>
        <path d="M238 84 V240" stroke={PURPLE} strokeWidth={2} strokeDasharray="5 5" />
        <rect x={246} y={118} width={104} height={28} rx={14} fill={PURPLE} />
        <text x={298} y={137} textAnchor="middle" fontSize={14} fontWeight={700} fill={c("on-accent")}>Fix shipped</text>
      </motion.g>
      {!still && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.4, 1, 0.4, 1, 0] }} transition={{ delay: 1.1, duration: 1.9 }}>
          <rect x={336} y={34} width={102} height={32} rx={16} fill={DANGER} />
          <text x={387} y={55} textAnchor="middle" fontSize={15} fontWeight={700} fill={PANEL}>Incident</text>
        </motion.g>
      )}
      <motion.g {...pop(still, 3.05, 0)}>
        <rect x={336} y={34} width={102} height={32} rx={16} fill={OK} />
        <text x={387} y={55} textAnchor="middle" fontSize={15} fontWeight={700} fill={PANEL}>Resolved</text>
      </motion.g>
    </motion.g>
    {["Web", "API", "Database"].map((name, i) => (
      <motion.g key={name} {...pop(still, 0.25 + i * 0.12)}>
        <Panel x={24 + i * 148} y={282} w={136} h={54} r={14} />
        <circle cx={48 + i * 148} cy={309} r={8} fill={OK} />
        {!still && (
          <motion.circle
            cx={48 + i * 148} cy={309} r={8} fill={DANGER}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ delay: 1.15 + i * 0.12, duration: 1.9, times: [0, 0.05, 0.9, 1] }}
          />
        )}
        <text x={66 + i * 148} y={315} fontSize={16} fontWeight={600} fill={INK}>{name}</text>
      </motion.g>
    ))}
  </Frame>
);

/* 7. The loop that never stops. */
const LOOP = "M240 180 C196 84 40 84 40 180 S196 276 240 180 S440 84 440 180 S284 276 240 180";
const STEPS = [
  { t: "Code", x: 122, y: 92, w: 84, color: INFO },
  { t: "Test", x: 122, y: 268, w: 78, color: PURPLE },
  { t: "Deploy", x: 358, y: 92, w: 98, color: AWS },
  { t: "Monitor", x: 358, y: 268, w: 108, color: OK },
];

const LoopScene = ({ still }: SceneProps) => (
  <Frame label="An endless loop of code, test, deploy and monitor">
    <defs>
      <linearGradient id="journey-loop" gradientUnits="userSpaceOnUse" x1={40} y1={0} x2={440} y2={0}>
        <stop offset="0" style={{ stopColor: INFO }} />
        <stop offset="0.5" style={{ stopColor: PURPLE }} />
        <stop offset="1" style={{ stopColor: AWS }} />
      </linearGradient>
    </defs>
    <g fill="none" strokeLinecap="round">
      <path d={LOOP} stroke={c("track")} strokeWidth={46} />
      <motion.path d={LOOP} stroke="url(#journey-loop)" strokeWidth={24} {...draw(still, 0.2, 1.4)} />
      {!still && (
        <motion.path
          d={LOOP} stroke={PANEL} strokeWidth={7}
          initial={{ pathLength: 0.1, pathSpacing: 0.9, pathOffset: 0, opacity: 0 }}
          animate={{ pathOffset: 1, opacity: 1 }}
          transition={{
            pathOffset: { duration: 3.6, repeat: Infinity, ease: "linear" },
            opacity: { delay: 1.4, duration: 0.3 },
          }}
        />
      )}
    </g>
    {STEPS.map((s, i) => (
      <motion.g key={s.t} {...pop(still, 0.6 + i * 0.2)}>
        <Float still={still} by={4} time={3.4 + i * 0.4}>
          <rect x={s.x - s.w / 2 + 3} y={s.y - 15} width={s.w} height={40} rx={20} fill={INK} fillOpacity={0.09} />
          <rect x={s.x - s.w / 2} y={s.y - 20} width={s.w} height={40} rx={20} fill={PANEL} stroke={s.color} strokeWidth={2.5} />
          <text x={s.x} y={s.y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={s.color}>{s.t}</text>
        </Float>
      </motion.g>
    ))}
    {!still && Array.from({ length: 14 }, (_, i) => {
      const angle = (i / 14) * Math.PI * 2;
      return (
        <motion.circle
          key={i} r={i % 2 ? 5 : 3.5} fill={[INFO, PURPLE, AWS, OK][i % 4]}
          initial={{ cx: 240, cy: 180, opacity: 0 }}
          animate={{ cx: 240 + Math.round(Math.cos(angle) * 230), cy: 180 + Math.round(Math.sin(angle) * 165), opacity: [0, 1, 0] }}
          transition={{ delay: 1.5, duration: 1.2, ease: "easeOut" }}
        />
      );
    })}
  </Frame>
);

export const scenes = {
  heartbeat: HeartbeatScene,
  frontend: FrontendScene,
  backend: BackendScene,
  pipeline: PipelineScene,
  cloud: CloudScene,
  production: ProductionScene,
  loop: LoopScene,
};

export type SceneName = keyof typeof scenes;
