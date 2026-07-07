"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <h2
        className={cn(
          "font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          "text-text-primary"
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple",
          align === "center" && "mx-auto"
        )}
      />
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-text-secondary sm:text-lg md:mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
