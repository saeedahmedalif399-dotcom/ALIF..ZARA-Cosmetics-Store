import React from 'react';
import { Order, Product, StoreSettings } from '../../types';
import { DollarSign, ShoppingCart, CheckCircle2, Clock, AlertTriangle, ArrowUpRight } from 'lucide-react';

interface AdminDashboardProps {
  orders: Order[];
  products: Product[];
  settings: StoreSettings;
  onNavigateTab: (tab: 'products' | 'orders' | 'settings') => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  orders,
  products,
  settings,
  onNavigateTab,
}) => {
  const totalSales = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const deliveredCount = orders.filter((o) => o.status === 'delivered').length;
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const lowStockProducts = products.filter((p) => p.stockCount <= 20 || !p.inStock);

  return (
    <div className="space-y-6">
      
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Revenue */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-stone-500 uppercase tracking-wider block">
              মোট বিক্রয় (Sales)
            </span>
            <span className="font-mono tabular-nums text-2xl font-bold text-stone-900 mt-1 block">
              {settings.currency_symbol}{totalSales.toLocaleString('en-US')}
            </span>
            <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>চলতি মাসের হিসাব</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-stone-500 uppercase tracking-wider block">
              মোট অর্ডার
            </span>
            <span className="font-mono tabular-nums text-2xl font-bold text-stone-900 mt-1 block">
              {orders.length} টি
            </span>
            <button
              onClick={() => onNavigateTab('orders')}
              className="text-[11px] text-stone-600 hover:text-stone-900 font-medium underline mt-1 block"
            >
              সব অর্ডার দেখুন
            </button>
          </div>
          <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800">
            <ShoppingCart className="w-6 h-6" />
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-stone-500 uppercase tracking-wider block">
              পেন্ডিং অর্ডার
            </span>
            <span className="font-mono tabular-nums text-2xl font-bold text-amber-600 mt-1 block">
              {pendingCount} টি
            </span>
            <span className="text-[11px] text-stone-500 mt-1 block">
              প্রসেসিংয়ের অপেক্ষায়
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Completed Deliveries */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-stone-500 uppercase tracking-wider block">
              ডেলিভারি সম্পন্ন
            </span>
            <span className="font-mono tabular-nums text-2xl font-bold text-emerald-700 mt-1 block">
              {deliveredCount} টি
            </span>
            <span className="text-[11px] text-stone-500 mt-1 block">
              সফলভাবে কাস্টমার পেয়েছেন
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Grid: Recent Orders & Low Stock Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Orders List */}
        <div className="lg:col-span-8 bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div>
              <h3 className="font-semibold text-stone-900 text-sm">সাম্প্রতিক অর্ডারসমূহ</h3>
              <p className="text-xs text-stone-500">গ্রাহকদের সর্বশেষ অর্ডার রেকর্ড</p>
            </div>
            <button
              onClick={() => onNavigateTab('orders')}
              className="text-xs font-semibold text-stone-900 hover:underline"
            >
              সব দেখুন →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500 uppercase text-[10px]">
                  <th className="py-2.5 font-semibold">আইডি</th>
                  <th className="py-2.5 font-semibold">গ্রাহকের নাম ও ফোন</th>
                  <th className="py-2.5 font-semibold">পেমেন্ট</th>
                  <th className="py-2.5 font-semibold">মূল্য</th>
                  <th className="py-2.5 font-semibold">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50/70">
                    <td className="py-3 font-mono font-bold text-stone-900">{order.id}</td>
                    <td className="py-3">
                      <span className="font-medium text-stone-900 block">{order.customerName}</span>
                      <span className="font-mono text-stone-500 text-[11px]">{order.customerPhone}</span>
                    </td>
                    <td className="py-3 uppercase font-medium text-stone-700">
                      {order.paymentMethod}
                    </td>
                    <td className="py-3 font-mono tabular-nums font-semibold text-stone-900">
                      {settings.currency_symbol}{order.total.toLocaleString('en-US')}
                    </td>
                    <td className="py-3">
                      <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-stone-100 text-stone-800">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Warning Card */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <div>
              <h3 className="font-semibold text-stone-900 text-sm">ইনভেন্টরি সতর্কতা</h3>
              <p className="text-xs text-stone-500">স্টক কম থাকা পণ্যসমূহ</p>
            </div>
          </div>

          <div className="space-y-3">
            {lowStockProducts.length === 0 ? (
              <p className="text-xs text-stone-500 py-4 text-center">
                সব পণ্যের পর্যাপ্ত স্টক রয়েছে।
              </p>
            ) : (
              lowStockProducts.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-xs p-2 rounded-lg bg-stone-50 border border-stone-200/60">
                  <div className="truncate max-w-[70%]">
                    <span className="font-medium text-stone-900 block truncate">{p.name}</span>
                    <span className="text-[11px] text-stone-500 uppercase">{p.category}</span>
                  </div>
                  <span className="font-mono font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded text-[11px]">
                    {p.stockCount} টি অবশিষ্ট
                  </span>
                </div>
              ))
            )}
          </div>

          <button
            onClick={() => onNavigateTab('products')}
            className="w-full mt-2 py-2 px-3 text-xs font-semibold text-stone-800 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
          >
            পণ্য তালিকা পরিচালনা করুন
          </button>
        </div>

      </div>

    </div>
  );
};
