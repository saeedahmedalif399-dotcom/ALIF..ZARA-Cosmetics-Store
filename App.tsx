import React, { useState, useEffect } from 'react';
import {
  StoreSettings,
  Product,
  Order,
  CartItem,
} from './types';
import {
  getLocalSettings,
  saveLocalSettings,
  getLocalProducts,
  saveLocalProducts,
  getLocalOrders,
  saveLocalOrders,
} from './lib/storage';
import { loadSettingsFromSupabase, loadProductsFromSupabase } from './lib/supabase';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { OrderTrackModal } from './components/OrderTrackModal';

import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminProducts } from './components/admin/AdminProducts';
import { AdminOrders } from './components/admin/AdminOrders';
import { AdminSettings } from './components/admin/AdminSettings';

import {
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Instagram,
  Facebook,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

export default function App() {
  // App View Mode
  const [view, setView] = useState<'store' | 'admin'>('store');
  const [adminTab, setAdminTab] = useState<'dashboard' | 'products' | 'orders' | 'settings'>('settings');

  // Persistent States
  const [settings, setSettings] = useState<StoreSettings>(() => getLocalSettings());
  const [products, setProducts] = useState<Product[]>(() => getLocalProducts());
  const [orders, setOrders] = useState<Order[]>(() => getLocalOrders());

  // Store UI States
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Sync settings and products from Supabase if configured on initial load
  useEffect(() => {
    async function initSupabaseData() {
      if (settings.supabase_url && settings.supabase_anon_key) {
        const remoteSettings = await loadSettingsFromSupabase(
          settings.supabase_url,
          settings.supabase_anon_key,
          settings.supabase_table
        );
        if (remoteSettings) {
          setSettings((prev) => {
            const merged = { ...prev, ...remoteSettings };
            saveLocalSettings(merged);
            return merged;
          });
        }

        const remoteProducts = await loadProductsFromSupabase(settings);
        if (remoteProducts && remoteProducts.length > 0) {
          setProducts(remoteProducts);
          saveLocalProducts(remoteProducts);
        }
      }
    }
    initSupabaseData();
  }, []);

  // Update Settings
  const handleSaveSettings = (newSettings: StoreSettings) => {
    setSettings(newSettings);
    saveLocalSettings(newSettings);
  };

  // Update Products
  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    saveLocalProducts(newProducts);
  };

  // Update Orders
  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    saveLocalOrders(newOrders);
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 1800);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleOrderSuccess = (newOrder: Order) => {
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    saveLocalOrders(updatedOrders);
    setCart([]);
    setConfirmedOrder(newOrder);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased flex flex-col justify-between selection:bg-rose-900 selection:text-white">
      
      {view === 'admin' ? (
        // Admin View
        <AdminLayout
          currentTab={adminTab}
          onTabChange={setAdminTab}
          onBackToStore={() => setView('store')}
          settings={settings}
        >
          {adminTab === 'dashboard' && (
            <AdminDashboard
              orders={orders}
              products={products}
              settings={settings}
              onNavigateTab={setAdminTab}
            />
          )}

          {adminTab === 'products' && (
            <AdminProducts
              products={products}
              settings={settings}
              onUpdateProducts={handleUpdateProducts}
            />
          )}

          {adminTab === 'orders' && (
            <AdminOrders
              orders={orders}
              settings={settings}
              onUpdateOrders={handleUpdateOrders}
            />
          )}

          {adminTab === 'settings' && (
            <AdminSettings
              settings={settings}
              onSaveSettings={handleSaveSettings}
            />
          )}
        </AdminLayout>
      ) : (
        // Storefront View
        <>
          <div>
            {/* Announcement Top Bar */}
            <AnnouncementBar settings={settings} />

            {/* Main Navbar */}
            <Navbar
              settings={settings}
              cartCount={totalCartCount}
              onOpenCart={() => setIsCartOpen(true)}
              onOpenAdmin={() => {
                setView('admin');
                setAdminTab('settings');
              }}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            {/* Hero Showcase */}
            <Hero
              settings={settings}
              onExploreClick={() => {
                const catalogEl = document.getElementById('catalog');
                catalogEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              onTrackOrderClick={() => setIsTrackingOpen(true)}
            />

            {/* Catalog Section */}
            <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              
              {/* Section Header & Category Filters */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-200">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                    <span>এক্সক্লুসিভ কালেকশন</span>
                    <span aria-hidden="true">·</span>
                    <span>১০০% খাঁটি পণ্য</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                    জনপ্রিয় বিউটি ও ফ্যাশন আইটেম
                  </h2>
                </div>

                {/* Filter Pills / Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-stone-200/70 rounded-xl overflow-x-auto no-scrollbar">
                  {[
                    { id: 'all', label: 'সব পণ্য' },
                    { id: 'skincare', label: 'স্কিনকেয়ার' },
                    { id: 'cosmetics', label: 'মেকআপ' },
                    { id: 'fashion', label: 'ফ্যাশন' },
                    { id: 'fragrance', label: 'সুগন্ধি' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`px-3 sm:px-4 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                        selectedCategory === tab.id
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-8">
                {filteredProducts.length === 0 ? (
                  <div className="col-span-full text-center py-16 text-stone-500 space-y-2">
                    <p className="text-base font-semibold text-stone-800">কোনো পণ্য পাওয়া যায়নি</p>
                    <p className="text-xs">অনুগ্রহ করে অন্য কোনো শব্দ দিয়ে সার্চ করুন অথবা ক্যাটাগরি পরিবর্তন করুন।</p>
                  </div>
                ) : (
                  filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      settings={settings}
                      onAddToCart={(prod) => handleAddToCart(prod, 1)}
                      onOpenDetails={(prod) => setQuickViewProduct(prod)}
                      isAdded={recentlyAddedId === product.id}
                    />
                  ))
                )}
              </div>

            </section>

            {/* Story & Craftsmanship Section */}
            <section className="bg-stone-100 py-16 border-y border-stone-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-stone-200">
                    <img
                      src="/src/assets/images/hero_luxury_beauty_1795802115197.jpg"
                      alt="ALIF..ZARA Craftsmanship"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-stone-500 uppercase">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>আমাদের অঙ্গীকার</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 leading-tight">
                      বিশুদ্ধ উপাদান ও আভিজাত্যের নিখুঁত স্পর্শ
                    </h2>

                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
                      {settings.store_name}-এ আমরা বিশ্বাস করি সৌন্দর্য কোনো কৃত্রিম বিষয় নয়। আমাদের প্রতিটি প্রসাধন ও পোশাক সংগৃহীত হয় বিশ্বস্ত উৎস থেকে, যা আপনার ত্বকের জন্য সম্পূর্ণ নিরাপদ ও ক্ষতিকর রাসায়নিক মুক্ত।
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                      <div className="p-4 bg-white rounded-xl border border-stone-200/80 space-y-1">
                        <span className="font-semibold text-stone-900 text-xs block">ডার্মাটোলজিক্যালি পরীক্ষিত</span>
                        <span className="text-[11px] text-stone-500">সংবেদনশীল ত্বকের জন্য আদর্শ এবং নিরাপদ ফর্মুলেশন।</span>
                      </div>

                      <div className="p-4 bg-white rounded-xl border border-stone-200/80 space-y-1">
                        <span className="font-semibold text-stone-900 text-xs block">প্রিমিয়াম হ্যান্ডপিকড ফ্যাশন</span>
                        <span className="text-[11px] text-stone-500">রুচিশীল সিল্ক স্কার্ফ ও লাইফস্টাইল উপাদান।</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <footer className="bg-stone-900 text-stone-300 pt-14 pb-8 border-t border-stone-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Brand Column */}
                <div className="md:col-span-5 space-y-4">
                  <span className="font-display text-2xl font-bold text-white tracking-widest uppercase block">
                    {settings.store_name}
                  </span>
                  <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
                    {settings.store_tagline || 'সৌন্দর্য, মেকআপ ও ফ্যাশনের প্রিমিয়াম অনলাইন গন্তব্য। সঠিক মূল্যে খাঁটি পণ্য পৌঁছে দেওয়াই আমাদের লক্ষ্য।'}
                  </p>
                  
                  {/* Social Links */}
                  <div className="flex items-center gap-3 pt-2">
                    {settings.facebook_url && (
                      <a
                        href={settings.facebook_url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                        aria-label="Facebook"
                      >
                        <Facebook className="w-4 h-4" />
                      </a>
                    )}
                    {settings.instagram_url && (
                      <a
                        href={settings.instagram_url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="md:col-span-3 space-y-3 text-xs">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">কালেকশন</h4>
                  <ul className="space-y-2 text-stone-400">
                    <li>
                      <button onClick={() => setSelectedCategory('skincare')} className="hover:text-white transition-colors cursor-pointer">
                        স্কিনকেয়ার সিরাম ও ক্রিম
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setSelectedCategory('cosmetics')} className="hover:text-white transition-colors cursor-pointer">
                        ভেলভেট ম্যাট লিপস্টিক
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setSelectedCategory('fashion')} className="hover:text-white transition-colors cursor-pointer">
                        মালবেরি সিল্ক স্কার্ফ
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setSelectedCategory('fragrance')} className="hover:text-white transition-colors cursor-pointer">
                        লাক্সারি পারফিউম
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Contact & Admin */}
                <div className="md:col-span-4 space-y-3 text-xs">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">যোগাযোগ ও ঠিকানা</h4>
                  <div className="space-y-2 text-stone-400">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                      <span>{settings.store_address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-stone-500 shrink-0" />
                      <span>{settings.store_phone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-stone-500 shrink-0" />
                      <span>{settings.store_email}</span>
                    </p>
                  </div>

                  <div className="pt-3">
                    <button
                      onClick={() => {
                        setView('admin');
                        setAdminTab('settings');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-4 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>অ্যাডমিন সেটিংস পোর্টাল {'>'}</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Bottom Copyright */}
              <div className="pt-8 border-t border-stone-800 text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p>© {new Date().getFullYear()} {settings.store_name}. সর্বস্বত্ব সংরক্ষিত।</p>
                <div className="flex items-center gap-4 text-[11px]">
                  <span>ক্যাশ অন ডেলিভারি</span>
                  <span aria-hidden="true">·</span>
                  <span>বিকাশ ও নগদ পেমেন্ট</span>
                  <span aria-hidden="true">·</span>
                  <span>সুপাবেজ ক্লাউড সিঙ্ক</span>
                </div>
              </div>
            </div>
          </footer>
        </>
      )}

      {/* Global Modals & Drawers */}
      <ProductDetailModal
        product={quickViewProduct}
        settings={settings}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        settings={settings}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        settings={settings}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderConfirmationModal
        order={confirmedOrder}
        settings={settings}
        onClose={() => setConfirmedOrder(null)}
      />

      <OrderTrackModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        orders={orders}
        settings={settings}
      />

    </div>
  );
}
