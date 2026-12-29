"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MotionValue,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaRoute } from "react-icons/fa";
import { journey } from "@/data";
import { cn } from "@/utils/cn";
import { scenes } from "./Scenes";

/*
 * The story is one wide canvas. Every chapter is a place on it, a thread joins
 * the places, and scrolling moves a camera from one to the next.
 */
const LAST = journey.length - 1;
const CELL = { w: 720, h: 540 };
const GAP = 1240;
/** Size of one background dot tile: wrapping at it makes the grid look endless. */
const DOT = 16;
const HEIGHTS = [0, 280, -140, 240, -220, 180, -60];
const places = journey.map((_, i) => ({ x: i * GAP, y: HEIGHTS[i % HEIGHTS.length] }));

/** Height at which the thread meets a scene. The pipeline track sits above the middle. */
const portY = (i: number) => places[i].y + (journey[i].scene === "pipeline" ? -93 : 0);

const threads = places.slice(1).map((to, i) => {
  const from = places[i];
  // Tuck both ends slightly under the artwork so the thread looks attached.
  const x1 = from.x + CELL.w / 2 - 20;
  const x2 = to.x - CELL.w / 2 + 55;
  const [y1, y2] = [portY(i), portY(i + 1)];
  return `M${x1} ${y1} C${x1 + 260} ${y1} ${x2 - 260} ${y2} ${x2} ${y2}`;
});

const color = (name: string, alpha = 1) => `rgb(var(--c-${name}) / ${alpha})`;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

/** Splits the position into the current leg and how far along it the camera is. */
const legAt = (position: number) => {
  const leg = Math.min(Math.floor(position), LAST - 1);
  const f = position - leg;
  return { leg, camera: ease(clamp((f - 0.28) / 0.44)), light: clamp((f - 0.22) / 0.44) };
};

const Heading = () => (
  <div className="text-center px-5">
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple/40 bg-purple/10 text-purple text-xs font-semibold uppercase tracking-wider mb-3">
      <FaRoute className="text-sm" /> The story so far
    </div>
    <h2 className="heading">
      My <span className="text-purple">Journey</span>
    </h2>
    <p className="text-body text-sm md:text-base max-w-2xl mx-auto mt-3">
      I started on the front end, got curious about what was behind it, and followed my code all the way to production.
    </p>
  </div>
);

const Thread = ({ index, position }: { index: number; position: MotionValue<number> }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const length = useTransform(position, (p) => {
    const { leg, light } = legAt(p);
    return leg > index ? 1 : leg < index ? 0 : light;
  });
  const drawn = useTransform(length, (l) => (l > 0 ? 1 : 0));
  const lightOn = useTransform(length, [0, 0.05, 0.92, 1], [0, 1, 1, 0]);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);

  useMotionValueEvent(length, "change", (l) => {
    const path = pathRef.current;
    if (!path) return;
    const point = path.getPointAtLength(path.getTotalLength() * l);
    cx.set(point.x);
    cy.set(point.y);
  });

  return (
    <g fill="none">
      <defs>
        <linearGradient id={`journey-thread-${index}`}>
          <stop offset="0" style={{ stopColor: color(journey[index].color) }} />
          <stop offset="1" style={{ stopColor: color(journey[index + 1].color) }} />
        </linearGradient>
      </defs>
      <path ref={pathRef} d={threads[index]} stroke={color("scene-line")} strokeWidth={3} strokeDasharray="2 14" strokeLinecap="round" />
      <motion.path
        d={threads[index]}
        stroke={`url(#journey-thread-${index})`}
        strokeWidth={7}
        strokeLinecap="round"
        style={{ pathLength: length, opacity: drawn }}
      />
      <motion.g style={{ opacity: lightOn }}>
        <motion.circle cx={cx} cy={cy} r={34} fill={color(journey[index + 1].color, 0.18)} />
        <motion.circle cx={cx} cy={cy} r={20} fill={color(journey[index + 1].color, 0.35)} />
        <motion.circle cx={cx} cy={cy} r={10} fill={color("surface")} stroke={color(journey[index + 1].color)} strokeWidth={5} />
      </motion.g>
    </g>
  );
};

const ChapterText = ({ index, active }: { index: number; active: number }) => {
  const chapter = journey[index];
  const on = index === active;
  // Passed chapters leave upwards, coming ones wait below.
  const away = index < active ? -28 : 28;

  return (
    <motion.li
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : away }}
      transition={{ duration: on ? 0.45 : 0.2, delay: on ? 0.12 : 0 }}
      className="absolute inset-0 flex flex-col justify-start lg:justify-center"
    >
      <p className="text-sm md:text-base font-semibold mb-2 lg:mb-4" style={{ color: color(chapter.color) }}>
        {chapter.stage}
      </p>
      <h3 className="text-3xl [@media(max-height:700px)]:text-2xl md:text-4xl lg:!text-5xl 2xl:!text-6xl font-extrabold tracking-tight text-ink leading-[1.08] mb-3 lg:mb-6">
        {chapter.title.split(" ").map((word, i) => (
          <React.Fragment key={i}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
              <motion.span
                className="inline-block"
                initial={false}
                animate={{ y: on ? "0%" : "115%" }}
                transition={{ duration: on ? 0.55 : 0.2, delay: on ? 0.12 + i * 0.05 : 0, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {word}
              </motion.span>
            </span>{" "}
          </React.Fragment>
        ))}
      </h3>
      <p className="text-base [@media(max-height:700px)]:text-sm lg:!text-lg text-body leading-relaxed max-w-prose">{chapter.text}</p>
    </motion.li>
  );
};

const Story = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1440, h: 810 });
  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => setSize({ w: stage.clientWidth, h: stage.clientHeight }));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.6 });
  const position = useTransform(smooth, (p) => clamp(p) * LAST);

  useMotionValueEvent(position, "change", (p) => {
    const next = Math.round(p);
    setActive(next);
    setReached((r) => (r < 0 ? r : Math.max(r, next)));
  });

  // Wide screens keep the scene beside the text, narrow ones above it.
  const wide = size.w >= 1024;
  const zoom = wide
    ? Math.min(1.25, (size.w * 0.54) / CELL.w, (size.h * 0.76) / CELL.h)
    : Math.min(1, (size.w * 0.92) / CELL.w, (size.h * 0.38) / CELL.h);
  const focus = wide ? { x: size.w * 0.7, y: size.h * 0.47 } : { x: size.w * 0.5, y: size.h * (size.h <= 700 ? 0.26 : 0.29) };

  const camera = (p: number) => {
    const { leg, camera: t } = legAt(p);
    const [a, b] = [places[leg], places[leg + 1]];
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      // Pull back while travelling, move in on arrival.
      scale: zoom * (1 - 0.3 * Math.sin(Math.PI * t)),
    };
  };
  const scale = useTransform(position, (p) => camera(p).scale);
  const x = useTransform(position, (p) => focus.x - camera(p).x * camera(p).scale);
  const y = useTransform(position, (p) => focus.y - camera(p).y * camera(p).scale);
  const dotsX = useTransform(position, (p) => (-camera(p).x * 0.25) % DOT);
  const dotsY = useTransform(position, (p) => (-camera(p).y * 0.25) % DOT);

  // The scenes lean towards the mouse.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-11, 11]), { stiffness: 90, damping: 18 });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), { stiffness: 90, damping: 18 });
  const lean = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointerX.set(e.clientX / size.w - 0.5);
    pointerY.set(e.clientY / size.h - 0.5);
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const range = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (range * index) / LAST, behavior: "smooth" });
  };

  return (
    <div ref={trackRef} className="relative h-[620svh]">
      <motion.div
        ref={stageRef}
        onPointerMove={lean}
        onViewportEnter={() => setReached((r) => Math.max(r, active))}
        viewport={{ amount: 0.45 }}
        className="sticky top-0 h-[100svh] overflow-hidden"
      >
        {/* Mood light in the colour of the current chapter */}
        <div
          aria-hidden
          className="absolute transition-colors duration-1000"
          style={{
            left: focus.x, top: focus.y, width: 1300 * zoom, height: 1100 * zoom,
            marginLeft: -650 * zoom, marginTop: -550 * zoom,
            color: color(journey[active].color, 0.26),
            background: "radial-gradient(closest-side, currentColor, transparent)",
          }}
        />
        <motion.div
          aria-hidden
          style={{ x: dotsX, y: dotsY }}
          className="absolute -inset-4 bg-dot-slate-900/[0.16] dark:bg-dot-white/[0.14]"
        />

        {/* The canvas fades out where the text sits */}
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_48%,transparent_54%)] lg:[mask-image:linear-gradient(to_right,transparent_41%,black_46%)]">
          <motion.div className="absolute left-0 top-0" style={{ x, y, scale, transformOrigin: "0 0" }}>
            <svg aria-hidden width={1} height={1} className="absolute left-0 top-0 overflow-visible">
              {threads.map((_, i) => (
                <Thread key={i} index={i} position={position} />
              ))}
            </svg>
            {journey.map((chapter, i) => {
              const Scene = scenes[chapter.scene];
              return (
                <div
                  key={chapter.scene}
                  className="absolute"
                  style={{
                    left: places[i].x - CELL.w / 2, top: places[i].y - CELL.h / 2,
                    width: CELL.w, height: CELL.h, perspective: 1200,
                  }}
                >
                  {/* Only the current scene and its neighbours stay alive */}
                  {i <= reached && Math.abs(i - active) <= 1 && (
                    <motion.div style={{ rotateX, rotateY }}>
                      <Scene still={false} />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>

        <ol className="pointer-events-none absolute inset-x-5 top-[55%] bottom-20 [@media(max-height:700px)]:top-1/2 sm:inset-x-10 lg:inset-x-auto lg:left-[6vw] lg:!top-0 lg:bottom-16 lg:w-[34vw]">
          {journey.map((chapter, i) => (
            <ChapterText key={chapter.scene} index={i} active={active} />
          ))}
        </ol>

        {/* Chapter picker. The right padding leaves room for the theme button on small screens. */}
        <nav aria-label="Journey chapters" className="absolute bottom-4 left-5 right-20 sm:left-10 lg:left-[6vw] lg:right-[6vw] lg:bottom-6">
          <div aria-hidden className="absolute left-[7.14%] right-[7.14%] top-[21px] h-0.5 bg-line-strong">
            <motion.div className="h-full origin-left bg-purple" style={{ scaleX: smooth }} />
          </div>
          <ul className="relative grid grid-cols-7">
            {journey.map((chapter, i) => (
              <li key={chapter.scene}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${chapter.label}: ${chapter.title}`}
                  aria-current={i === active ? "step" : undefined}
                  className="group flex w-full flex-col items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple"
                >
                  <span className="flex h-11 items-center">
                    <span
                      className={cn(
                        "block h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 group-hover:scale-125",
                        i <= active ? "border-purple bg-purple" : "border-line-strong bg-background",
                        i === active && "scale-150 ring-4 ring-purple/25"
                      )}
                    />
                  </span>
                  <span className={cn("hidden lg:block text-sm transition-colors", i === active ? "font-semibold text-ink" : "text-body")}>
                    {chapter.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>
    </div>
  );
};

/** For reduced motion and very short screens, such as a phone held sideways: the same story as a plain, still page. */
const StillStory = () => (
  <ol className="mx-auto mt-12 max-w-6xl space-y-20 px-5 sm:px-10">
    {journey.map((chapter) => {
      const Scene = scenes[chapter.scene];
      return (
        <li key={chapter.scene} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-semibold mb-3" style={{ color: color(chapter.color) }}>{chapter.stage}</p>
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-ink leading-tight mb-4">{chapter.title}</h3>
            <p className="text-base text-body leading-relaxed max-w-prose">{chapter.text}</p>
          </div>
          <Scene still />
        </li>
      );
    })}
  </ol>
);

const Journey = () => {
  const reduced = useReducedMotion();
  const [still, setStill] = useState(false);
  // Decided after mounting so the server and browser render the same markup first.
  useEffect(() => {
    const short = window.matchMedia("(max-height: 500px)");
    const update = () => setStill(Boolean(reduced) || short.matches);
    update();
    short.addEventListener("change", update);
    return () => short.removeEventListener("change", update);
  }, [reduced]);

  return (
    <section id="journey" className="relative z-10 w-screen ml-[calc(50%-50vw)] pt-20 pb-10">
      <Heading />
      {still ? <StillStory /> : <Story />}
    </section>
  );
};

export default Journey;
