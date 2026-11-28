import React from 'react';
import { Order, StoreSettings } from '../types';
import { CheckCircle, Package, Phone, MapPin, CreditCard, ArrowRight } from 'lucide-react';

interface OrderConfirmationModalProps {
  order: Order | null;
  settings: StoreSettings;
  onClose: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  settings,
  onClose,
}) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 text-center p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle className="w-9 h-9" />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            অর্ডার সফল হয়েছে!
          </span>
          <h2 className="font-display text-2xl font-bold text-stone-900">
            ধন্যবাদ, {order.customerName}!
          </h2>
          <p className="text-xs text-stone-600 font-sans">
            আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।
          </p>
        </div>

        {/* Invoice Summary Card */}
        <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/90 text-left text-xs space-y-3">
          <div className="flex justify-between items-center pb-2.5 border-b border-stone-200">
            <span className="text-stone-500 font-medium">অর্ডার নম্বর (ID):</span>
            <span className="font-mono font-bold text-stone-900 text-sm">{order.id}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-stone-500 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-stone-400" />
              <span>মোবাইল নম্বর:</span>
            </span>
            <span className="font-mono text-stone-900">{order.customerPhone}</span>
          </div>

          <div className="flex justify-between items-start gap-4">
            <span className="text-stone-500 flex items-center gap-1.5 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-stone-400" />
              <span>ডেলিভারি ঠিকানা:</span>
            </span>
            <span className="text-stone-900 text-right">{order.customerAddress}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-stone-500 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-stone-400" />
              <span>পেমেন্ট মাধ্যম:</span>
            </span>
            <span className="font-semibold text-stone-900 uppercase">
              {order.paymentMethod === 'cod' && 'ক্যাশ অন ডেলিভারি'}
              {order.paymentMethod === 'bkash' && `বিকাশ (${order.trxId || ''})`}
              {order.paymentMethod === 'nagad' && `নগদ (${order.trxId || ''})`}
              {order.paymentMethod === 'rocket' && 'রকেট'}
            </span>
          </div>

          <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline font-bold text-sm text-stone-900">
            <span>সর্বমোট পরিশোধযোগ্য:</span>
            <span className="font-mono tabular-nums text-base">
              {settings.currency_symbol}{order.total.toLocaleString('en-US')}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-lg font-semibold text-sm bg-stone-900 hover:bg-stone-800 text-white flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <span>শপিং চালিয়ে যান</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
