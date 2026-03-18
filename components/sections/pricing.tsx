"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/fade-in";
import { SectionLabel } from "@/components/shared/section-label";
import { PRICING_PLANS } from "@/lib/constants";

export function Pricing() {
  const [activePlan, setActivePlan] = useState(0);

  return (
    <section id="pricing" className="bg-bg-light py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Header */}
        <FadeIn className="mb-12 text-center">
          <SectionLabel className="mb-4 justify-center text-accent">
            PRICING
          </SectionLabel>
          <h2 className="text-3xl font-medium text-text-dark-primary md:text-5xl text-balance">
            Find The Right Plan For
            <br />
            Your{" "}
            <span className="font-display italic">Journey Inward</span>
          </h2>
        </FadeIn>

        {/* Plan toggle pills */}
        <FadeIn delay={0.1} className="mb-12 flex justify-center">
          <div className="inline-flex rounded-full border border-border-light bg-white p-1">
            {PRICING_PLANS.map((plan, i) => (
              <button
                key={plan.name}
                onClick={() => setActivePlan(i)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  activePlan === i
                    ? "bg-bg-dark text-white shadow-sm"
                    : "text-text-dark-secondary hover:text-text-dark-primary"
                }`}
              >
                {plan.name}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Pricing cards */}
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {PRICING_PLANS.map((plan, i) => (
            <FadeIn key={plan.name} delay={0.2 + i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`flex flex-col rounded-2xl p-8 ${
                  plan.highlighted
                    ? "border border-border-dark bg-bg-dark-3 text-text-light-primary"
                    : "border border-border-light bg-white text-text-dark-primary"
                }`}
              >
                {/* Plan badge */}
                {plan.highlighted && (
                  <span className="mb-4 w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                    Most Popular
                  </span>
                )}

                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p
                  className={`mt-2 text-sm ${
                    plan.highlighted
                      ? "text-text-light-secondary"
                      : "text-text-dark-secondary"
                  }`}
                >
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-6 mb-8">
                  <span className="text-4xl font-semibold tabular-nums">
                    ${plan.price}
                  </span>
                  <span
                    className={`ml-1 text-sm ${
                      plan.highlighted
                        ? "text-text-light-muted"
                        : "text-text-dark-secondary"
                    }`}
                  >
                    /month
                  </span>
                </div>

                {/* Features */}
                <ul className="mb-8 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        className={`mt-0.5 size-4 shrink-0 ${
                          plan.highlighted
                            ? "text-accent"
                            : "text-text-dark-primary"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlighted
                            ? "text-text-light-secondary"
                            : "text-text-dark-secondary"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.div
                  className="mt-auto"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <Button
                    className={`w-full h-11 text-sm font-medium ${
                      plan.highlighted
                        ? "bg-white text-bg-dark hover:bg-white/90"
                        : "bg-bg-dark text-white hover:bg-bg-dark/90"
                    }`}
                  >
                    Choose Plan
                  </Button>
                </motion.div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
