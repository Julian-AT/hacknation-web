"use client";

import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Compass01Icon,
  ReplayIcon,
  Notebook01Icon,
  MusicNote04Icon,
} from "@hugeicons/core-free-icons";
import { FadeIn } from "@/components/shared/fade-in";
import {
  StaggerContainer,
  staggerItemVariants,
} from "@/components/shared/stagger-container";
import { JOURNAL_CARDS } from "@/lib/constants";

const CARD_ICONS = [Compass01Icon, ReplayIcon, Notebook01Icon, MusicNote04Icon];

function JournalPhoneMockup() {
  return (
    <div className="relative mx-auto w-[260px] md:w-[280px]">
      {/* Atmospheric cloud behind phone */}
      <div className="absolute -inset-16 rounded-full bg-gradient-to-t from-bg-light-2 to-white/0 opacity-80 blur-3xl" />
      <div className="relative rounded-[2.5rem] border-2 border-black/5 bg-white p-3 shadow-xl">
        <div className="overflow-hidden rounded-[2rem] bg-bg-light-2">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-4 pb-2">
            <span className="text-[10px] text-text-dark-secondary">9:41</span>
            <div className="flex gap-1">
              <div className="h-1.5 w-3 rounded-full bg-text-dark-secondary/40" />
              <div className="h-1.5 w-3 rounded-full bg-text-dark-secondary/40" />
              <div className="h-1.5 w-1.5 rounded-full bg-text-dark-secondary/40" />
            </div>
          </div>

          {/* Journal header */}
          <div className="px-5 pt-2 pb-3">
            <p className="text-xs font-medium text-text-dark-secondary">
              Today&rsquo;s Journal
            </p>
            <p className="mt-1 font-display text-lg italic text-text-dark-primary">
              A quiet, cloudy day
            </p>
          </div>

          {/* Cloud visual area */}
          <div className="mx-5 mb-4 h-28 rounded-xl bg-gradient-to-br from-[#e8e4dd] to-[#d4d0c8]">
            <div className="flex h-full items-center justify-center">
              <div className="size-16 rounded-full bg-white/40 blur-md" />
            </div>
          </div>

          {/* Journal entry */}
          <div className="px-5 pb-6">
            <p className="text-xs leading-relaxed text-text-dark-secondary">
              This morning I woke up to the sound of rain. There&rsquo;s
              something deeply calming about it — like the world is taking a
              breath along with you.
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-black/5 px-2.5 py-0.5 text-[10px] text-text-dark-secondary">
                Peaceful
              </span>
              <span className="rounded-full bg-black/5 px-2.5 py-0.5 text-[10px] text-text-dark-secondary">
                Grateful
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Journal() {
  return (
    <section className="bg-bg-light py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Two-column layout */}
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Left: copy */}
          <FadeIn>
            <div>
              <h2 className="text-3xl font-medium text-text-dark-primary md:text-5xl text-balance">
                <span className="font-display italic">Journal</span> Anytime,
                Anywhere
                <br />
                <span className="font-display italic">
                  Right At Your Fingertips.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-base text-text-dark-secondary text-pretty">
                Capture your thoughts, track your moods, and reflect on your
                journey with guided prompts and AI-powered insights — all
                designed to help you grow.
              </p>
              <motion.div
                className="mt-8"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  Download on App Store
                </span>
              </motion.div>
            </div>
          </FadeIn>

          {/* Right: phone mockup */}
          <FadeIn delay={0.2} direction="right">
            <JournalPhoneMockup />
          </FadeIn>
        </div>

        {/* Feature cards grid */}
        <StaggerContainer
          className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          delayChildren={0.3}
        >
          {JOURNAL_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              variants={staggerItemVariants}
              className="group rounded-2xl border border-border-light bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-bg-light-2">
                <HugeiconsIcon
                  icon={CARD_ICONS[i]}
                  className="size-5 text-text-dark-primary"
                />
              </div>
              <h3 className="mb-2 text-sm font-semibold text-text-dark-primary">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-dark-secondary">
                {card.description}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
