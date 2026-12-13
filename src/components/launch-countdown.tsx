"use client";

// Launch countdown: four glass cards (days, hours, minutes, seconds) with
// animated digits. It counts down against the SERVER clock (offset measured on
// mount), so a wrong clock on the visitor's device can't change it. When it
// reaches zero it refreshes the page, which the server then renders as launched.

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { splitDuration } from "@/lib/launch";

type Props = {
  launchAtMs: number;
  serverNowMs: number;
  label: string;
};

function Unit({
  value,
  label,
  animate,
}: {
  value: number;
  label: string;
  animate: boolean;
}) {
  const text = String(value).padStart(2, "0");

  return (
    <div className="flex w-[4.25rem] flex-col items-center rounded-2xl border border-white/20 bg-white/10 px-2 py-3 shadow-lg backdrop-blur-md sm:w-28 sm:py-5">
      <div className="relative h-10 w-full overflow-hidden sm:h-16">
        {animate ? (
          <AnimatePresence initial={false}>
            <motion.span
              key={text}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center text-3xl font-semibold tabular-nums sm:text-5xl"
            >
              {text}
            </motion.span>
          </AnimatePresence>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-3xl font-semibold tabular-nums sm:text-5xl">
            {text}
          </span>
        )}
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-white/70 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function LaunchCountdown({ launchAtMs, serverNowMs, label }: Props) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const refreshed = useRef(false);

  // Starts from the server-supplied time so server and client render the same
  // markup (no hydration mismatch), then ticks from the offset clock.
  const [secondsLeft, setSecondsLeft] = useState(() =>
    Math.max(0, Math.ceil((launchAtMs - serverNowMs) / 1000)),
  );

  useEffect(() => {
    const offset = serverNowMs - Date.now();

    const tick = () => {
      const leftMs = launchAtMs - (Date.now() + offset);
      setSecondsLeft(Math.max(0, Math.ceil(leftMs / 1000)));
      if (leftMs <= 0 && !refreshed.current) {
        refreshed.current = true;
        router.refresh();
      }
    };

    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [launchAtMs, serverNowMs, router]);

  const { days, hours, minutes, seconds } = splitDuration(secondsLeft * 1000);
  const animate = !reduceMotion;

  if (secondsLeft === 0) {
    return (
      <p className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-lg backdrop-blur">
        We&apos;re live. Opening the store…
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[11px] uppercase tracking-[0.3em] backdrop-blur sm:text-xs">
        Launching soon
      </span>

      <div role="timer" className="mt-4 flex items-start gap-2 sm:gap-4">
        <Unit value={days} label="Days" animate={animate} />
        <Unit value={hours} label="Hours" animate={animate} />
        <Unit value={minutes} label="Minutes" animate={animate} />
        <Unit value={seconds} label="Seconds" animate={animate} />
      </div>
      <p className="sr-only">
        {days} days, {hours} hours, {minutes} minutes until launch.
      </p>

      <p className="mt-4 text-sm text-white/85 sm:text-base">Opens {label}</p>
    </div>
  );
}
