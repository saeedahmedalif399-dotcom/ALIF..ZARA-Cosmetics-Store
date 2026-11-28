import React, { useState } from 'react';
import { Order, StoreSettings } from '../../types';
import { Search, Eye, Filter, CheckCircle2, Clock, Truck, AlertCircle, Package } from 'lucide-react';

interface AdminOrdersProps {
  orders: Order[];
  settings: StoreSettings;
  onUpdateOrders: (orders: Order[]) => void;
}

export const AdminOrders: React.FC<AdminOrdersProps> = ({
  orders,
  settings,
  onUpdateOrders,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    onUpdateOrders(updated);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search);
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-5">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border border-stone-200/90 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="অর্ডার আইডি বা ফোন দিয়ে খুঁজুন..."
            className="w-full text-xs pl-9 pr-3 py-2.5 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-stone-400 shrink-0" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs p-2.5 rounded-lg border border-stone-200 bg-stone-50 text-stone-700 focus:outline-none w-full sm:w-auto"
          >
            <option value="all">সব অর্ডার ({orders.length})</option>
            <option value="pending">পেন্ডিং ({orders.filter((o) => o.status === 'pending').length})</option>
            <option value="confirmed">নিশ্চিত ({orders.filter((o) => o.status === 'confirmed').length})</option>
            <option value="processing">প্রসেসিং ({orders.filter((o) => o.status === 'processing').length})</option>
            <option value="shipped">শিপড ({orders.filter((o) => o.status === 'shipped').length})</option>
            <option value="delivered">ডেলিভার্ড ({orders.filter((o) => o.status === 'delivered').length})</option>
            <option value="cancelled">বাতিল ({orders.filter((o) => o.status === 'cancelled').length})</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-stone-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">অর্ডার আইডি ও তারিখ</th>
                <th className="py-3 px-4">গ্রাহকের নাম ও ফোন</th>
                <th className="py-3 px-4">ডেলিভারি এরিয়া</th>
                <th className="py-3 px-4">পেমেন্ট মেথড</th>
                <th className="py-3 px-4">মোট বিল</th>
                <th className="py-3 px-4">স্ট্যাটাস পরিবর্তন</th>
                <th className="py-3 px-4 text-right">বিস্তারিত</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-stone-50/50">
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-stone-900 block">{order.id}</span>
                    <span className="text-[11px] text-stone-400">
                      {new Date(order.createdAt).toLocaleDateString('bn-BD')}
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-semibold text-stone-900 block">{order.customerName}</span>
                    <span className="font-mono text-stone-500 text-[11px]">{order.customerPhone}</span>
                  </td>

                  <td className="py-3 px-4 text-stone-600">
                    {order.deliveryArea === 'dhaka' ? 'ঢাকার ভেতরে' : 'ঢাকার বাইরে'}
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-semibold text-stone-800 uppercase block">
                      {order.paymentMethod}
                    </span>
                    {order.trxId && (
                      <span className="font-mono text-[10px] text-pink-700 bg-pink-50 px-1.5 py-0.5 rounded border border-pink-200 block w-fit mt-0.5">
                        Trx: {order.trxId}
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4 font-mono tabular-nums font-bold text-stone-900">
                    {settings.currency_symbol}{order.total.toLocaleString('en-US')}
                  </td>

                  <td className="py-3 px-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                      className={`text-[11px] font-semibold py-1 px-2 rounded border focus:outline-none cursor-pointer ${
                        order.status === 'delivered'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : order.status === 'pending'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : order.status === 'shipped'
                          ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                          : order.status === 'cancelled'
                          ? 'bg-rose-50 text-rose-800 border-rose-200'
                          : 'bg-stone-100 text-stone-800 border-stone-200'
                      }`}
                    >
                      <option value="pending">পেন্ডিং (Pending)</option>
                      <option value="confirmed">নিশ্চিত (Confirmed)</option>
                      <option value="processing">প্রসেসিং (Processing)</option>
                      <option value="shipped">শিপড (Shipped)</option>
                      <option value="delivered">ডেলিভার্ড (Delivered)</option>
                      <option value="cancelled">বাতিল (Cancelled)</option>
                    </select>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>ভিউ</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div>
                <span className="text-[11px] text-stone-500 uppercase tracking-wider block">অর্ডার ইনভয়েস</span>
                <h3 className="font-bold text-stone-900 text-base font-mono">{selectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 text-stone-400 hover:text-stone-900"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 bg-stone-50 p-3 rounded-lg border border-stone-200/80">
                <div>
                  <span className="text-stone-500 block">গ্রাহকের নাম:</span>
                  <span className="font-semibold text-stone-900">{selectedOrder.customerName}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">মোবাইল:</span>
                  <span className="font-mono text-stone-900">{selectedOrder.customerPhone}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-stone-500 block">সম্পূর্ণ ঠিকানা:</span>
                  <span className="text-stone-900">{selectedOrder.customerAddress}</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-stone-800 mb-2">অর্ডার করা পণ্যসমূহ:</h4>
                <div className="space-y-2 border border-stone-200 rounded-lg p-3">
                  {selectedOrder.items.map((it) => (
                    <div key={it.product.id} className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2 max-w-[70%]">
                        <img src={it.product.image} alt="" className="w-8 h-8 rounded object-cover" />
                        <span className="truncate text-stone-900">{it.product.name}</span>
                        <span className="font-mono text-stone-400">×{it.quantity}</span>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-stone-900">
                        {settings.currency_symbol}{(it.product.price * it.quantity).toLocaleString('en-US')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-stone-200 text-stone-600">
                <div className="flex justify-between">
                  <span>সাবটোটাল:</span>
                  <span className="font-mono text-stone-900">
                    {settings.currency_symbol}{selectedOrder.subtotal.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>ডেলিভারি চার্জ:</span>
                  <span className="font-mono text-stone-900">
                    {settings.currency_symbol}{selectedOrder.shippingFee}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-sm text-stone-900 pt-1 border-t border-stone-200">
                  <span>মোট প্রদেয়:</span>
                  <span className="font-mono tabular-nums text-base">
                    {settings.currency_symbol}{selectedOrder.total.toLocaleString('en-US')}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-200 flex justify-end">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 text-xs font-semibold bg-stone-900 text-white rounded-lg hover:bg-stone-800"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
