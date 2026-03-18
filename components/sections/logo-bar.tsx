"use client";

import { motion } from "motion/react";
import {
  StaggerContainer,
  staggerItemVariants,
} from "@/components/shared/stagger-container";
import { LOGOS } from "@/lib/constants";

export function LogoBar() {
  return (
    <section className="border-t border-border-dark bg-bg-dark py-12">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <p className="mb-8 text-center text-xs font-medium tracking-[0.12em] uppercase text-text-light-muted">
          Powering mindful experiences everywhere
        </p>
        <StaggerContainer className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {LOGOS.map((name) => (
            <motion.span
              key={name}
              variants={staggerItemVariants}
              className="text-base font-semibold tracking-wide text-text-light-muted opacity-50 transition-opacity hover:opacity-80 md:text-lg"
            >
              {name}
            </motion.span>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
