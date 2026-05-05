import { useState } from "react";
import type { Product } from "../types";
import StarRating from "./StarRating";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onBuyNow }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group">
      <div className="bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center h-44 relative">
        <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
          {product.emoji}
        </span>
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
          -{discount}%
        </span>
        <span className="absolute top-3 right-3 bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">
          {product.category}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-slate-800 text-sm leading-tight mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed mb-2 flex-1">
          {product.desc}
        </p>

        <StarRating rating={product.rating} />

        <div className="mt-3 mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-blue-700">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-slate-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          </div>
          <p className="text-xs text-green-600 font-medium mt-0.5">
            You save ${(product.originalPrice - product.price).toFixed(2)}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleAdd}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
              added
                ? "bg-green-500 text-white border-green-500"
                : "bg-white text-blue-700 border-blue-200 hover:bg-blue-50"
            }`}
          >
            {added ? "✓ Added!" : "Add to Cart"}
          </button>
          <button
            onClick={() => onBuyNow(product)}
            className="flex-1 py-2 rounded-xl text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800 transition-colors"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
