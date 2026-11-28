import React from 'react';
import { ShoppingBag, ShieldCheck, Search } from 'lucide-react';
import { StoreSettings } from '../types';

interface NavbarProps {
  settings: StoreSettings;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  cartCount,
  onOpenCart,
  onOpenAdmin,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 sm:gap-8 h-18">
          
          {/* Zone 1: Single text element wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onSelectCategory('all')}
              className="text-left group cursor-pointer focus-visible:outline-none"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-widest text-stone-900 uppercase block leading-none">
                {settings.store_name}
              </span>
              <span className="text-[10px] tracking-widest text-stone-500 uppercase block font-sans mt-0.5">
                Luxury & Essentials
              </span>
            </button>
          </div>

          {/* Zone 2: 4-5 clean single-line text navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-700">
            <button
              onClick={() => onSelectCategory('all')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 pb-0.5 ${
                selectedCategory === 'all'
                  ? 'text-stone-900 border-b-2 border-stone-900 font-semibold'
                  : 'text-stone-600'
              }`}
            >
              সব কালেকশন
            </button>
            <button
              onClick={() => onSelectCategory('skincare')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 pb-0.5 ${
                selectedCategory === 'skincare'
                  ? 'text-stone-900 border-b-2 border-stone-900 font-semibold'
                  : 'text-stone-600'
              }`}
            >
              স্কিনকেয়ার
            </button>
            <button
              onClick={() => onSelectCategory('cosmetics')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 pb-0.5 ${
                selectedCategory === 'cosmetics'
                  ? 'text-stone-900 border-b-2 border-stone-900 font-semibold'
                  : 'text-stone-600'
              }`}
            >
              মেকআপ
            </button>
            <button
              onClick={() => onSelectCategory('fashion')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 pb-0.5 ${
                selectedCategory === 'fashion'
                  ? 'text-stone-900 border-b-2 border-stone-900 font-semibold'
                  : 'text-stone-600'
              }`}
            >
              ফ্যাশন
            </button>
            <button
              onClick={() => onSelectCategory('fragrance')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 pb-0.5 ${
                selectedCategory === 'fragrance'
                  ? 'text-stone-900 border-b-2 border-stone-900 font-semibold'
                  : 'text-stone-600'
              }`}
            >
              সুগন্ধি
            </button>
          </nav>

          {/* Search bar inside header for easy finding */}
          <div className="hidden md:flex items-center relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="পণ্য খুঁজুন..."
              className="w-full bg-stone-100 hover:bg-stone-200/70 focus:bg-white text-xs pl-9 pr-3 py-2 rounded-lg border border-stone-200 focus:border-stone-900 focus:outline-none transition-all placeholder:text-stone-400"
            />
          </div>

          {/* Zone 3: Primary Actions (Admin Portal + Shopping Bag) */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Admin Switcher */}
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors whitespace-nowrap shrink-0 border border-stone-200/80"
              title="অ্যাডমিন প্যানেলে প্রবেশ করুন"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              <span className="hidden sm:inline">অ্যাডমিন প্যানেল</span>
              <span className="sm:hidden">অ্যাডমিন</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-white bg-stone-900 hover:bg-stone-800 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
              aria-label="শপিং ব্যাগ দেখুন"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">ব্যাগ</span>
              <span className="font-mono tabular-nums bg-white text-stone-900 text-[11px] font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
