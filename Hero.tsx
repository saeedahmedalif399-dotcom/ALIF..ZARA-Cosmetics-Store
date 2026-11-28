import React from 'react';
import { ArrowRight, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { StoreSettings } from '../types';

interface HeroProps {
  settings: StoreSettings;
  onExploreClick: () => void;
  onTrackOrderClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  settings,
  onExploreClick,
  onTrackOrderClick,
}) => {
  return (
    <section className="relative bg-stone-100/70 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-stone-600 uppercase">
              <span>{settings.store_name}</span>
              <span aria-hidden="true">·</span>
              <span>নতুন সিজন কালেকশন ২০২৬</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-[1.15] text-balance">
              আভিজাত্য ও সৌন্দর্যের সেরা অনুভূতি, আপনার হাতের নাগালে
            </h1>

            <p className="text-stone-600 text-base sm:text-lg max-w-xl leading-relaxed font-sans">
              ত্বকের গভীর উজ্জ্বলতার জন্য বৈজ্ঞানিক উপাদানে প্রস্তুত স্কিনকেয়ার, দীর্ঘস্থায়ী ভেলভেট মেকআপ এবং প্রিমিয়াম ফ্যাশন অ্যাক্সেসরিজ।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-lg shadow-sm transition-all whitespace-nowrap cursor-pointer"
              >
                <span>পণ্যসমূহ দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onTrackOrderClick}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <PackageCheck className="w-4 h-4 text-stone-600" />
                <span>অর্ডার ট্র্যাক করুন</span>
              </button>
            </div>

            {/* Claim-to-Proof Trust Markers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-stone-200/80 text-xs text-stone-600">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-stone-900 shrink-0" />
                <div>
                  <span className="font-semibold text-stone-900 block">ক্যাশ অন ডেলিভারি</span>
                  <span>সারা দেশে হোম ডেলিভারি</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-stone-900 shrink-0" />
                <div>
                  <span className="font-semibold text-stone-900 block">১০০% অথেনটিক</span>
                  <span>ল্যাব টেস্টেড ও প্রমাণিত</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <PackageCheck className="w-4 h-4 text-stone-900 shrink-0" />
                <div>
                  <span className="font-semibold text-stone-900 block">ফ্রি শিপিং সুবিধা</span>
                  <span>{settings.currency_symbol}{settings.free_shipping_threshold} টাকার অর্ডারে</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-[5/4] shadow-xl border border-stone-200/80 bg-stone-200">
              <img
                src="/src/assets/images/hero_luxury_beauty_1795802115197.jpg"
                alt="ALIF..ZARA Luxury Beauty Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                onError={(e) => {
                  // Fallback styling if image missing
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white p-3 rounded-lg bg-stone-900/40 backdrop-blur-sm flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-300 block">লাক্সারি কালেকশন</span>
                  <span className="font-display font-semibold text-sm">সিগনেচার কসমেটিক্স ও বিউটি</span>
                </div>
                <span className="text-xs font-mono font-bold bg-white text-stone-900 px-2 py-0.5 rounded">
                  NEW
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
