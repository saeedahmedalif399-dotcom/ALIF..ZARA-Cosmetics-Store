import React, { useState } from 'react';
import { Product, StoreSettings } from '../types';
import { X, Star, Truck, ShieldCheck, ShoppingBag, Plus, Minus } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  settings: StoreSettings;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  settings,
  onClose,
  onAddToCart,
}) => {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, qty);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-stone-500 hover:text-stone-900 bg-white/80 hover:bg-white rounded-full transition-colors cursor-pointer shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image */}
          <div className="relative aspect-square md:aspect-auto bg-stone-100">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-5">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                <span className="uppercase tracking-widest font-semibold text-stone-500">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-amber-600 font-mono text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{product.rating}</span>
                  <span className="text-stone-400">({product.reviewsCount} রিভিউ)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-sans font-bold text-xl text-stone-900 leading-snug">
                {product.name}
              </h2>

              {product.volumeOrSize && (
                <p className="text-xs text-stone-500 font-mono mt-1">
                  সাইজ/পরিমাণ: {product.volumeOrSize}
                </p>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-2.5 my-3">
                <span className="font-mono tabular-nums text-2xl font-bold text-stone-900">
                  {settings.currency_symbol}{product.price.toLocaleString('en-US')}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="font-mono tabular-nums text-sm text-stone-400 line-through">
                    {settings.currency_symbol}{product.originalPrice.toLocaleString('en-US')}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans mb-4">
                {product.description}
              </p>

              {/* Ingredients / Highlights */}
              {product.ingredients && (
                <div className="bg-stone-50 p-3 rounded-lg border border-stone-200/70 text-xs text-stone-700 space-y-1">
                  <span className="font-semibold block text-stone-900">প্রধান উপাদান:</span>
                  <p className="text-[11px] text-stone-600 font-mono leading-normal">
                    {product.ingredients}
                  </p>
                </div>
              )}
            </div>

            {/* Actions & Delivery */}
            <div className="space-y-4 pt-3 border-t border-stone-200">
              {/* Quantity Stepper */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-700">পরিমাণ:</span>
                <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-stone-50">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono tabular-nums font-bold px-3 text-xs text-stone-900">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Add to Bag CTA */}
              <button
                onClick={handleAdd}
                disabled={!product.inStock}
                className={`w-full py-3 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                  product.inStock
                    ? 'bg-stone-900 text-white hover:bg-stone-800'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {product.inStock
                    ? `ব্যাগে যোগ করুন (${settings.currency_symbol}${(product.price * qty).toLocaleString('en-US')})`
                    : 'স্টক নেই'}
                </span>
              </button>

              {/* Fast Delivery Note */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-500 pt-1">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                  <span>হোম ডেলিভারি ২৪-৭২ ঘণ্টায়</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                  <span>১০০% আসল প্রোডাক্ট</span>
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
