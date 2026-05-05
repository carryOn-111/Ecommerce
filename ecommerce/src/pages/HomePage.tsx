import { useMemo } from "react";
import type { Product } from "../types";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useState } from "react";

interface HomePageProps {
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export default function HomePage({ onAddToCart, onBuyNow, search }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase());
      const matchCategory = activeCategory === "All" || p.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-8 mb-8 text-white flex items-center justify-between overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-blue-200 text-sm font-medium mb-1">🔥 Limited-time deals</p>
          <h1 className="text-3xl font-black mb-2 leading-tight">Up to 40% off<br />top-rated tech</h1>
          <p className="text-blue-100 text-sm">Free shipping on orders over $50</p>
        </div>
        <span className="text-8xl opacity-20 absolute right-8 text-white">🛍️</span>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? "bg-blue-700 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="text-sm text-slate-500 mb-4">
        {filtered.length === 0 ? "No products found" : `${filtered.length} product${filtered.length !== 1 ? "s" : ""} found`}
        {search && <span className="text-blue-700"> for "{search}"</span>}
      </p>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <span className="text-5xl block mb-4">🔍</span>
          <p className="text-lg font-medium">No products match your search</p>
          <p className="text-sm">Try a different keyword or category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onBuyNow={onBuyNow} />
          ))}
        </div>
      )}
    </main>
  );
}