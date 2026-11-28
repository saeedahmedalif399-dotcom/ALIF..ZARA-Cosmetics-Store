import React from 'react';
import { CartItem, StoreSettings } from '../types';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  settings: StoreSettings;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  settings,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const isFreeShipping = subtotal >= settings.free_shipping_threshold;
  const remainingForFreeShipping = Math.max(0, settings.free_shipping_threshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / settings.free_shipping_threshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/50 backdrop-blur-xs flex justify-end">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-stone-900" />
            <h2 className="font-sans font-bold text-lg text-stone-900">
              আপনার শপিং ব্যাগ ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-stone-50 px-4 sm:px-5 py-3 border-b border-stone-200">
          <div className="flex items-center justify-between text-xs text-stone-700 mb-1.5">
            <span className="flex items-center gap-1 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              {isFreeShipping ? (
                <span className="text-emerald-700 font-semibold">অভিনন্দন! ফ্রি ডেলিভারি প্রযোজ্য!</span>
              ) : (
                <span>
                  আর <strong className="font-mono text-stone-900">{settings.currency_symbol}{remainingForFreeShipping}</strong> টাকার পণ্যে ফ্রি শিপিং
                </span>
              )}
            </span>
            <span className="font-mono text-[11px] text-stone-500">
              লক্ষ্য: {settings.currency_symbol}{settings.free_shipping_threshold}
            </span>
          </div>
          <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${
                isFreeShipping ? 'bg-emerald-600' : 'bg-stone-900'
              }`}
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-stone-800 text-base">ব্যাগ বর্তমানে খালি</h3>
              <p className="text-xs text-stone-500 max-w-xs">
                আমাদের প্রিমিয়াম স্কিনকেয়ার ও মেকআপ কালেকশন ঘুরে দেখুন এবং পছন্দের পণ্য যোগ করুন।
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-lg transition-colors"
              >
                পণ্যসমূহ দেখুন
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-3 pb-4 border-b border-stone-100 last:border-0"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-18 h-18 sm:w-20 sm:h-20 object-cover rounded-lg bg-stone-100 shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-medium text-xs sm:text-sm text-stone-900 line-clamp-1">
                      {item.product.name}
                    </h4>
                    <p className="font-mono tabular-nums text-xs text-stone-500 mt-0.5">
                      {settings.currency_symbol}{item.product.price} × {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    {/* Stepper */}
                    <div className="flex items-center border border-stone-200 rounded-md bg-stone-50">
                      <button
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono tabular-nums text-xs font-semibold px-2 text-stone-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono tabular-nums text-xs font-bold text-stone-900">
                        {settings.currency_symbol}{(item.product.price * item.quantity).toLocaleString('en-US')}
                      </span>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                        title="মুছে ফেলুন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-stone-200 bg-stone-50 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>পণ্যসমূহের মূল্য (Subtotal):</span>
                <span className="font-mono tabular-nums text-stone-900 font-semibold">
                  {settings.currency_symbol}{subtotal.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>ডেলিভারি চার্জ:</span>
                <span className="font-mono tabular-nums text-stone-900">
                  {isFreeShipping ? (
                    <span className="text-emerald-700 font-semibold">ফ্রি (Free)</span>
                  ) : (
                    <span>চেকআউট পেজে নির্ধারিত হবে</span>
                  )}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline">
              <span className="text-sm font-bold text-stone-900">মোট আনুমানিক বিল:</span>
              <span className="font-mono tabular-nums text-lg font-bold text-stone-900">
                {settings.currency_symbol}{subtotal.toLocaleString('en-US')}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full py-3 px-4 rounded-lg font-semibold text-sm bg-stone-900 hover:bg-stone-800 text-white flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <span>অর্ডার সম্পন্ন করতে এগিয়ে যান</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
