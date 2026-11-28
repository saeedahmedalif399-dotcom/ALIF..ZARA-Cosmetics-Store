import React, { useState } from 'react';
import { StoreSettings, SupabaseTestResult } from '../../types';
import {
  saveSettingsToSupabase,
  testSupabaseConnection,
  getSettingsMigrationSQL,
  isValidSupabaseUrl,
} from '../../lib/supabase';
import {
  Save,
  Database,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Eye,
  EyeOff,
  RefreshCw,
  Sparkles,
  Truck,
  CreditCard,
  Building,
  HelpCircle,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

interface AdminSettingsProps {
  settings: StoreSettings;
  onSaveSettings: (newSettings: StoreSettings) => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({
  settings,
  onSaveSettings,
}) => {
  const [formData, setFormData] = useState<StoreSettings>({ ...settings });
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [showAnonKey, setShowAnonKey] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [showSqlModal, setShowSqlModal] = useState(false);

  // Status banners
  const [saveStatus, setSaveStatus] = useState<{
    type: 'success' | 'warning' | 'error' | null;
    message: string;
    detail?: string;
  }>({ type: null, message: '' });

  const [testResult, setTestResult] = useState<SupabaseTestResult | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData((prev) => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Connection Test Handler
  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);

    const result = await testSupabaseConnection(
      formData.supabase_url,
      formData.supabase_anon_key,
      formData.supabase_table || 'store_settings'
    );

    setTestResult(result);
    setIsTesting(false);
  };

  // Main Save Handler (Solves the "সেটিংস সেভ করা যায়নি" bug)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus({ type: null, message: '' });

    try {
      // 1. ALWAYS persist locally first so user's work is NEVER lost
      onSaveSettings(formData);

      // 2. If Supabase credentials are provided, attempt sync with database
      const hasSupabase =
        Boolean(formData.supabase_url?.trim()) &&
        Boolean(formData.supabase_anon_key?.trim());

      if (hasSupabase) {
        const syncResult = await saveSettingsToSupabase(formData);

        if (syncResult.success) {
          setSaveStatus({
            type: 'success',
            message: 'সেটিংস সফলভাবে সংরক্ষিত হয়েছে!',
            detail: 'Supabase ডাটাবেস এবং লোকাল স্টোরেজে সেটিংস সফলভাবে আপডেট হয়েছে।',
          });
        } else {
          // Graceful handling with actionable advice instead of generic error
          setSaveStatus({
            type: 'warning',
            message: 'সেটিংস লোকাল স্টোরেজে সেভ হয়েছে (সুপাবেজ সিঙ্কে সমস্যা)',
            detail: `${syncResult.message}${syncResult.errorDetail ? ` (${syncResult.errorDetail})` : ''}`,
          });
        }
      } else {
        // Local-only save mode
        setSaveStatus({
          type: 'success',
          message: 'সেটিংস ব্রাউজারে সফলভাবে সংরক্ষিত হয়েছে!',
          detail: 'সুপাবেজ কানেকশন না থাকায় ডাটা লোকাল ব্রাউজারে সংরক্ষিত রাখা হয়েছে। ক্লাউড সিঙ্কের জন্য নিচে Supabase URL ও Key যোগ করুন।',
        });
      }
    } catch (err: unknown) {
      // Fallback safeguard so the button NEVER fails with unhandled crash
      console.error('Save settings fallback:', err);
      onSaveSettings(formData);
      setSaveStatus({
        type: 'warning',
        message: 'সেটিংস লোকাল স্টোরেজে সংরক্ষিত হয়েছে।',
        detail: 'ডাটাবেস কানেকশন পরীক্ষা করে আবার চেষ্টা করতে পারেন।',
      });
    } finally {
      setIsSaving(false);
      // Auto-dismiss or scroll into view
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopySql = () => {
    const sql = getSettingsMigrationSQL(formData.supabase_table || 'store_settings');
    navigator.clipboard.writeText(sql);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Alert Banner upon Save or Error */}
      {saveStatus.type && (
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 transition-all ${
            saveStatus.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : saveStatus.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {saveStatus.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          )}
          <div className="flex-1 text-xs">
            <h4 className="font-bold text-sm">{saveStatus.message}</h4>
            {saveStatus.detail && <p className="mt-1 opacity-90 leading-relaxed">{saveStatus.detail}</p>}
          </div>
          <button
            onClick={() => setSaveStatus({ type: null, message: '' })}
            className="text-stone-400 hover:text-stone-700 font-bold p-1"
          >
            ✕
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Store Profile Information */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <Building className="w-4 h-4 text-stone-700" />
            <h3 className="font-semibold text-stone-900 text-sm">দোকানের প্রাথমিক তথ্য (Store Profile)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                দোকানের নাম (Store Name) *
              </label>
              <input
                type="text"
                name="store_name"
                required
                value={formData.store_name}
                onChange={handleChange}
                placeholder="ALIF..ZARA"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                স্লোগান / ট্যাগলাইন
              </label>
              <input
                type="text"
                name="store_tagline"
                value={formData.store_tagline}
                onChange={handleChange}
                placeholder="Beauty, Cosmetics, Fashion & Lifestyle Essentials"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                অফিসিয়াল ফোন নম্বর *
              </label>
              <input
                type="text"
                name="store_phone"
                required
                value={formData.store_phone}
                onChange={handleChange}
                placeholder="+880 1712-345678"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                সাপোর্ট ইমেইল *
              </label>
              <input
                type="email"
                name="store_email"
                required
                value={formData.store_email}
                onChange={handleChange}
                placeholder="support@alifzara.com"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-stone-700 mb-1">
                শোরুম / অফিসের পূর্ণ ঠিকানা
              </label>
              <input
                type="text"
                name="store_address"
                value={formData.store_address}
                onChange={handleChange}
                placeholder="হাউজ ৪২, রোড ৭, ধানমন্ডি, ঢাকা ১২০৫"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Delivery & Shipping Charges */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <Truck className="w-4 h-4 text-stone-700" />
            <h3 className="font-semibold text-stone-900 text-sm">ডেলিভারি চার্জ ও শিপিং নিয়মাবলী</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                ঢাকার ভেতরে চার্জ ({formData.currency_symbol}) *
              </label>
              <input
                type="number"
                name="delivery_fee_dhaka"
                required
                value={formData.delivery_fee_dhaka}
                onChange={handleChange}
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
              />
              <span className="text-[11px] text-stone-500 mt-1 block">ডিফল্ট: ৬০ টাকা</span>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                ঢাকার বাইরে চার্জ ({formData.currency_symbol}) *
              </label>
              <input
                type="number"
                name="delivery_fee_outside"
                required
                value={formData.delivery_fee_outside}
                onChange={handleChange}
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
              />
              <span className="text-[11px] text-stone-500 mt-1 block">ডিফল্ট: ১২০ টাকা</span>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                ফ্রি ডেলিভারি সীমা ({formData.currency_symbol})
              </label>
              <input
                type="number"
                name="free_shipping_threshold"
                value={formData.free_shipping_threshold}
                onChange={handleChange}
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
              />
              <span className="text-[11px] text-stone-500 mt-1 block">এত টাকার উপরে অর্ডার করলে ডেলিভারি ফ্রি</span>
            </div>
          </div>
        </div>

        {/* Section 3: Payment Gateways */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <CreditCard className="w-4 h-4 text-stone-700" />
            <h3 className="font-semibold text-stone-900 text-sm">পেমেন্ট গেটওয়ে সেটিংস</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                বিকাশ (bKash) নম্বর
              </label>
              <input
                type="text"
                name="bkash_number"
                value={formData.bkash_number}
                onChange={handleChange}
                placeholder="01712345678 (Personal / Send Money)"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-pink-600 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                নগদ (Nagad) নম্বর
              </label>
              <input
                type="text"
                name="nagad_number"
                value={formData.nagad_number}
                onChange={handleChange}
                placeholder="01812345678 (Merchant / Payment)"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-amber-600 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                রকেট (Rocket) নম্বর (যদি থাকে)
              </label>
              <input
                type="text"
                name="rocket_number"
                value={formData.rocket_number}
                onChange={handleChange}
                placeholder="01912345678"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-purple-600 focus:outline-none font-mono"
              />
            </div>

            <div className="flex items-center gap-3 pt-4 sm:pt-6">
              <input
                type="checkbox"
                id="cash_on_delivery_enabled"
                name="cash_on_delivery_enabled"
                checked={formData.cash_on_delivery_enabled}
                onChange={handleChange}
                className="w-4 h-4 text-stone-900 rounded"
              />
              <label htmlFor="cash_on_delivery_enabled" className="text-xs font-semibold text-stone-900 cursor-pointer">
                ক্যাশ অন ডেলিভারি (Cash on Delivery) সক্রিয় রাখুন
              </label>
            </div>
          </div>
        </div>

        {/* Section 4: Announcement & Social Links */}
        <div className="bg-white p-5 rounded-xl border border-stone-200/90 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <Sparkles className="w-4 h-4 text-stone-700" />
            <h3 className="font-semibold text-stone-900 text-sm">টপ অ্যানাউন্সমেন্ট ও সোশ্যাল লিঙ্ক</h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="announcement_enabled"
                name="announcement_enabled"
                checked={formData.announcement_enabled}
                onChange={handleChange}
                className="w-4 h-4 text-stone-900 rounded"
              />
              <label htmlFor="announcement_enabled" className="text-xs font-semibold text-stone-900 cursor-pointer">
                ওয়েবসাইটের শীর্ষে অ্যানাউন্সমেন্ট বার চালু রাখুন
              </label>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">
                অ্যানাউন্সমেন্ট টেক্সট
              </label>
              <input
                type="text"
                name="announcement_text"
                value={formData.announcement_text}
                onChange={handleChange}
                placeholder="✨ বিশেষ অফার: ১৫০০ টাকার অর্ডারে সারা বাংলাদেশে ফ্রি ডেলিভারি!"
                className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  ফেসবুক পেজ লিংক (Facebook URL)
                </label>
                <input
                  type="url"
                  name="facebook_url"
                  value={formData.facebook_url}
                  onChange={handleChange}
                  placeholder="https://facebook.com/alifzara"
                  className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  ইনস্টাগ্রাম লিংক (Instagram URL)
                </label>
                <input
                  type="url"
                  name="instagram_url"
                  value={formData.instagram_url}
                  onChange={handleChange}
                  placeholder="https://instagram.com/alifzara"
                  className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Supabase Cloud Database Connection (THE KEY FIX) */}
        <div className="bg-stone-900 text-stone-100 p-5 sm:p-6 rounded-xl border border-stone-800 shadow-md space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-stone-800">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-400" />
              <div>
                <h3 className="font-bold text-white text-sm sm:text-base">
                  সুপাবেজ ডাটাবেস সংযোগ (Supabase Integration)
                </h3>
                <p className="text-[11px] text-stone-400">
                  ক্লাউডে সেটিংস ও ডাটা স্থায়ীভাবে সংরক্ষণ করতে আপনার Supabase সংযোগ দিন
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSqlModal(!showSqlModal)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-700/60 rounded-lg transition-colors cursor-pointer w-fit"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>SQL স্ক্রিপ্ট দেখুন</span>
            </button>
          </div>

          <div className="space-y-4 text-xs">
            {/* Project URL Quick Info */}
            {formData.supabase_url.includes('ygfsvocceboddllfuxod') && (
              <div className="bg-emerald-950/40 border border-emerald-700/60 p-3.5 rounded-lg flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-stone-200 space-y-1 flex-1">
                  <p className="font-semibold text-emerald-300">
                    Supabase প্রজেক্ট URL প্রস্তুত আছে ({formData.supabase_url})
                  </p>
                  <p className="text-[11px] text-stone-300 leading-relaxed">
                    ডাটাবেসের সাথে সংযুক্ত হতে আপনার প্রজেক্টের <strong className="text-white">anon public key</strong> টি নিচের ইনপুট বক্সে পেস্ট করে &quot;ডাটাবেস কানেকশন টেস্ট করুন&quot; বাটনে চাপুন।
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <a
                      href="https://supabase.com/dashboard/project/ygfsvocceboddllfuxod/settings/api"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-emerald-400 hover:text-emerald-300 underline font-medium flex items-center gap-1"
                    >
                      <span>Supabase API Settings থেকে anon key নিন</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <span className="text-stone-600">·</span>
                    <a
                      href="https://supabase.com/dashboard/project/ygfsvocceboddllfuxod/sql/new"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-stone-300 hover:text-white underline font-medium flex items-center gap-1"
                    >
                      <span>SQL Editor এ যান</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Supabase URL */}
            <div>
              <label className="block font-semibold text-stone-200 mb-1">
                Supabase Project URL
              </label>
              <input
                type="text"
                name="supabase_url"
                value={formData.supabase_url}
                onChange={handleChange}
                placeholder="https://abcdefghijklm.supabase.co"
                className="w-full p-2.5 rounded-lg border border-stone-700 bg-stone-950 text-white focus:border-emerald-500 focus:outline-none font-mono text-xs"
              />
              <span className="text-[10px] text-stone-400 mt-1 block">
                আপনার Supabase ড্যাশবোর্ড {'>'} Project Settings {'>'} API {'>'} Project URL থেকে পান
              </span>
            </div>

            {/* Supabase Anon Key */}
            <div>
              <label className="block font-semibold text-stone-200 mb-1">
                Supabase Anon (Public) API Key
              </label>
              <div className="relative">
                <input
                  type={showAnonKey ? 'text' : 'password'}
                  name="supabase_anon_key"
                  value={formData.supabase_anon_key}
                  onChange={handleChange}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  className="w-full p-2.5 pr-10 rounded-lg border border-stone-700 bg-stone-950 text-white focus:border-emerald-500 focus:outline-none font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowAnonKey(!showAnonKey)}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-white"
                >
                  {showAnonKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <span className="text-[10px] text-stone-400 mt-1 block">
                Supabase ড্যাশবোর্ড {'>'} Project Settings {'>'} API {'>'} Project API Keys {'>'} `anon public` key
              </span>
            </div>

            {/* Table Name */}
            <div>
              <label className="block font-semibold text-stone-200 mb-1">
                টেবিলের নাম (Table Name)
              </label>
              <input
                type="text"
                name="supabase_table"
                value={formData.supabase_table || 'store_settings'}
                onChange={handleChange}
                placeholder="store_settings"
                className="w-full p-2.5 rounded-lg border border-stone-700 bg-stone-950 text-white focus:border-emerald-500 focus:outline-none font-mono text-xs"
              />
            </div>

            {/* Test Connection Button & Result */}
            <div className="pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={isTesting}
                  onClick={handleTestConnection}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
                  <span>{isTesting ? 'কানেকশন পরীক্ষা করা হচ্ছে...' : 'ডাটাবেস কানেকশন টেস্ট করুন'}</span>
                </button>

                {testResult && (
                  <div
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                      testResult.success
                        ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
                        : 'bg-amber-950/80 text-amber-300 border border-amber-800'
                    }`}
                  >
                    {testResult.success ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{testResult.message}</span>
                  </div>
                )}
              </div>
            </div>

            {/* SQL Migration Script Accordion */}
            {showSqlModal && (
              <div className="mt-4 p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-400" />
                    <span className="font-semibold text-white">
                      Supabase SQL Editor স্ক্রিপ্ট (১-ক্লিকে কপি করুন)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySql}
                    className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded transition-colors cursor-pointer"
                  >
                    {copiedSql ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>কপি হয়েছে!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>SQL কপি করুন</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-stone-400">
                  সুপাবেজে &quot;store_settings&quot; টেবিল না থাকলে নিচের কোডটি আপনার Supabase ড্যাশবোর্ডের <strong>SQL Editor</strong>-এ পেস্ট করে <strong>Run</strong> করুন:
                </p>

                <pre className="text-[11px] p-3 rounded bg-stone-900 border border-stone-800 text-stone-300 font-mono overflow-x-auto max-h-48 leading-relaxed">
                  {getSettingsMigrationSQL(formData.supabase_table || 'store_settings')}
                </pre>
              </div>
            )}

          </div>
        </div>

        {/* Floating / Sticky Save Action Bar */}
        <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-stone-200 shadow-xl flex items-center justify-between gap-4">
          <div className="text-xs text-stone-600 hidden sm:block">
            <span>পরিবর্তন নিশ্চিত করতে নিচে সংরক্ষণ বাটনে চাপ দিন</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-stone-900 hover:bg-stone-800 rounded-lg shadow-sm transition-all cursor-pointer disabled:bg-stone-400"
            >
              <Save className={`w-4 h-4 ${isSaving ? 'animate-spin' : ''}`} />
              <span>{isSaving ? 'সংরক্ষণ হচ্ছে...' : 'সেটিংস সংরক্ষণ করুন (Save Settings)'}</span>
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};
