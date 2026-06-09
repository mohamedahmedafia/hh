import React, { useState } from "react";
import { Product } from "../types";
import { ShoppingCart, Star, Check, Info, ShieldCheck, Zap } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, isInCart }) => {
  const [showSpecs, setShowSpecs] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-amber-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group" id={`product-${product.id}`}>
      {/* Product Image Panel */}
      <div className="relative overflow-hidden aspect-[4/3] bg-slate-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10" style={{ direction: "rtl" }}>
          {product.featured && (
            <span className="bg-amber-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-current" /> الأكثر مبيعاً
            </span>
          )}
          <span className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" /> {product.energyClass}
          </span>
        </div>

        {/* Brand Badge */}
        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-md font-medium">
          {product.brand}
        </div>
      </div>

      {/* Product Content info */}
      <div className="p-5 flex-1 flex flex-col" style={{ direction: "rtl" }}>
        <h3 className="text-slate-900 font-bold text-[17px] leading-snug tracking-tight mb-2 min-h-[50px] line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-500 font-medium">({product.rating})</span>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        {/* Warranty Tag */}
        <div className="bg-amber-50/70 border border-amber-100 rounded-lg py-1.5 px-3 mb-4 flex items-center gap-2 text-amber-800 text-[11.5px] font-medium self-start w-full">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{product.warranty}</span>
        </div>

        {/* Specs Toggle */}
        <div className="mb-4">
          <button
            onClick={() => setShowSpecs(!showSpecs)}
            className="text-amber-700 hover:text-amber-800 text-xs font-semibold flex items-center gap-1.5 transition-all outline-hidden"
            id={`toggle-specs-${product.id}`}
          >
            <Info className="w-4 h-4" />
            {showSpecs ? "إخفاء المواصفات الفنية" : "عرض المواصفات الفنية المكاملة"}
          </button>

          {showSpecs && (
            <div className="mt-2 text-xs bg-slate-50/80 rounded-xl p-3 border border-slate-100/80 text-slate-700 space-y-1.5 animate-fadeIn">
              {product.specs.map((spec, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <span className="text-amber-500 font-extrabold shrink-0">•</span>
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info: Price & Action */}
        <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto gap-2">
          <div>
            <span className="text-xs text-slate-400 block font-medium">سعر الكاش فوري</span>
            <span className="text-slate-900 font-extrabold text-xl font-mono">
              {product.price.toLocaleString("ar-EG")} <span className="text-xs font-sans font-bold text-slate-600">ج.م</span>
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            id={`btn-add-cart-${product.id}`}
            className={`cursor-pointer flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 outline-hidden ${
              product.stock === 0
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : isInCart
                ? "bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100"
                : "bg-slate-950 text-white hover:bg-amber-500 hover:text-slate-950 active:scale-95 shadow-xs"
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4" /> added_to_cart
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" /> أضف للسلة
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
