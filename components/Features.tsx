"use client";

import { motion } from "framer-motion";
import { Zap, Palette, Code2, Headset } from "lucide-react";
import { features } from "@/data/features";
import SectionHeading from "./SectionHeading";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Palette,
  Code2,
  HeadsetIcon: Headset,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative px-4 py-20 md:py-28">
      {/* Blueprint Grid Layout */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="dot-grid absolute inset-0 opacity-[0.2]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          title="Tiêu Chuẩn Lập Trình"
          subtitle="Chúng tôi không thiết kế đại trà. Mọi resource đều tuân thủ các quy tắc tối ưu nghiêm ngặt nhất."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                variants={cardVariants}
                className="gradient-border-tech tech-corners relative rounded-lg bg-bg-card/45 p-6 hover:bg-bg-elevated/40"
              >
                {/* Tech CAD Crosshairs inside card */}
                <div className="absolute top-2 right-2 font-mono text-[9px] text-white/5 select-none">
                  [0{idx + 1}]
                </div>

                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className="mb-4 inline-flex rounded bg-white/[0.03] border border-white/5 p-2.5">
                      {IconComponent && (
                        <IconComponent className="h-5 w-5 text-neon-cyan" />
                      )}
                    </div>
                    <h3 className="mb-2 font-[family-name:var(--font-heading)] text-base font-semibold text-text-primary">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
