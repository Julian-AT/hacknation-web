"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  WellnessIcon,
  Notebook01Icon,
  MusicNote04Icon,
  WindPower01Icon,
} from "@hugeicons/core-free-icons";
import { FadeIn } from "@/components/shared/fade-in";
import { FEATURE_TABS } from "@/lib/constants";

const TAB_ICONS = [WellnessIcon, Notebook01Icon, MusicNote04Icon, WindPower01Icon];

function FeatureCard({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-dark bg-gradient-to-br from-bg-dark-2 to-bg-dark-3">
      {/* Simulated app screen */}
      <div className="p-6 md:p-8">
        <p className="mb-2 text-xs font-medium tracking-wide uppercase text-accent/70">
          Session Preview
        </p>
        <h4 className="mb-4 text-lg font-medium text-text-light-primary">
          {heading}
        </h4>
        <p className="mb-6 max-w-lg text-sm leading-relaxed text-text-light-secondary">
          {body}
        </p>

        {/* Audio bar */}
        <div className="rounded-xl bg-bg-dark/60 p-4">
          <div className="mb-2 flex items-center justify-between text-[11px] text-text-light-muted">
            <span>Evening Wind Down</span>
            <span>15:00</span>
          </div>
          <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: "0%" }}
              animate={{ width: "40%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
          <div className="flex items-center justify-center gap-8">
            <button className="text-text-light-muted" aria-label="Rewind">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12.5 4l-8 8 8 8V4zM20.5 4l-8 8 8 8V4z" />
              </svg>
            </button>
            <button
              className="flex size-12 items-center justify-center rounded-full bg-accent text-bg-dark"
              aria-label="Play"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <button className="text-text-light-muted" aria-label="Forward">
              <svg
                width="18"
                height="18"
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
  );
}

export function Features() {
  const [activeTab, setActiveTab] = useState<string>(FEATURE_TABS[0].id);
  const activeFeature = FEATURE_TABS.find((t) => t.id === activeTab) ?? FEATURE_TABS[0];

  return (
    <section id="features" className="bg-bg-dark py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Header */}
        <FadeIn className="mb-16 text-center">
          <p className="mb-6 text-sm text-text-light-secondary">
            Your Journey to
          </p>
          <h2 className="text-3xl font-medium text-text-light-primary md:text-5xl text-balance">
            <span className="font-display italic">Inner Peace</span> &amp;{" "}
            <span className="font-display italic">Simplified.</span>
          </h2>
          {/* Down arrow */}
          <div className="mt-8 flex justify-center">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text-light-muted"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </FadeIn>

        {/* Tab triggers */}
        <FadeIn delay={0.1} className="mb-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {FEATURE_TABS.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-2 rounded-xl px-5 py-3 text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-accent-soft text-accent"
                    : "text-text-light-muted hover:text-text-light-secondary"
                }`}
              >
                <HugeiconsIcon icon={TAB_ICONS[i]} className="size-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Tab content */}
        <FadeIn delay={0.2}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <FeatureCard
                heading={activeFeature.heading}
                body={activeFeature.body}
              />
            </motion.div>
          </AnimatePresence>
        </FadeIn>

        {/* Bottom mini-cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <FadeIn delay={0.3}>
            <div className="rounded-2xl border border-border-dark bg-bg-dark-2 p-6">
              <p className="mb-2 text-sm font-medium text-text-light-primary">
                Smart Mood Tags
              </p>
              <p className="text-sm leading-relaxed text-text-light-secondary">
                Use tags to set the mood, and let AI help you uncover
                what&rsquo;s on your mind. Track emotional patterns over time.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
                  Calm
                </span>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
                  Grateful
                </span>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
                  Anxious
                </span>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="rounded-2xl border border-border-dark bg-bg-dark-2 p-6">
              <p className="mb-2 text-sm font-medium text-text-light-primary">
                Journal Entry Preview
              </p>
              <p className="text-sm leading-relaxed text-text-light-secondary">
                Today I realized that my anxiety about the future was actually
                masking a deeper feeling of gratitude for the present. The
                meditation helped me see this clearly.
              </p>
              <p className="mt-4 text-xs text-text-light-muted">
                March 14, 2025 &middot; 3 min read
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
