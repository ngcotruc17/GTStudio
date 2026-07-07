"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Gauge,
  CheckCircle2,
  Code,
  Play,
  ShoppingCart,
} from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const DISCORD_URL = "https://discord.gg/65CW2m4ZYy";

const categoryLabels: Record<Product["category"], string> = {
  script: "Script",
  nui: "NUI",
  source: "Full Source",
};

const categoryColors: Record<Product["category"], string> = {
  script: "bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20",
  nui: "bg-neon-purple/10 text-neon-purple border-neon-purple/20",
  source: "bg-neon-pink/10 text-neon-pink border-neon-pink/20",
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, handleKeyDown]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-default bg-bg-secondary shadow-2xl shadow-black/50"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 rounded-full bg-bg-elevated/80 p-2 text-text-secondary transition-colors hover:bg-bg-elevated hover:text-text-primary"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header Image Area */}
            <div className="relative h-56 overflow-hidden rounded-t-2xl bg-gradient-to-br from-bg-card via-bg-elevated to-bg-card sm:h-64">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-purple/5" />
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,240,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.5) 1px, transparent 1px)`,
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Product Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-bg-secondary via-bg-secondary/80 to-transparent p-6 pt-16">
                <div className="mb-2 flex items-center gap-3">
                  <span
                    className={cn(
                      "rounded-md border px-2.5 py-1 text-xs font-medium",
                      categoryColors[product.category]
                    )}
                  >
                    {categoryLabels[product.category]}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
                    <Gauge className="h-3 w-3" />
                    Resmon: {product.resmon}
                  </span>
                  {product.badge && (
                    <span className="rounded-md bg-gradient-to-r from-neon-cyan to-neon-purple px-2.5 py-1 text-xs font-bold text-bg-primary">
                      {product.badge}
                    </span>
                  )}
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-text-primary sm:text-3xl">
                  {product.name}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6">
              {/* Description */}
              <div>
                <p className="text-base leading-relaxed text-text-secondary">
                  {product.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-heading)] text-base font-semibold text-text-primary">
                  <CheckCircle2 className="h-4 w-4 text-neon-cyan" />
                  Tính năng nổi bật
                </h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neon-cyan" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Native Functions */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-heading)] text-base font-semibold text-text-primary">
                  <Code className="h-4 w-4 text-neon-purple" />
                  Native Functions sử dụng
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.nativeFunctions.map((fn) => (
                    <code
                      key={fn}
                      className="rounded-md border border-border-default bg-bg-card px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-neon-purple"
                    >
                      {fn}
                    </code>
                  ))}
                </div>
              </div>

              {/* Video Demo */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-heading)] text-base font-semibold text-text-primary">
                  <Play className="h-4 w-4 text-neon-cyan" />
                  Video Demo
                </h3>
                <div className="overflow-hidden rounded-xl border border-border-default bg-bg-card">
                  <div className="relative aspect-video w-full">
                    <iframe
                      src={product.videoUrl}
                      title={`${product.name} Demo`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Purchase Section */}
              <div className="rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 p-5">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="font-[family-name:var(--font-heading)] text-2xl font-bold text-neon-cyan">
                      {formatPrice(product.price)}
                    </div>
                    <p className="mt-1 text-sm text-text-secondary">
                      Bao gồm hỗ trợ cài đặt miễn phí lần đầu
                    </p>
                  </div>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim px-6 py-3 text-sm font-semibold text-bg-primary transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/30"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Mua ngay qua Discord
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="mt-3 rounded-lg bg-bg-card/60 p-3">
                  <p className="font-[family-name:var(--font-mono)] text-xs text-text-muted">
                    Cú pháp mua hàng:{" "}
                    <span className="text-neon-cyan">
                      /mua {product.id} - [Tên Server] - [SĐT Zalo]
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
