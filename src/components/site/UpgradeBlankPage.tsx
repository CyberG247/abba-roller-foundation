import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const BOUNCE_DURATION_SECONDS = 1.85;
const BOUNCE_TIMES = [0, 0.05, 0.19, 0.33, 0.36, 0.4, 0.53, 0.66, 0.69, 0.73, 0.84, 0.95, 1];

const POP_SPARKS = [
  { x: -58, y: -36, delay: 0 },
  { x: 58, y: -34, delay: 0.04 },
  { x: -72, y: 12, delay: 0.08 },
  { x: 72, y: 10, delay: 0.05 },
  { x: -34, y: -62, delay: 0.03 },
  { x: 36, y: -60, delay: 0.07 },
] as const;

/**
 * Temporary white blanked maintenance view rendered for public visitors during upgrade.
 * Displays an animated egg bouncing 3 times, popping out the upgrade notice on the 3rd impact.
 */
export function UpgradeBlankPage() {
  const shouldReduceMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [hasPopped, setHasPopped] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setHasPopped(true);
      return;
    }

    // Fallback safety timer if animation frames are throttled in a background browser tab
    const fallbackTimer = setTimeout(() => {
      setHasPopped(true);
    }, 2200);

    return () => clearTimeout(fallbackTimer);
  }, [shouldReduceMotion, cycle]);

  const handleReplay = () => {
    if (shouldReduceMotion) return;
    setHasPopped(false);
    setCycle((prev) => prev + 1);
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-6 py-12 text-center select-none">
      <div className="flex max-w-xl flex-col items-center">
        {/* Centered Bouncing Egg Stage */}
        <div className="relative flex h-44 w-44 flex-col items-center justify-end pb-3">
          {/* Celebratory sparks emitted right when the 3rd bounce pops out the message */}
          {hasPopped &&
            !shouldReduceMotion &&
            POP_SPARKS.map((spark, index) => (
              <motion.span
                key={`${cycle}-${index}`}
                aria-hidden
                initial={{ opacity: 0.95, scale: 0.4, x: 0, y: -46 }}
                animate={{
                  opacity: [0.95, 1, 0],
                  scale: [0.4, 1.15, 0.2],
                  x: spark.x,
                  y: -46 + spark.y,
                }}
                transition={{
                  duration: 0.55,
                  delay: spark.delay,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute bottom-3 size-2.5 rounded-full bg-amber-400"
              />
            ))}

          {/* Bouncing Egg */}
          <motion.button
            key={cycle}
            type="button"
            onClick={handleReplay}
            aria-label="Replay bouncing egg animation"
            title="Click to bounce again"
            className="relative z-10 cursor-pointer bg-transparent p-0 focus:outline-none"
            initial={{ y: 0, scaleX: 1, scaleY: 1, rotate: 0 }}
            animate={
              shouldReduceMotion
                ? { y: 0, scaleX: 1, scaleY: 1, rotate: 0 }
                : {
                    y: [0, 4, -88, 4, 0, 3, -64, 3, 0, 2, -44, 5, 0],
                    scaleX: [1, 1.12, 0.94, 1.14, 1, 1.1, 0.95, 1.11, 1, 1.08, 0.96, 1.13, 1],
                    scaleY: [1, 0.88, 1.07, 0.86, 1, 0.9, 1.06, 0.89, 1, 0.92, 1.04, 0.87, 1],
                    rotate: [0, -2, -4, 1, 0, 2, 4, -1, 0, -1, -2, 0, 0],
                  }
            }
            transition={{
              duration: BOUNCE_DURATION_SECONDS,
              times: BOUNCE_TIMES,
              ease: "easeInOut",
            }}
            onAnimationComplete={() => setHasPopped(true)}
          >
            <svg
              width="86"
              height="108"
              viewBox="0 0 86 108"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_6px_12px_rgba(15,23,42,0.10)]"
              aria-hidden
            >
              <defs>
                <radialGradient id="arfEggShell" cx="36%" cy="30%" r="68%">
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="52%" stopColor="#F8ECDA" />
                  <stop offset="88%" stopColor="#EAD2B3" />
                  <stop offset="100%" stopColor="#D9BA93" />
                </radialGradient>
              </defs>

              {/* Classic balanced egg silhouette */}
              <path
                d="M43 4C22.5 4 7 40.5 7 66.5C7 88.8 22.8 104 43 104C63.2 104 79 88.8 79 66.5C79 40.5 63.5 4 43 4Z"
                fill="url(#arfEggShell)"
                stroke="#CFAF86"
                strokeWidth="2"
              />

              {/* Gloss specular highlight */}
              <ellipse
                cx="30"
                cy="34"
                rx="7"
                ry="14"
                transform="rotate(-18 30 34)"
                fill="#FFFFFF"
                fillOpacity="0.72"
              />

              {/* Subtle golden crack hairline appearing right on the 3rd bounce */}
              {hasPopped && (
                <motion.path
                  d="M27 54L36 60L43 52L51 61L60 54"
                  stroke="#0B3D2E"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.78 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              )}
            </svg>
          </motion.button>

          {/* Dynamic ground shadow tracking the 3 bounces */}
          <motion.div
            key={`shadow-${cycle}`}
            aria-hidden
            className="mt-0.5 h-3 w-16 rounded-full bg-slate-900/15 blur-[2px]"
            initial={{ scaleX: 1, opacity: 0.35 }}
            animate={
              shouldReduceMotion
                ? { scaleX: 1, opacity: 0.35 }
                : {
                    scaleX: [1, 1.12, 0.48, 1.14, 1, 1.09, 0.56, 1.11, 1, 1.07, 0.66, 1.13, 1],
                    opacity: [
                      0.32, 0.44, 0.14, 0.46, 0.32, 0.42, 0.18, 0.44, 0.32, 0.4, 0.22, 0.46, 0.34,
                    ],
                  }
            }
            transition={{
              duration: BOUNCE_DURATION_SECONDS,
              times: BOUNCE_TIMES,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Message Pop-Out Triggered on the 3rd Bounce */}
        <div className="mt-5 min-h-24 flex items-start justify-center" aria-live="polite">
          {hasPopped && (
            <motion.div
              role="status"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.45, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 20,
                mass: 0.85,
              }}
              className="relative rounded-2xl border border-emerald-900/15 bg-white px-6 py-5 shadow-[0_14px_40px_-10px_rgba(11,61,46,0.16)] sm:px-8 sm:py-6"
            >
              {/* Small upward speech pointer aiming at the egg */}
              <span
                aria-hidden
                className="absolute -top-2 left-1/2 size-3.5 -translate-x-1/2 rotate-45 border-t border-l border-emerald-900/15 bg-white"
              />
              <h1 className="font-display text-lg font-extrabold tracking-tight text-green-deep sm:text-2xl">
                ARF Website is Undergoing a Massive Upgrade, See you Soon!!!
              </h1>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
