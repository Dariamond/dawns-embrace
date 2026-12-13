"use client";

// Landing hero — a full-bleed model photo that fills the entire viewport (no
// scrolling, no visible page background). Over the image, a Framer Motion
// staggered sequence floats in:
//   t0  "Dawn's Embrace" wordmark rises/fades in
//   t1  motto "A new day, a new you" rises in
//   t2  before launch: the launch countdown + social links
//       after launch:  the "Proceed to Order" button → /intro
// A bottom-to-top dark scrim keeps the white text readable over the photo.
// Respects prefers-reduced-motion with a static fallback.

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { LaunchCountdown } from "@/components/launch-countdown";
import { SocialLinks } from "@/components/social-icons";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.3, delayChildren: 0.3 },
  },
};

const riseIn: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

type CountdownInfo = {
  launchAtMs: number;
  serverNowMs: number;
  label: string;
};

export function LandingHero({
  countdown = null,
  isAdmin = false,
}: {
  /** Set before launch. Null/omitted after launch (shows the order button). */
  countdown?: CountdownInfo | null;
  /** Admins get a shortcut into the closed store. */
  isAdmin?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  // Under reduced motion, render everything in its final state with no stagger.
  const initial = reduceMotion ? "show" : "hidden";

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-white">
      {/* Full-bleed model photo — covers the entire screen */}
      <Image
        src="/brand/hero-model.jpeg"
        alt="Dawn's Embrace — model wearing the signature watch"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Readability scrim: transparent at top, darker toward the bottom where the
          text sits. Stronger before launch, when more content sits on the photo.
          pointer-events-none so it never intercepts clicks. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${
          countdown
            ? "from-black/85 via-black/45 to-transparent"
            : "from-black/70 via-black/25 to-transparent"
        }`}
      />

      {/* Floating content, anchored toward the lower area of the screen */}
      <motion.div
        variants={container}
        initial={initial}
        animate="show"
        className={`absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-4 text-center text-brand-white ${
          countdown ? "pb-8 sm:pb-12" : "px-6 pb-16 sm:pb-20"
        }`}
      >
        <motion.h1
          variants={riseIn}
          className={`font-semibold tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] ${
            countdown ? "text-4xl sm:text-6xl" : "text-5xl sm:text-7xl"
          }`}
        >
          Dawn&apos;s Embrace
        </motion.h1>
        <motion.p
          variants={riseIn}
          className="mt-2 text-base font-light tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:mt-3 sm:text-2xl"
        >
          A new day, a new you
        </motion.p>

        {countdown ? (
          <motion.div variants={riseIn} className="mt-6 flex flex-col items-center sm:mt-8">
            <LaunchCountdown
              launchAtMs={countdown.launchAtMs}
              serverNowMs={countdown.serverNowMs}
              label={countdown.label}
            />

            <div className="mt-5 flex flex-col items-center gap-2">
              <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                Follow us for updates
              </p>
              <SocialLinks />
            </div>

            {isAdmin && (
              <Link
                href="/shop"
                className="mt-4 text-xs text-white/70 underline underline-offset-4 hover:text-white"
              >
                Admin preview: open the shop
              </Link>
            )}
          </motion.div>
        ) : (
          <motion.div variants={riseIn} className="mt-8">
            <Link
              href="/intro"
              className="inline-block rounded-full bg-persian-blue px-9 py-3.5 text-base font-medium text-brand-white shadow-lg transition hover:bg-brand-white hover:text-gulf-blue"
            >
              Proceed to Order
            </Link>
          </motion.div>
        )}
      </motion.div>
    </main>
  );
}
