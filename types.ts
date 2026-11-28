export interface StoreSettings {
  id?: string;
  store_name: string;
  store_tagline: string;
  store_phone: string;
  store_email: string;
  store_address: string;
  currency_symbol: string;
  delivery_fee_dhaka: number;
  delivery_fee_outside: number;
  free_shipping_threshold: number;
  bkash_number: string;
  nagad_number: string;
  rocket_number: string;
  cash_on_delivery_enabled: boolean;
  announcement_text: string;
  announcement_enabled: boolean;
  facebook_url: string;
  instagram_url: string;
  supabase_url: string;
  supabase_anon_key: string;
  supabase_table: string;
  updated_at?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'skincare' | 'cosmetics' | 'fashion' | 'fragrance';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  volumeOrSize?: string;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewsCount: number;
  tags?: string[];
  ingredients?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryArea: 'dhaka' | 'outside';
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'rocket';
  trxId?: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface SupabaseTestResult {
  success: boolean;
  code?: 'CONNECTED' | 'TABLE_NOT_FOUND' | 'INVALID_KEY' | 'RLS_VIOLATION' | 'NETWORK_ERROR' | 'INVALID_URL' | 'NO_CONFIG';
  message: string;
  details?: string;
}
