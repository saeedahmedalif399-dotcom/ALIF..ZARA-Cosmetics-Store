import React, { useState } from 'react';
import { CartItem, Order, StoreSettings } from '../types';
import { X, CheckCircle2, ShieldCheck, Copy, Check } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  settings: StoreSettings;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  settings,
  onOrderSuccess,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [deliveryArea, setDeliveryArea] = useState<'dhaka' | 'outside'>('dhaka');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad' | 'rocket'>('cod');
  const [trxId, setTrxId] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const isFreeShipping = subtotal >= settings.free_shipping_threshold;
  const shippingFee = isFreeShipping
    ? 0
    : deliveryArea === 'dhaka'
    ? Number(settings.delivery_fee_dhaka)
    : Number(settings.delivery_fee_outside);
  const grandTotal = subtotal + shippingFee;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!customerName.trim()) {
      newErrors.name = 'আপনার পুরো নাম লিখুন';
    }
    if (!customerPhone.trim()) {
      newErrors.phone = 'মোবাইল নম্বর লিখুন';
    } else if (!/^01[3-9]\d{8}$/.test(customerPhone.trim().replace(/-/g, ''))) {
      newErrors.phone = 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712345678)';
    }
    if (!customerAddress.trim()) {
      newErrors.address = 'সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন';
    }
    if ((paymentMethod === 'bkash' || paymentMethod === 'nagad' || paymentMethod === 'rocket') && !trxId.trim()) {
      newErrors.trxId = 'পেমেন্ট ট্রানজেকশন আইডি (TrxID) লিখুন';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `AZ-${randomSuffix}`;

    const newOrder: Order = {
      id: orderId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      deliveryArea,
      items: [...items],
      subtotal,
      shippingFee,
      total: grandTotal,
      paymentMethod,
      trxId: trxId.trim() || undefined,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      setIsSubmitting(false);
      onOrderSuccess(newOrder);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div>
            <h2 className="font-sans font-bold text-lg text-stone-900">
              অর্ডার ও ডেলিভারি তথ্য
            </h2>
            <p className="text-xs text-stone-500">
              সঠিক ঠিকানা দিন যাতে দ্রুত পণ্য আপনার কাছে পৌঁছে দেওয়া সম্ভব হয়
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Customer Inputs */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                ১. গ্রাহকের ঠিকানা ও যোগাযোগ
              </h3>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  আপনার নাম <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="যেমন: ফারহানা আহমেদ"
                  className={`w-full text-xs p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none transition-all ${
                    errors.name ? 'border-rose-400 focus:border-rose-600' : 'border-stone-300 focus:border-stone-900'
                  }`}
                />
                {errors.name && <p className="text-[11px] text-rose-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  মোবাইল নম্বর <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="যেমন: 01712345678"
                  className={`w-full text-xs p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none transition-all font-mono ${
                    errors.phone ? 'border-rose-400 focus:border-rose-600' : 'border-stone-300 focus:border-stone-900'
                  }`}
                />
                {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  ডেলিভারির সম্পূর্ণ ঠিকানা <span className="text-rose-600">*</span>
                </label>
                <textarea
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="বাসা নম্বর, রোড নম্বর, এলাকা, থানা ও জেলা"
                  className={`w-full text-xs p-2.5 rounded-lg border bg-stone-50 focus:bg-white focus:outline-none transition-all ${
                    errors.address ? 'border-rose-400 focus:border-rose-600' : 'border-stone-300 focus:border-stone-900'
                  }`}
                />
                {errors.address && <p className="text-[11px] text-rose-600 mt-1">{errors.address}</p>}
              </div>

              {/* Delivery Area Selection */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  ডেলিভারি এরিয়া নির্বাচন করুন
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                      deliveryArea === 'dhaka'
                        ? 'border-stone-900 bg-stone-900/5 font-semibold text-stone-900'
                        : 'border-stone-200 text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="deliveryArea"
                        checked={deliveryArea === 'dhaka'}
                        onChange={() => setDeliveryArea('dhaka')}
                        className="text-stone-900"
                      />
                      <span className="text-xs">ঢাকার ভেতরে</span>
                    </div>
                    <span className="font-mono text-xs">
                      {isFreeShipping ? 'ফ্রি' : `${settings.currency_symbol}${settings.delivery_fee_dhaka}`}
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                      deliveryArea === 'outside'
                        ? 'border-stone-900 bg-stone-900/5 font-semibold text-stone-900'
                        : 'border-stone-200 text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="deliveryArea"
                        checked={deliveryArea === 'outside'}
                        onChange={() => setDeliveryArea('outside')}
                        className="text-stone-900"
                      />
                      <span className="text-xs">ঢাকার বাইরে</span>
                    </div>
                    <span className="font-mono text-xs">
                      {isFreeShipping ? 'ফ্রি' : `${settings.currency_symbol}${settings.delivery_fee_outside}`}
                    </span>
                  </label>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  ২. পেমেন্ট পদ্ধতি
                </h3>
                <div className="space-y-2">
                  {settings.cash_on_delivery_enabled && (
                    <label
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                        paymentMethod === 'cod'
                          ? 'border-stone-900 bg-stone-900/5 font-medium'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                      />
                      <div>
                        <span className="text-xs font-semibold text-stone-900 block">
                          ক্যাশ অন ডেলিভারি (Cash on Delivery)
                        </span>
                        <span className="text-[11px] text-stone-500">
                          পণ্য হাতে পেয়ে মূল্য পরিশোধ করবেন
                        </span>
                      </div>
                    </label>
                  )}

                  {settings.bkash_number && (
                    <div
                      className={`p-3 rounded-lg border transition-all ${
                        paymentMethod === 'bkash' ? 'border-pink-600 bg-pink-50/40' : 'border-stone-200'
                      }`}
                    >
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'bkash'}
                          onChange={() => setPaymentMethod('bkash')}
                        />
                        <div>
                          <span className="text-xs font-bold text-pink-700 block">
                            বিকাশ (bKash)
                          </span>
                          <span className="text-[11px] text-stone-600">
                            বিকাশ নম্বরে টাকা পাঠিয়ে TrxID প্রদান করুন
                          </span>
                        </div>
                      </label>

                      {paymentMethod === 'bkash' && (
                        <div className="mt-2.5 pt-2 border-t border-pink-200/80 text-xs space-y-2">
                          <div className="flex items-center justify-between bg-white p-2 rounded border border-pink-200">
                            <span className="text-stone-700">বিকাশ নম্বর:</span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-pink-700">{settings.bkash_number}</span>
                              <button
                                type="button"
                                onClick={() => handleCopy(settings.bkash_number.replace(/\D/g, ''))}
                                className="p-1 text-stone-500 hover:text-stone-900"
                              >
                                {copiedText === settings.bkash_number.replace(/\D/g, '') ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                              বিকাশ ট্রানজেকশন আইডি (TrxID) <span className="text-rose-600">*</span>
                            </label>
                            <input
                              type="text"
                              value={trxId}
                              onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                              placeholder="যেমন: BK9A72L19P"
                              className="w-full text-xs p-2 rounded border border-stone-300 focus:border-pink-600 focus:outline-none uppercase font-mono"
                            />
                            {errors.trxId && <p className="text-[11px] text-rose-600 mt-1">{errors.trxId}</p>}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {settings.nagad_number && (
                    <div
                      className={`p-3 rounded-lg border transition-all ${
                        paymentMethod === 'nagad' ? 'border-amber-600 bg-amber-50/40' : 'border-stone-200'
                      }`}
                    >
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'nagad'}
                          onChange={() => setPaymentMethod('nagad')}
                        />
                        <div>
                          <span className="text-xs font-bold text-amber-700 block">
                            নগদ (Nagad)
                          </span>
                          <span className="text-[11px] text-stone-600">
                            নগদ নম্বরে টাকা পাঠিয়ে TrxID প্রদান করুন
                          </span>
                        </div>
                      </label>

                      {paymentMethod === 'nagad' && (
                        <div className="mt-2.5 pt-2 border-t border-amber-200/80 text-xs space-y-2">
                          <div className="flex items-center justify-between bg-white p-2 rounded border border-amber-200">
                            <span className="text-stone-700">নগদ নম্বর:</span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-amber-700">{settings.nagad_number}</span>
                              <button
                                type="button"
                                onClick={() => handleCopy(settings.nagad_number.replace(/\D/g, ''))}
                                className="p-1 text-stone-500 hover:text-stone-900"
                              >
                                {copiedText === settings.nagad_number.replace(/\D/g, '') ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                              নগদ ট্রানজেকশন আইডি (TrxID) <span className="text-rose-600">*</span>
                            </label>
                            <input
                              type="text"
                              value={trxId}
                              onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                              placeholder="যেমন: NG88219P4K"
                              className="w-full text-xs p-2 rounded border border-stone-300 focus:border-amber-600 focus:outline-none uppercase font-mono"
                            />
                            {errors.trxId && <p className="text-[11px] text-rose-600 mt-1">{errors.trxId}</p>}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary Column */}
            <div className="md:col-span-5 bg-stone-50 p-4 rounded-xl border border-stone-200/80 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-3">
                  অর্ডার সামারি ({items.reduce((s, i) => s + i.quantity, 0)} পণ্য)
                </h3>

                <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 max-w-[70%]">
                        <img
                          src={item.product.image}
                          alt=""
                          className="w-8 h-8 rounded object-cover bg-stone-200 shrink-0"
                        />
                        <span className="truncate text-stone-800">{item.product.name}</span>
                        <span className="text-stone-400 font-mono">×{item.quantity}</span>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-stone-900">
                        {settings.currency_symbol}{(item.product.price * item.quantity).toLocaleString('en-US')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 mt-4 border-t border-stone-200 space-y-2 text-xs">
                  <div className="flex justify-between text-stone-600">
                    <span>সাবটোটাল:</span>
                    <span className="font-mono tabular-nums text-stone-900 font-semibold">
                      {settings.currency_symbol}{subtotal.toLocaleString('en-US')}
                    </span>
                  </div>

                  <div className="flex justify-between text-stone-600">
                    <span>ডেলিভারি চার্জ:</span>
                    <span className="font-mono tabular-nums text-stone-900">
                      {shippingFee === 0 ? (
                        <span className="text-emerald-700 font-semibold">ফ্রি (০)</span>
                      ) : (
                        `${settings.currency_symbol}${shippingFee}`
                      )}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline text-sm font-bold text-stone-900">
                    <span>সর্বমোট প্রদেয়:</span>
                    <span className="font-mono tabular-nums text-lg font-extrabold text-stone-900">
                      {settings.currency_symbol}{grandTotal.toLocaleString('en-US')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-5 space-y-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-lg font-semibold text-sm bg-stone-900 hover:bg-stone-800 text-white transition-all cursor-pointer shadow-sm disabled:bg-stone-400"
                >
                  {isSubmitting ? 'অর্ডার প্রসেস হচ্ছে...' : 'অর্ডার নিশ্চিত করুন (Confirm Order)'}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-stone-600" />
                  <span>আপনার ব্যক্তিগত তথ্য সম্পূর্ণ নিরাপদ ও সুরক্ষিত</span>
                </div>
              </div>

            </div>

          </div>
        </form>
      </div>
    </div>
  );
};
