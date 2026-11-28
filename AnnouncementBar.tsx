import React from 'react';
import { StoreSettings } from '../types';
import { Sparkles, Phone, Mail } from 'lucide-react';

interface AnnouncementBarProps {
  settings: StoreSettings;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ settings }) => {
  if (!settings.announcement_enabled || !settings.announcement_text) {
    return null;
  }

  return (
    <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="hidden md:flex items-center gap-4 text-stone-400">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-stone-300" />
            <a href={`tel:${settings.store_phone}`} className="hover:text-white transition-colors">
              {settings.store_phone}
            </a>
          </span>
          <span aria-hidden="true" className="text-stone-600">·</span>
          <span className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-stone-300" />
            <a href={`mailto:${settings.store_email}`} className="hover:text-white transition-colors">
              {settings.store_email}
            </a>
          </span>
        </div>

        <div className="flex items-center justify-center gap-2 font-medium tracking-wide text-center mx-auto sm:mx-0">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>{settings.announcement_text}</span>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-stone-400 text-[11px]">
          <span>ঢাকার ভেতরে ডেলিভারি {settings.currency_symbol}{settings.delivery_fee_dhaka}</span>
          <span aria-hidden="true" className="text-stone-600">·</span>
          <span>সারা দেশে ক্যাশ অন ডেলিভারি</span>
        </div>
      </div>
    </div>
  );
};
