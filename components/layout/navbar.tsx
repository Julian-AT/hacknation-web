"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border-dark bg-[rgba(6,6,10,0.85)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8">
        {/* Logo */}
        <a href="#" className="text-lg font-semibold text-text-light-primary">
          Medoo
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-light-secondary transition-colors hover:text-text-light-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            className="text-sm text-text-light-secondary hover:text-text-light-primary hover:bg-transparent"
          >
            Sign in
          </Button>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button className="bg-white text-bg-dark hover:bg-white/90 text-sm font-medium">
              Book a demo
            </Button>
          </motion.div>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              className="inline-flex size-8 items-center justify-center rounded-lg text-text-light-primary hover:bg-white/10"
              aria-label="Open menu"
            >
              <HugeiconsIcon icon={Menu01Icon} className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-border-dark bg-bg-dark text-text-light-primary"
            >
              <SheetHeader>
                <SheetTitle className="text-text-light-primary">Medoo</SheetTitle>
                <SheetDescription className="text-text-light-secondary">
                  Navigation
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-4 p-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-base text-text-light-secondary transition-colors hover:text-text-light-primary"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-4 flex flex-col gap-3">
                  <Button
                    variant="outline"
                    className="w-full border-border-dark text-text-light-primary"
                  >
                    Sign in
                  </Button>
                  <Button className="w-full bg-white text-bg-dark hover:bg-white/90">
                    Book a demo
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
