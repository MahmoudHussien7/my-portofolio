"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Encounter =
  | {
      kind: "walk";
      from: "left" | "right";
      stopAtPct: number;
      phase: "enter" | "look" | "exit";
    }
  | {
      kind: "peek";
      edge: "left" | "right" | "bottom" | "top";
      offsetPct: number;
      visible: boolean;
    }
  | { kind: "hidden" };

const MEOWS = ["mrrp! 🐾", "purrr~", "200 OK 🐈‍⬛", "meow! ✨", "pspsps?"];

function GlowingEye({
  cx,
  cy,
  rx = 7.6,
  ry = 7.2,
  pupilX,
  pupilY,
  blinking,
  excited,
  gradId,
}: {
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
  pupilX: number;
  pupilY: number;
  blinking: boolean;
  excited: boolean;
  gradId: string;
}) {
  const actualRy = blinking ? 0.8 : excited ? ry * 1.14 : ry;
  const pupilRx = excited ? 3.8 : 2.6;
  const pupilRy = excited ? 4.8 : 4.5;

  return (
    <g style={{ filter: "drop-shadow(0 0 7px rgba(251, 146, 60, 0.85))" }}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={actualRy} fill={`url(#${gradId})`} />
      {!blinking && (
        <>
          <ellipse
            cx={cx + pupilX}
            cy={cy + pupilY}
            rx={pupilRx}
            ry={pupilRy}
            fill="#060608"
          />
          <circle
            cx={cx + pupilX - 1.5}
            cy={cy + pupilY - 1.7}
            r={1.3}
            fill="#ffffff"
          />
          <circle
            cx={cx + pupilX + 1.3}
            cy={cy + pupilY + 1.4}
            r={0.65}
            fill="#fef08a"
          />
        </>
      )}
    </g>
  );
}

export default function VoidCat() {
  const [mounted, setMounted] = useState(false);
  const [encounter, setEncounter] = useState<Encounter>({ kind: "hidden" });
  const [blinking, setBlinking] = useState(false);
  const [earTwitch, setEarTwitch] = useState(false);
  const [meowText, setMeowText] = useState<string | null>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  const catRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    setMounted(true);
    return () => clearTimers();
  }, []);

  // Mouse tracking for wide yellow-orange eyes
  useEffect(() => {
    if (!mounted) return;
    const onMove = (e: MouseEvent) => {
      const el = catRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxShift = 2.1;
      setPupilOffset({
        x: (dx / dist) * Math.min(maxShift, dist / 55),
        y: (dy / dist) * Math.min(maxShift, dist / 55),
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mounted]);

  // Natural blinking & ear twitches
  useEffect(() => {
    if (!mounted) return;
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, 2900);

    const earInterval = setInterval(() => {
      setEarTwitch(true);
      setTimeout(() => setEarTwitch(false), 260);
    }, 4100);

    return () => {
      clearInterval(blinkInterval);
      clearInterval(earInterval);
    };
  }, [mounted]);

  // Continuous choreography: walks from edges, stares with wide yellow-orange eyes, hides, peeks from another edge!
  useEffect(() => {
    if (!mounted) return;

    let step = 0;

    const runNext = () => {
      clearTimers();
      const isWalk = step % 2 === 0;
      step += 1;

      if (isWalk) {
        const from: "left" | "right" = step % 4 === 1 ? "left" : "right";
        const stopAtPct = Math.floor(22 + Math.random() * 52);

        setEncounter({ kind: "walk", from, stopAtPct, phase: "enter" });

        schedule(() => {
          setEncounter({ kind: "walk", from, stopAtPct, phase: "look" });

          schedule(() => {
            setEncounter({ kind: "walk", from, stopAtPct, phase: "exit" });

            schedule(() => {
              setEncounter({ kind: "hidden" });
              schedule(runNext, 2400 + Math.random() * 1600);
            }, 3600);
          }, 3800);
        }, 3600);
      } else {
        const edges: ("right" | "left" | "bottom" | "top")[] = [
          "right",
          "left",
          "bottom",
          "top",
        ];
        const edge = edges[Math.floor(step / 2) % edges.length];
        const offsetPct =
          edge === "bottom" || edge === "top"
            ? Math.floor(20 + Math.random() * 60)
            : Math.floor(22 + Math.random() * 54);

        setEncounter({ kind: "peek", edge, offsetPct, visible: true });

        schedule(() => {
          setEncounter({ kind: "peek", edge, offsetPct, visible: false });
          schedule(() => {
            setEncounter({ kind: "hidden" });
            schedule(runNext, 2200 + Math.random() * 1500);
          }, 650);
        }, 3600);
      }
    };

    schedule(runNext, 900);

    return () => clearTimers();
  }, [mounted]);

  const handlePet = () => {
    const msg = MEOWS[Math.floor(Math.random() * MEOWS.length)];
    setMeowText(msg);
    setTimeout(() => setMeowText(null), 1700);
  };

  if (!mounted || encounter.kind === "hidden") return null;

  // 1) WALKING ALONG THE BOTTOM EDGE
  if (encounter.kind === "walk") {
    const { from, stopAtPct, phase } = encounter;
    const startLeft = from === "left" ? "-120px" : "calc(100vw + 120px)";
    const stopLeft = `${stopAtPct}vw`;
    const endLeft = from === "left" ? "calc(100vw + 120px)" : "-120px";

    const targetLeft =
      phase === "enter" ? stopLeft : phase === "look" ? stopLeft : endLeft;

    const facingLeft = from === "right";

    return (
      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none">
        <motion.div
          ref={catRef}
          initial={{ left: startLeft }}
          animate={{ left: targetLeft }}
          transition={{
            duration: phase === "look" ? 0.2 : 3.5,
            ease: phase === "enter" ? [0.22, 1, 0.36, 1] : "linear",
          }}
          style={{ bottom: 0 }}
          className="absolute pointer-events-auto cursor-pointer"
          onClick={handlePet}
          title="Click to pet the black cat"
        >
          <AnimatePresence>
            {meowText && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.85 }}
                animate={{ opacity: 1, y: -10, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-secondary/60 bg-surface px-3 py-1 text-xs font-mono font-semibold text-foreground shadow-lg"
              >
                {meowText}
              </motion.div>
            )}
          </AnimatePresence>

          {phase === "look" ? (
            /* Front-facing sitting black cat with wide yellow-orange eyes */
            <svg
              width="90"
              height="88"
              viewBox="0 0 76 74"
              fill="none"
              aria-label="Curious black cat"
              className="drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
            >
              <defs>
                <radialGradient id="catEyeSit" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="42%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#ea580c" />
                </radialGradient>
              </defs>

              {/* Swishing curled tail */}
              <path
                d="M52 66 C67 65, 72 52, 66 43 C63 39, 59 42, 62 47 C65 52, 61 60, 50 61"
                stroke="#0a0a0e"
                strokeWidth="6.5"
                strokeLinecap="round"
                className="cat-tail"
              />
              <path
                d="M52 66 C67 65, 72 52, 66 43"
                stroke="#454552"
                strokeWidth="1.3"
                strokeLinecap="round"
                className="cat-tail"
              />

              {/* Sitting body */}
              <ellipse
                cx="38"
                cy="56"
                rx="17"
                ry="18"
                fill="#0a0a0e"
                stroke="#454552"
                strokeWidth="1.4"
              />

              {/* Front paws */}
              <ellipse
                cx="31"
                cy="71"
                rx="5.5"
                ry="3"
                fill="#0a0a0e"
                stroke="#454552"
                strokeWidth="1.2"
              />
              <ellipse
                cx="45"
                cy="71"
                rx="5.5"
                ry="3"
                fill="#0a0a0e"
                stroke="#454552"
                strokeWidth="1.2"
              />

              {/* Pointy Ears */}
              <polygon
                points="20,24 15,4 32,16"
                fill="#0a0a0e"
                stroke="#454552"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <polygon points="21,21 18,10 29,17" fill="#231c28" />

              <g
                style={{
                  transformOrigin: "50px 18px",
                  transform: earTwitch ? "rotate(10deg)" : "rotate(0deg)",
                  transition: "transform 0.15s ease",
                }}
              >
                <polygon
                  points="56,24 61,4 44,16"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <polygon points="55,21 58,10 47,17" fill="#231c28" />
              </g>

              {/* Head */}
              <ellipse
                cx="38"
                cy="29"
                rx="20"
                ry="17"
                fill="#0a0a0e"
                stroke="#454552"
                strokeWidth="1.4"
              />

              {/* Wide glowing yellow-orange eyes */}
              <GlowingEye
                cx={29.5}
                cy={29}
                rx={7.2}
                ry={6.9}
                pupilX={pupilOffset.x}
                pupilY={pupilOffset.y}
                blinking={blinking}
                excited={Boolean(meowText)}
                gradId="catEyeSit"
              />
              <GlowingEye
                cx={46.5}
                cy={29}
                rx={7.2}
                ry={6.9}
                pupilX={pupilOffset.x}
                pupilY={pupilOffset.y}
                blinking={blinking}
                excited={Boolean(meowText)}
                gradId="catEyeSit"
              />

              {/* Tiny nose & whiskers */}
              <polygon points="38,37 36,34.8 40,34.8" fill="#fb923c" />
              <path
                d="M17 32 L9 30 M17 35 L8 36 M59 32 L67 30 M59 35 L68 36"
                stroke="#525263"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            /* Walking side-profile black cat with animated stride & glowing eyes */
            <svg
              width="108"
              height="74"
              viewBox="0 0 94 64"
              fill="none"
              aria-label="Walking black cat"
              style={{
                transform: facingLeft ? "scaleX(-1)" : undefined,
              }}
              className="drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
            >
              <defs>
                <radialGradient id="catEyeWalk" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="42%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#ea580c" />
                </radialGradient>
              </defs>

              <g className="cat-body-bob">
                {/* S-curved raised walking tail */}
                <path
                  d="M22 36 C10 32, 6 18, 13 10 C16 6, 21 9, 18 14 C15 19, 17 28, 25 32"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.3"
                  className="cat-tail"
                />

                {/* Back leg B & Front leg B */}
                <rect
                  x="25"
                  y="42"
                  width="6"
                  height="18"
                  rx="3"
                  fill="#15151c"
                  stroke="#3b3b47"
                  strokeWidth="1"
                  className="cat-leg-b"
                />
                <rect
                  x="53"
                  y="42"
                  width="6"
                  height="18"
                  rx="3"
                  fill="#15151c"
                  stroke="#3b3b47"
                  strokeWidth="1"
                  className="cat-leg-a"
                />

                {/* Sleek torso */}
                <ellipse
                  cx="43"
                  cy="38"
                  rx="22"
                  ry="11.5"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.4"
                />

                {/* Back leg A & Front leg A */}
                <rect
                  x="30"
                  y="43"
                  width="6.2"
                  height="18"
                  rx="3"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.2"
                  className="cat-leg-a"
                />
                <rect
                  x="58"
                  y="43"
                  width="6.2"
                  height="18"
                  rx="3"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.2"
                  className="cat-leg-b"
                />

                {/* Head & Pointy Ears */}
                <polygon
                  points="61,18 59,3 70,13"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.3"
                />
                <polygon
                  points="71,17 76,2 80,17"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.3"
                />
                <ellipse
                  cx="70"
                  cy="25"
                  rx="14"
                  ry="12.5"
                  fill="#0a0a0e"
                  stroke="#454552"
                  strokeWidth="1.4"
                />

                {/* Wide yellow-orange eyes angled forward */}
                <GlowingEye
                  cx={73}
                  cy={24.5}
                  rx={5.7}
                  ry={5.7}
                  pupilX={1.2}
                  pupilY={0}
                  blinking={blinking}
                  excited={Boolean(meowText)}
                  gradId="catEyeWalk"
                />
                <GlowingEye
                  cx={82}
                  cy={24.5}
                  rx={3.9}
                  ry={5.1}
                  pupilX={0.9}
                  pupilY={0}
                  blinking={blinking}
                  excited={Boolean(meowText)}
                  gradId="catEyeWalk"
                />
              </g>
            </svg>
          )}
        </motion.div>
      </div>
    );
  }

  // 2) PEEKING FROM ANY EDGE OF THE PAGE (LEFT, RIGHT, BOTTOM, OR TOP!) AND HIDING AGAIN
  const { edge, offsetPct, visible } = encounter;

  const edgePositionStyle: React.CSSProperties =
    edge === "left"
      ? { top: `${offsetPct}vh`, left: 0 }
      : edge === "right"
        ? { top: `${offsetPct}vh`, right: 0 }
        : edge === "top"
          ? { top: 0, left: `${offsetPct}vw` }
          : { bottom: 0, left: `${offsetPct}vw` };

  const initialSlide =
    edge === "left"
      ? { x: -90 }
      : edge === "right"
        ? { x: 90 }
        : edge === "top"
          ? { y: -80 }
          : { y: 80 };

  const visibleSlide =
    edge === "left"
      ? { x: -12 }
      : edge === "right"
        ? { x: 12 }
        : edge === "top"
          ? { y: -10 }
          : { y: 10 };

  const rotation =
    edge === "left"
      ? "rotate(90deg)"
      : edge === "right"
        ? "rotate(-90deg)"
        : edge === "top"
          ? "rotate(180deg)"
          : "rotate(0deg)";

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none">
      <motion.div
        ref={catRef}
        initial={initialSlide}
        animate={visible ? visibleSlide : initialSlide}
        transition={{
          type: "spring",
          stiffness: 210,
          damping: 22,
        }}
        style={edgePositionStyle}
        className="absolute pointer-events-auto cursor-pointer"
        onClick={handlePet}
        title="Peek-a-boo! Click to pet"
      >
        <AnimatePresence>
          {meowText && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`absolute whitespace-nowrap rounded-full border border-secondary/60 bg-surface px-3 py-1 text-xs font-mono font-semibold text-foreground shadow-lg ${
                edge === "right"
                  ? "right-20 top-5"
                  : edge === "left"
                    ? "left-20 top-5"
                    : edge === "top"
                      ? "top-16 left-1/2 -translate-x-1/2"
                      : "-top-9 left-1/2 -translate-x-1/2"
              }`}
            >
              {meowText}
            </motion.div>
          )}
        </AnimatePresence>

        <svg
          width="92"
          height="74"
          viewBox="0 0 78 62"
          fill="none"
          aria-label="Peeking black cat"
          style={{ transform: rotation }}
          className="drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <radialGradient id="catEyePeek" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="42%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#ea580c" />
            </radialGradient>
          </defs>

          {/* Ears */}
          <polygon
            points="17,28 13,5 31,19"
            fill="#0a0a0e"
            stroke="#454552"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polygon points="18,25 16,10 28,20" fill="#231c28" />

          <g
            style={{
              transformOrigin: "53px 20px",
              transform: earTwitch ? "rotate(10deg)" : "rotate(0deg)",
              transition: "transform 0.15s ease",
            }}
          >
            <polygon
              points="61,28 65,5 47,19"
              fill="#0a0a0e"
              stroke="#454552"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <polygon points="60,25 62,10 50,20" fill="#231c28" />
          </g>

          {/* Peeking head */}
          <ellipse
            cx="39"
            cy="38"
            rx="23.5"
            ry="20.5"
            fill="#0a0a0e"
            stroke="#454552"
            strokeWidth="1.4"
          />

          {/* Wide glowing yellow-orange eyes */}
          <GlowingEye
            cx={29.5}
            cy={35}
            rx={7.8}
            ry={7.4}
            pupilX={pupilOffset.x}
            pupilY={pupilOffset.y}
            blinking={blinking}
            excited={Boolean(meowText)}
            gradId="catEyePeek"
          />
          <GlowingEye
            cx={48.5}
            cy={35}
            rx={7.8}
            ry={7.4}
            pupilX={pupilOffset.x}
            pupilY={pupilOffset.y}
            blinking={blinking}
            excited={Boolean(meowText)}
            gradId="catEyePeek"
          />

          {/* Little paws gripping the browser edge */}
          <ellipse
            cx="21"
            cy="56"
            rx="6.8"
            ry="4.4"
            fill="#0a0a0e"
            stroke="#454552"
            strokeWidth="1.3"
          />
          <ellipse
            cx="57"
            cy="56"
            rx="6.8"
            ry="4.4"
            fill="#0a0a0e"
            stroke="#454552"
            strokeWidth="1.3"
          />
        </svg>
      </motion.div>
    </div>
  );
}
