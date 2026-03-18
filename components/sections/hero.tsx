"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { GlowOrb } from "@/components/shared/glow-orb";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon } from "@hugeicons/core-free-icons";

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] md:w-[300px]">
      <div className="rounded-[2.5rem] border-2 border-white/10 bg-bg-dark-2 p-3 shadow-2xl">
        <div className="overflow-hidden rounded-[2rem] bg-bg-dark-3">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-4 pb-2">
            <span className="text-[10px] text-text-light-muted">9:41</span>
            <div className="flex gap-1">
              <div className="h-1.5 w-3 rounded-full bg-text-light-muted" />
              <div className="h-1.5 w-3 rounded-full bg-text-light-muted" />
              <div className="h-1.5 w-1.5 rounded-full bg-text-light-muted" />
            </div>
          </div>

          {/* Session card */}
          <div className="px-5 py-4">
            <div className="rounded-2xl bg-gradient-to-br from-[#2a2520] to-[#1a1510] p-5">
              <p className="mb-1 text-[10px] font-medium tracking-wide uppercase text-accent/70">
                Now Playing
              </p>
              <p className="font-display text-base italic text-accent leading-relaxed">
                &ldquo;Release the body, <br />
                find stillness within&rdquo;
              </p>
              <p className="mt-3 text-[11px] text-text-light-muted">
                Evening Wind Down &middot; 15 min
              </p>
            </div>
          </div>

          {/* Meditation text */}
          <div className="px-5 pb-3">
            <p className="text-xs leading-relaxed text-text-light-secondary">
              Let your body sink deeper into stillness… Release the weight of
              today, knowing that rest is not a luxury; it is a gift.
            </p>
          </div>

          {/* Audio controls */}
          <div className="px-5 pb-6">
            <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/5 rounded-full bg-accent" />
            </div>
            <div className="flex items-center justify-between text-[10px] text-text-light-muted">
              <span>6:12</span>
              <span>15:00</span>
            </div>
            <div className="mt-3 flex items-center justify-center gap-6">
              <button className="text-text-light-muted" aria-label="Rewind">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12.5 4l-8 8 8 8V4zM20.5 4l-8 8 8 8V4z" />
                </svg>
              </button>
              <button
                className="flex size-10 items-center justify-center rounded-full bg-accent text-bg-dark"
                aria-label="Play"
              >
                <HugeiconsIcon icon={PlayIcon} className="size-4" />
              </button>
              <button className="text-text-light-muted" aria-label="Forward">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3.5 4l8 8-8 8V4zM11.5 4l8 8-8 8V4z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-dvh overflow-hidden bg-bg-dark pt-24 pb-16">
      {/* Background glow */}
      <GlowOrb
        size={600}
        color="var(--accent)"
        opacity={0.15}
        className="left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2"
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        {/* Headline group */}
        <div className="flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl font-display text-4xl leading-[1.1] text-text-light-primary md:text-6xl lg:text-7xl text-balance"
          >
            Smarter Meditation For a Calmer Mind Every Day
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mt-6 max-w-xl text-base text-text-light-secondary md:text-lg text-pretty"
          >
            Let AI be your mindfulness companion. From restful sleep &amp;
            better sleep, every session is designed to help you unwind, grow,
            and feel your best — anytime, anywhere.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button className="h-11 px-7 bg-white text-bg-dark text-sm font-medium hover:bg-white/90">
                Get started free
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="h-11 px-7 border-border-dark text-text-light-primary text-sm hover:bg-white/5"
              >
                <HugeiconsIcon icon={PlayIcon} className="mr-2 size-4" />
                Watch demo
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <PhoneMockup />
          </motion.div>
        </motion.div>
      </div>

      {/* Atmospheric transition */}
      <div className="absolute right-0 bottom-0 left-0 h-40 bg-gradient-to-t from-bg-dark via-transparent to-transparent" />
    </section>
  );
}
