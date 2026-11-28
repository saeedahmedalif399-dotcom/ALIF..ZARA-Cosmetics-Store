import React from 'react';
import { StoreSettings } from '../../types';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Settings as SettingsIcon,
  Store,
  ExternalLink,
} from 'lucide-react';

interface AdminLayoutProps {
  currentTab: 'dashboard' | 'products' | 'orders' | 'settings';
  onTabChange: (tab: 'dashboard' | 'products' | 'orders' | 'settings') => void;
  onBackToStore: () => void;
  settings: StoreSettings;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onTabChange,
  onBackToStore,
  settings,
  children,
}) => {
  return (
    <div className="min-h-screen bg-stone-100/60 font-sans text-stone-900 pb-16">
      
      {/* Admin Header */}
      <header className="bg-stone-900 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand + Admin Tag */}
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-bold tracking-widest uppercase">
                {settings.store_name}
              </span>
              <span className="text-[11px] font-mono bg-stone-800 text-amber-300 px-2 py-0.5 rounded border border-stone-700">
                ADMIN CONSOLE
              </span>
            </div>

            {/* Back to Store Action */}
            <div className="flex items-center gap-3">
              <button
                onClick={onBackToStore}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-stone-200 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-lg transition-colors border border-stone-700 cursor-pointer"
              >
                <Store className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">ওয়েবসাইটে ফিরে যান</span>
                <span className="sm:hidden">স্টোর</span>
                <ExternalLink className="w-3 h-3 text-stone-400" />
              </button>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto border-t border-stone-800/80 py-2 no-scrollbar">
            <button
              onClick={() => onTabChange('dashboard')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                currentTab === 'dashboard'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>ড্যাশবোর্ড</span>
            </button>

            <button
              onClick={() => onTabChange('products')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                currentTab === 'products'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>পণ্য ব্যবস্থাপনা</span>
            </button>

            <button
              onClick={() => onTabChange('orders')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                currentTab === 'orders'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>অর্ডারসমূহ</span>
            </button>

            <button
              onClick={() => onTabChange('settings')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                currentTab === 'settings'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800'
              }`}
            >
              <SettingsIcon className="w-3.5 h-3.5" />
              <span>সেটিংস ও সুপাবেজ</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Tab Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {children}
      </main>

    </div>
  );
};
