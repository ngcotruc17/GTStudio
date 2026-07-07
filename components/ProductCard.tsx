"use client";

import { motion } from "framer-motion";
import { Gauge, Cpu, Check, Box } from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  index: number;
}

const categoryLabels: Record<Product["category"], string> = {
  script: "Script",
  nui: "NUI Interface",
  source: "Server Source",
};

const categoryColors: Record<Product["category"], string> = {
  script: "text-neon-cyan border-neon-cyan/20 bg-neon-cyan/5",
  nui: "text-neon-purple border-neon-purple/20 bg-neon-purple/5",
  source: "text-neon-pink border-neon-pink/20 bg-neon-pink/5",
};

export default function ProductCard({
  product,
  onSelect,
  index,
}: ProductCardProps) {
  // Extract mockup engine compatibility based on category
  const getCompatibilityList = (category: Product["category"]) => {
    if (category === "source") return ["QBCore", "MySQL"];
    if (category === "nui") return ["React", "Universal"];
    return ["ESX", "QBCore", "QBox"];
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      onClick={() => onSelect(product)}
      className="tech-corners gradient-border-tech group cursor-pointer overflow-hidden rounded-lg bg-bg-card/40 transition-all duration-300 hover:bg-bg-elevated/30"
    >
      {/* Visual Header/Thumbnail Mockup */}
      <div className="relative h-44 overflow-hidden border-b border-white/5 bg-[#08080c]">
        {/* Technical dot pattern background */}
        <div className="dot-grid absolute inset-0 opacity-[0.2]" />
        
        {/* Crosshair details */}
        <div className="absolute top-2 left-2 text-[9px] font-mono text-white/10 select-none">
          SYS: 0x{product.id.slice(0, 4).toUpperCase()}
        </div>
        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-white/10 select-none">
          SRC_MOD // VER_1.0
        </div>

        {/* Dynamic Wireframe Icon Display */}
        <div className="flex h-full items-center justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent opacity-60" />
          <div className="relative rounded-lg border border-white/5 bg-white/[0.01] p-5 transition-transform duration-500 group-hover:scale-105">
            <Box className="h-10 w-10 text-white/20 transition-colors duration-300 group-hover:text-neon-cyan/50" />
          </div>
        </div>

        {/* High-contrast status badges */}
        {product.badge && (
          <div className="absolute top-3 right-3 rounded border border-neon-cyan/20 bg-neon-cyan/10 px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-neon-cyan">
            {product.badge}
          </div>
        )}
      </div>

      {/* Main Info Body */}
      <div className="p-5 flex flex-col justify-between">
        <div>
          {/* Category Chipset & Resmon Engine */}
          <div className="mb-3 flex items-center justify-between">
            <span
              className={cn(
                "rounded border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide uppercase",
                categoryColors[product.category]
              )}
            >
              {categoryLabels[product.category]}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted">
              <Gauge className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">{product.resmon}</span>
            </span>
          </div>

          {/* Product Name */}
          <h3 className="mb-1.5 font-[family-name:var(--font-heading)] text-base font-bold text-text-primary transition-colors group-hover:text-neon-cyan">
            {product.name}
          </h3>

          {/* Description */}
          <p className="mb-4 line-clamp-2 text-xs text-text-secondary">
            {product.shortDescription}
          </p>

          {/* Technical Specs List */}
          <div className="mb-4 flex flex-wrap gap-1.5 border-t border-white/5 pt-3">
            {getCompatibilityList(product.category).map((comp) => (
              <span
                key={comp}
                className="inline-flex items-center gap-1 rounded bg-white/[0.02] border border-white/5 px-2 py-0.5 font-mono text-[9px] text-text-muted"
              >
                <Cpu className="h-2 w-2" />
                {comp}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Layout */}
        <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-auto">
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-base font-bold text-white">
              {formatPrice(product.price).replace("₫", "")}
            </span>
            <span className="font-mono text-[10px] text-text-muted">VND</span>
          </div>
          <span className="rounded bg-white/5 px-2 py-1 font-mono text-[9px] text-text-secondary transition-colors group-hover:bg-neon-cyan group-hover:text-bg-primary">
            DETAIL
          </span>
        </div>
      </div>
    </motion.div>
  );
}
