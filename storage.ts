import { StoreSettings, Product, Order } from '../types';

export const DEFAULT_SETTINGS: StoreSettings = {
  store_name: 'ALIF..ZARA',
  store_tagline: 'Beauty, Cosmetics, Fashion & Lifestyle Essentials',
  store_phone: '+880 1712-345678',
  store_email: 'support@alifzara.com',
  store_address: 'House 42, Road 7, Dhanmondi, Dhaka 1205',
  currency_symbol: '৳',
  delivery_fee_dhaka: 60,
  delivery_fee_outside: 120,
  free_shipping_threshold: 1500,
  bkash_number: '01712-345678 (Personal / Send Money)',
  nagad_number: '01812-345678 (Merchant / Payment)',
  rocket_number: '01912-345678 (Personal)',
  cash_on_delivery_enabled: true,
  announcement_text: '✨ বিশেষ অফার: ১৫০০ টাকার অর্ডারে সারা বাংলাদেশে ফ্রি ডেলিভারি!',
  announcement_enabled: true,
  facebook_url: 'https://facebook.com/alifzara',
  instagram_url: 'https://instagram.com/alifzara',
  supabase_url: 'https://ygfsvocceboddllfuxod.supabase.co',
  supabase_anon_key: '',
  supabase_table: 'store_settings',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Nura Radiance Facial Elixir (30ml)',
    category: 'skincare',
    price: 1850,
    originalPrice: 2200,
    image: '/src/assets/images/product_radiance_serum_1795802116036.jpg',
    description: 'ভিটামিন সি এবং হায়ালুরোনিক অ্যাসিড সমৃদ্ধ প্রিমিয়াম ফেসিয়াল সিরাম যা ত্বকের উজ্জ্বলতা বৃদ্ধি করে ও প্রাকৃতিক আর্দ্রতা ধরে রাখে।',
    volumeOrSize: '30 ml / 1.0 fl oz',
    inStock: true,
    stockCount: 24,
    rating: 4.9,
    reviewsCount: 128,
    tags: ['Best Seller', 'Organic'],
    ingredients: 'Vitamin C, Hyaluronic Acid, Botanical Extracts, Jojoba Oil, Rosehip Seed Oil.',
  },
  {
    id: 'prod-2',
    name: 'Valeria Matte Velvet Lipstick - Berry Rose (08)',
    category: 'cosmetics',
    price: 1250,
    originalPrice: 1500,
    image: '/src/assets/images/product_velvet_lipstick_1795802115952.jpg',
    description: 'দীর্ঘস্থায়ী ক্রিমি ম্যাট ভেলভেট লিপস্টিক। ঠোঁটকে নরম রাখে এবং ১২ ঘণ্টা পর্যন্ত উজ্জ্বল কালার প্রদান করে।',
    volumeOrSize: '3.8g',
    inStock: true,
    stockCount: 42,
    rating: 4.8,
    reviewsCount: 95,
    tags: ['Trending', 'Cruelty Free'],
    ingredients: 'Shea Butter, Jojoba Seed Oil, Vitamin E, Micro-pigments.',
  },
  {
    id: 'prod-3',
    name: 'Heritage Floral Mulberry Silk Scarf',
    category: 'fashion',
    price: 2450,
    originalPrice: 2950,
    image: '/src/assets/images/product_silk_scarf_1795802116755.jpg',
    description: '১০০% খাঁটি মালবেরি সিল্কের হাতে তৈরি এক্সক্লুসিভ স্কার্ফ। নান্দনিক ফ্লোরাল আর্ট যা যেকোনো পোশাকে রাজকীয় আভিজাত্য এনে দেয়।',
    volumeOrSize: '90cm x 90cm',
    inStock: true,
    stockCount: 15,
    rating: 5.0,
    reviewsCount: 47,
    tags: ['Artisan', 'Limited Run'],
    ingredients: '100% Pure Mulberry Silk with Hand-rolled Hem.',
  },
  {
    id: 'prod-4',
    name: 'Aethel Botanical Hydration Face Cream',
    category: 'skincare',
    price: 1950,
    originalPrice: 2350,
    image: '/src/assets/images/product_hydrating_cream_1795802118020.jpg',
    description: 'রোজহিপ ও অ্যালোভেরা সমৃদ্ধ নাইট ক্রিম। গভীর থেকে ত্বককে ময়েশ্চারাইজ করে ও বার্ধক্যের ছাপ প্রতিরোধ করে।',
    volumeOrSize: '50ml / 1.7 oz',
    inStock: true,
    stockCount: 30,
    rating: 4.9,
    reviewsCount: 84,
    tags: ['Dermatologist Tested'],
    ingredients: 'Rosehip Oil, Organic Aloe Vera, Hyaluronic Complex, Green Tea Extract.',
  },
  {
    id: 'prod-5',
    name: 'Lumineux Eau De Parfum Luxury Collection (100ml)',
    category: 'fragrance',
    price: 3650,
    originalPrice: 4200,
    image: '/src/assets/images/hero_luxury_beauty_1795802115197.jpg',
    description: 'আম্বর, বার্গামট এবং হোয়াইট মাস্কের অপূর্ব সমন্বয়ে তৈরি দীর্ঘস্থায়ী লাক্সারি পারফিউম। প্রতিটি স্প্রেতে আধুনিক সৌন্দর্য।',
    volumeOrSize: '100ml / 3.4 fl oz',
    inStock: true,
    stockCount: 18,
    rating: 4.9,
    reviewsCount: 62,
    tags: ['Signature Scent'],
    ingredients: 'Alcohol Denat., Fragrance Notes: Bergamot, Amberwood, White Musk, Jasmine.',
  },
  {
    id: 'prod-6',
    name: 'Sylvie London Ultra-Fine Velvet Compact Powder',
    category: 'cosmetics',
    price: 1450,
    originalPrice: 1750,
    image: '/src/assets/images/product_velvet_lipstick_1795802115952.jpg',
    description: 'সারাদিন অয়েল কন্ট্রোল এবং নিখুঁত ন্যাচারাল ফিনিশিংয়ের জন্য মাইক্রো-ফাইন ভেলভেট কম্প্যাক্ট পাউডার।',
    volumeOrSize: '12g',
    inStock: true,
    stockCount: 25,
    rating: 4.7,
    reviewsCount: 53,
    tags: ['Oil Control'],
    ingredients: 'Mica, Silica, Zinc Stearate, Squalane, Vitamin E.',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'AZ-1082',
    customerName: 'সুমাইয়া আখতার',
    customerPhone: '01712984512',
    customerAddress: 'বাসা ১২, রোড ৪, ধানমন্ডি, ঢাকা',
    deliveryArea: 'dhaka',
    items: [
      { product: INITIAL_PRODUCTS[0], quantity: 1 },
      { product: INITIAL_PRODUCTS[1], quantity: 1 },
    ],
    subtotal: 3100,
    shippingFee: 0,
    total: 3100,
    paymentMethod: 'bkash',
    trxId: 'BK9A72L19P',
    status: 'delivered',
    createdAt: '2026-11-25T14:30:00Z',
  },
  {
    id: 'AZ-1083',
    customerName: 'ফারহানা ইসলাম',
    customerPhone: '01823761920',
    customerAddress: 'জিইসি মোড়, চট্টগ্রাম',
    deliveryArea: 'outside',
    items: [
      { product: INITIAL_PRODUCTS[2], quantity: 1 },
    ],
    subtotal: 2450,
    shippingFee: 0,
    total: 2450,
    paymentMethod: 'cod',
    status: 'shipped',
    createdAt: '2026-11-26T10:15:00Z',
  },
  {
    id: 'AZ-1084',
    customerName: 'তানজিলা হক',
    customerPhone: '01911456789',
    customerAddress: 'উত্তরা সেক্টর ৭, ঢাকা',
    deliveryArea: 'dhaka',
    items: [
      { product: INITIAL_PRODUCTS[3], quantity: 1 },
    ],
    subtotal: 1950,
    shippingFee: 0,
    total: 1950,
    paymentMethod: 'nagad',
    trxId: 'NG88219P4K',
    status: 'processing',
    createdAt: '2026-11-27T08:20:00Z',
  },
];

const SETTINGS_KEY = 'alifzara_store_settings_v2';
const PRODUCTS_KEY = 'alifzara_store_products_v2';
const ORDERS_KEY = 'alifzara_store_orders_v2';

export function getLocalSettings(): StoreSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        supabase_url: parsed.supabase_url?.trim() || DEFAULT_SETTINGS.supabase_url,
      };
    }
  } catch (err) {
    console.warn('Error reading settings from localStorage:', err);
  }
  return DEFAULT_SETTINGS;
}

export function saveLocalSettings(settings: StoreSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Failed to save settings to localStorage:', err);
  }
}

export function getLocalProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Error reading products from localStorage:', err);
  }
  return INITIAL_PRODUCTS;
}

export function saveLocalProducts(products: Product[]): void {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  } catch (err) {
    console.error('Failed to save products to localStorage:', err);
  }
}

export function getLocalOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Error reading orders from localStorage:', err);
  }
  return INITIAL_ORDERS;
}

export function saveLocalOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (err) {
    console.error('Failed to save orders to localStorage:', err);
  }
}
