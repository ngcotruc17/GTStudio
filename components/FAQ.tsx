"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/faq";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative px-4 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-0 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-neon-cyan/3 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <SectionHeading
          title="Câu Hỏi Thường Gặp"
          subtitle="Những thắc mắc phổ biến từ khách hàng. Nếu không tìm thấy câu trả lời, hãy liên hệ qua Discord."
        />

        <div className="space-y-3">
          {faqItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={cn(
                "overflow-hidden rounded-xl border transition-colors duration-300",
                openId === item.id
                  ? "border-neon-cyan/30 bg-bg-elevated/80"
                  : "border-border-default bg-bg-card/40 hover:border-border-glow hover:bg-bg-card/60"
              )}
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between p-5 text-left"
                aria-expanded={openId === item.id}
              >
                <span
                  className={cn(
                    "pr-4 text-sm font-medium transition-colors sm:text-base",
                    openId === item.id
                      ? "text-neon-cyan"
                      : "text-text-primary"
                  )}
                >
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 transition-colors",
                      openId === item.id
                        ? "text-neon-cyan"
                        : "text-text-muted"
                    )}
                  />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border-default px-5 pb-5 pt-4">
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
