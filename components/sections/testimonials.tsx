"use client";

import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import { FadeIn } from "@/components/shared/fade-in";
import {
  StaggerContainer,
  staggerItemVariants,
} from "@/components/shared/stagger-container";
import { SectionLabel } from "@/components/shared/section-label";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-bg-dark py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Header */}
        <FadeIn className="mb-16 text-center">
          <SectionLabel className="mb-4 justify-center">
            TESTIMONIALS
          </SectionLabel>
          <h2 className="text-3xl font-medium text-text-light-primary md:text-5xl text-balance">
            Real Stories of{" "}
            <span className="font-display italic">
              Calm, Clarity, and Better Sleep
            </span>{" "}
            with Jurny
          </h2>
        </FadeIn>

        {/* Cards */}
        <StaggerContainer className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={staggerItemVariants}
              className="flex flex-col rounded-2xl border border-border-dark bg-bg-dark-3 p-6"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <HugeiconsIcon
                    key={j}
                    icon={StarIcon}
                    className="size-4 text-accent"
                    fill="var(--accent)"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="mb-6 flex-1 text-sm leading-relaxed text-text-light-secondary">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Divider */}
              <div className="mb-4 h-px bg-border-dark" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-light-primary">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-text-light-muted">
                    {testimonial.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
