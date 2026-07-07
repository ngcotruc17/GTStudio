"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

const filterTabs: { key: ProductCategory; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "script", label: "Scripts lẻ" },
  { key: "nui", label: "Giao diện NUI" },
  { key: "source", label: "Full Sources" },
];

export default function ProductShowcase() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    return products.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="products" className="relative px-4 py-24 md:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-neon-cyan/3 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          title="Sản Phẩm Nổi Bật"
          subtitle="Khám phá bộ sưu tập Scripts, giao diện NUI và Source Server được tối ưu hóa sâu cho FiveM."
        />

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={cn(
                "relative rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200",
                activeFilter === tab.key
                  ? "text-bg-primary"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {activeFilter === tab.key && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-cyan-dim"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        <AnimatePresence>
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center text-text-secondary"
            >
              Không có sản phẩm nào trong danh mục này.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
