"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: {},
  visible: (delayChildren: number) => ({
    transition: {
      staggerChildren: 0.08,
      delayChildren,
    },
  }),
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
}

export function StaggerContainer({
  children,
  className,
  delayChildren = 0,
}: StaggerContainerProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      custom={delayChildren}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
