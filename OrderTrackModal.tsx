import React, { useState } from 'react';
import { Order, StoreSettings } from '../types';
import { X, Search, PackageCheck, Clock, CheckCircle2, Truck, AlertCircle } from 'lucide-react';

interface OrderTrackModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  settings: StoreSettings;
}

export const OrderTrackModal: React.FC<OrderTrackModalProps> = ({
  isOpen,
  onClose,
  orders,
  settings,
}) => {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [matchedOrders, setMatchedOrders] = useState<Order[]>([]);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim().toLowerCase();
    if (!clean) return;

    const filtered = orders.filter(
      (o) =>
        o.id.toLowerCase().includes(clean) ||
        o.customerPhone.replace(/\D/g, '').includes(clean.replace(/\D/g, ''))
    );
    setMatchedOrders(filtered);
    setSearched(true);
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return (
          <span className="flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded text-xs font-semibold">
            <Clock className="w-3.5 h-3.5" />
            পেন্ডিং (অপেক্ষমান)
          </span>
        );
      case 'confirmed':
        return (
          <span className="flex items-center gap-1 text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            অর্ডার নিশ্চিত
          </span>
        );
      case 'processing':
        return (
          <span className="flex items-center gap-1 text-purple-700 bg-purple-50 border border-purple-200 px-2.5 py-1 rounded text-xs font-semibold">
            <PackageCheck className="w-3.5 h-3.5" />
            প্যাকিং সম্পন্ন হচ্ছে
          </span>
        );
      case 'shipped':
        return (
          <span className="flex items-center gap-1 text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded text-xs font-semibold">
            <Truck className="w-3.5 h-3.5" />
            ডেলিভারিতে রয়েছে (Shipped)
          </span>
        );
      case 'delivered':
        return (
          <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            ডেলিভারি সম্পন্ন (Delivered)
          </span>
        );
      case 'cancelled':
        return (
          <span className="flex items-center gap-1 text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded text-xs font-semibold">
            <AlertCircle className="w-3.5 h-3.5" />
            অর্ডার বাতিল
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-stone-200 p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div>
            <h2 className="font-sans font-bold text-lg text-stone-900">
              অর্ডার ট্র্যাকিং (Track Order)
            </h2>
            <p className="text-xs text-stone-500">
              আপনার অর্ডার নম্বর (যেমন: AZ-1082) অথবা মোবাইল নম্বর দিয়ে খুঁজুন
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="অর্ডার আইডি (AZ-...) অথবা মোবাইল নম্বর"
            className="flex-1 text-xs p-3 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none bg-stone-50 font-mono"
          />
          <button
            type="submit"
            className="px-5 py-3 text-xs font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>খুঁজুন</span>
          </button>
        </form>

        {searched && (
          <div className="space-y-4 pt-2">
            {matchedOrders.length === 0 ? (
              <div className="text-center py-6 text-stone-500 text-xs bg-stone-50 rounded-xl border border-stone-200">
                কোনো অর্ডার পাওয়া যায়নি। সঠিক আইডি অথবা মোবাইল নম্বর দিয়েছেন কিনা পরীক্ষা করুন।
              </div>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {matchedOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl border border-stone-200 bg-stone-50/70 space-y-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono font-bold text-sm text-stone-900 block">{order.id}</span>
                        <span className="text-[11px] text-stone-500">
                          {new Date(order.createdAt).toLocaleDateString('bn-BD', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                      <div>{getStatusBadge(order.status)}</div>
                    </div>

                    <div className="pt-2 border-t border-stone-200/80 space-y-1 text-stone-600">
                      <div className="flex justify-between">
                        <span>গ্রাহকের নাম:</span>
                        <span className="font-semibold text-stone-900">{order.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ডেলিভারি ঠিকানা:</span>
                        <span className="text-stone-900">{order.customerAddress}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>সর্বমোট মূল্য:</span>
                        <span className="font-mono font-bold text-stone-900">
                          {settings.currency_symbol}{order.total.toLocaleString('en-US')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
