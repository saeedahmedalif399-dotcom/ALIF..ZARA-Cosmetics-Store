import React from 'react';
import { Product, StoreSettings } from '../types';
import { Star, Plus, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  settings: StoreSettings;
  onAddToCart: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
  isAdded?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  settings,
  onAddToCart,
  onOpenDetails,
  isAdded = false,
}) => {
  return (
    <div className="group relative bg-white border border-stone-200/90 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      
      {/* Product Image Slot */}
      <div 
        onClick={() => onOpenDetails(product)}
        className="relative aspect-[4/3] bg-stone-100 overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          onError={(e) => {
            // Fallback gradient if image not loaded
            const target = e.target as HTMLElement;
            target.parentElement!.classList.add('bg-stone-200');
            target.style.display = 'none';
          }}
        />

        {/* Quick View Button on Hover */}
        <div className="absolute inset-0 bg-stone-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 text-stone-900 text-xs font-semibold rounded-md shadow-sm">
            <Eye className="w-3.5 h-3.5" />
            <span>বিস্তারিত দেখুন</span>
          </span>
        </div>

        {/* Stock tag or discount */}
        {product.originalPrice && product.originalPrice > product.price && (
          <div className="absolute top-2.5 left-2.5">
            <span className="bg-rose-900 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% ছাড়
            </span>
          </div>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-stone-900/60 flex items-center justify-center">
            <span className="bg-stone-900 text-white text-xs font-bold px-3 py-1 rounded">
              স্টক শেষ (Out of Stock)
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        {/* Unboxed Metadata (Zero-pill discipline) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="uppercase tracking-wider text-[11px] font-semibold text-stone-500">
              {product.category === 'skincare' && 'স্কিনকেয়ার'}
              {product.category === 'cosmetics' && 'মেকআপ'}
              {product.category === 'fashion' && 'ফ্যাশন'}
              {product.category === 'fragrance' && 'সুগন্ধি'}
            </span>
            <div className="flex items-center gap-1 text-amber-600 font-medium font-mono text-[11px]">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              <span>{product.rating}</span>
              <span className="text-stone-400">({product.reviewsCount})</span>
            </div>
          </div>

          <h3
            onClick={() => onOpenDetails(product)}
            className="font-sans font-semibold text-sm sm:text-base text-stone-900 line-clamp-1 hover:text-stone-700 cursor-pointer transition-colors"
          >
            {product.name}
          </h3>

          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono tabular-nums text-base sm:text-lg font-bold text-stone-900">
              {settings.currency_symbol}{product.price.toLocaleString('en-US')}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-mono tabular-nums text-xs text-stone-400 line-through">
                {settings.currency_symbol}{product.originalPrice.toLocaleString('en-US')}
              </span>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              isAdded
                ? 'bg-emerald-700 text-white'
                : product.inStock
                ? 'bg-stone-900 text-white hover:bg-stone-800'
                : 'bg-stone-200 text-stone-400 cursor-not-allowed'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>যোগ হয়েছে</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>ব্যাগে নিন</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
