"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FadeIn } from "@/components/shared/fade-in";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  return (
    <section id="faq" className="bg-bg-light py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        {/* Header */}
        <FadeIn className="mb-14 text-center">
          <h2 className="text-3xl font-semibold text-text-dark-primary md:text-5xl text-balance">
            Still wondering how it works?
          </h2>
          <p className="mt-2 font-display text-2xl italic text-text-dark-primary md:text-4xl">
            We&rsquo;ve got you covered
          </p>
        </FadeIn>

        {/* Accordion */}
        <FadeIn delay={0.1}>
          <Accordion className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                value={i}
                className="rounded-2xl border border-border-light bg-white px-6 not-last:border-b-0"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-text-dark-primary hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed text-text-dark-secondary">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </div>
    </section>
  );
}
