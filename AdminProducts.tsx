import React, { useState } from 'react';
import { Product, StoreSettings } from '../../types';
import {
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Search,
  Sparkles,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { deleteProductFromSupabase, saveProductToSupabase } from '../../lib/supabase';

interface AdminProductsProps {
  products: Product[];
  settings: StoreSettings;
  onUpdateProducts: (products: Product[]) => void;
}

export const AdminProducts: React.FC<AdminProductsProps> = ({
  products,
  settings,
  onUpdateProducts,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Delete Confirmation States
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'warning' | 'error' | null;
    message: string;
    detail?: string;
  }>({ type: null, message: '' });

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Product['category']>('skincare');
  const [price, setPrice] = useState<number>(1000);
  const [originalPrice, setOriginalPrice] = useState<number | undefined>(1200);
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [stockCount, setStockCount] = useState<number>(25);
  const [volumeOrSize, setVolumeOrSize] = useState('');
  const [ingredients, setIngredients] = useState('');

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setCategory('skincare');
    setPrice(1000);
    setOriginalPrice(1200);
    setImage('/src/assets/images/product_radiance_serum_1795802116036.jpg');
    setDescription('');
    setStockCount(20);
    setVolumeOrSize('50ml');
    setIngredients('');
    setIsModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setCategory(p.category);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice);
    setImage(p.image);
    setDescription(p.description);
    setStockCount(p.stockCount);
    setVolumeOrSize(p.volumeOrSize || '');
    setIngredients(p.ingredients || '');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingProduct) {
      const updatedItem: Product = {
        ...editingProduct,
        name,
        category,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : undefined,
        image: image || editingProduct.image,
        description,
        stockCount: Number(stockCount),
        inStock: Number(stockCount) > 0,
        volumeOrSize,
        ingredients,
      };

      const updated = products.map((p) =>
        p.id === editingProduct.id ? updatedItem : p
      );
      onUpdateProducts(updated);
      await saveProductToSupabase(updatedItem, settings);
    } else {
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        name,
        category,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : undefined,
        image: image || '/src/assets/images/product_radiance_serum_1795802116036.jpg',
        description,
        stockCount: Number(stockCount),
        inStock: Number(stockCount) > 0,
        volumeOrSize,
        ingredients,
        rating: 5.0,
        reviewsCount: 1,
      };
      onUpdateProducts([newProduct, ...products]);
      await saveProductToSupabase(newProduct, settings);
    }

    setIsModalOpen(false);
  };

  // Trigger Confirmation Modal
  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
  };

  // Perform permanent delete with Supabase DELETE query and exact Product ID
  const confirmDeleteProduct = async () => {
    if (!productToDelete) return;
    setIsDeleting(true);

    try {
      // 1. Permanent delete query from Supabase database with exact Product ID
      const result = await deleteProductFromSupabase(productToDelete.id, settings);

      // 2. Update local state
      onUpdateProducts(products.filter((p) => p.id !== productToDelete.id));

      if (result.success) {
        setStatusMessage({
          type: 'success',
          message: result.message,
          detail: `Product ID: ${productToDelete.id}`,
        });
      } else {
        setStatusMessage({
          type: 'warning',
          message: 'পণ্যটি ব্রাউজার থেকে মুছে গেছে, তবে Supabase-এ ত্রুটি হয়েছে:',
          detail: `${result.message} ${result.errorDetail ? `(${result.errorDetail})` : ''}`,
        });
      }
    } catch (err: unknown) {
      console.error('Delete error:', err);
      onUpdateProducts(products.filter((p) => p.id !== productToDelete.id));
      setStatusMessage({
        type: 'warning',
        message: 'পণ্যটি লোকাল স্টোরেজ থেকে মুছে ফেলা হয়েছে।',
        detail: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setIsDeleting(false);
      setProductToDelete(null);
    }
  };

  const toggleStock = (id: string) => {
    onUpdateProducts(
      products.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-5">
      
      {/* Alert Banner for Delete / Update Status */}
      {statusMessage.type && (
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 transition-all ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : statusMessage.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          )}
          <div className="flex-1 text-xs">
            <h4 className="font-bold text-sm">{statusMessage.message}</h4>
            {statusMessage.detail && (
              <p className="mt-1 opacity-90 leading-relaxed font-mono text-[11px]">{statusMessage.detail}</p>
            )}
          </div>
          <button
            onClick={() => setStatusMessage({ type: null, message: '' })}
            className="text-stone-400 hover:text-stone-700 font-bold p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Top Bar: Search, Category, and Add Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border border-stone-200/90 shadow-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="পণ্যের নাম দিয়ে খুঁজুন..."
              className="w-full text-xs pl-9 pr-3 py-2.5 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-xs p-2.5 rounded-lg border border-stone-200 bg-stone-50 text-stone-700 focus:outline-none"
          >
            <option value="all">সব ক্যাটাগরি</option>
            <option value="skincare">স্কিনকেয়ার</option>
            <option value="cosmetics">মেকআপ</option>
            <option value="fashion">ফ্যাশন</option>
            <option value="fragrance">সুগন্ধি</option>
          </select>
        </div>

        <button
          onClick={openAddModal}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-lg transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন পণ্য যোগ করুন</span>
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl border border-stone-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">ছবি ও নাম</th>
                <th className="py-3 px-4">ক্যাটাগরি</th>
                <th className="py-3 px-4">মূল্য</th>
                <th className="py-3 px-4">স্টক সংখ্যা</th>
                <th className="py-3 px-4">স্টক স্ট্যাটাস</th>
                <th className="py-3 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-stone-50/50">
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-md object-cover bg-stone-100 shrink-0 border border-stone-200/80"
                    />
                    <div>
                      <span className="font-semibold text-stone-900 block">{product.name}</span>
                      <span className="text-[11px] text-stone-500 line-clamp-1">{product.description}</span>
                      <span className="font-mono text-[10px] text-stone-400">ID: {product.id}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 uppercase text-stone-600 font-medium text-[11px]">
                    {product.category}
                  </td>

                  <td className="py-3 px-4 font-mono tabular-nums font-semibold text-stone-900">
                    {settings.currency_symbol}{product.price.toLocaleString('en-US')}
                  </td>

                  <td className="py-3 px-4 font-mono tabular-nums text-stone-700">
                    {product.stockCount} টি
                  </td>

                  <td className="py-3 px-4">
                    <button
                      onClick={() => toggleStock(product.id)}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                        product.inStock
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {product.inStock ? 'ইন স্টক (In Stock)' : 'স্টক শেষ'}
                    </button>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(product)}
                        className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-md transition-colors cursor-pointer"
                        title="এডিট করুন"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(product)}
                        className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                        title="স্থায়ীভাবে মুছে ফেলুন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal (Requested Feature) */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-base">পণ্য মুছে ফেলতে চান?</h3>
                <p className="text-xs text-stone-500">Supabase Database Deletion</p>
              </div>
            </div>

            {/* Product Snapshot */}
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/80 flex items-center gap-3">
              <img
                src={productToDelete.image}
                alt={productToDelete.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-lg object-cover bg-stone-200 shrink-0 border border-stone-200"
              />
              <div className="truncate flex-1 text-xs">
                <span className="font-bold text-stone-900 block truncate">{productToDelete.name}</span>
                <span className="text-stone-500 uppercase text-[10px]">
                  {productToDelete.category} · {settings.currency_symbol}{productToDelete.price}
                </span>
                <span className="font-mono text-[10px] text-stone-400 block mt-0.5">
                  Product ID: <strong className="text-stone-700">{productToDelete.id}</strong>
                </span>
              </div>
            </div>

            {/* Warning Message */}
            <div className="text-xs text-stone-600 leading-relaxed bg-rose-50/70 border border-rose-200/80 p-3 rounded-lg flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-rose-900">স্থায়ীভাবে মুছে যাবে:</p>
                <p className="text-stone-700 text-[11px] mt-0.5">
                  সঠিক Product ID দিয়ে এই পণ্যটি Supabase ডাটাবেজ এবং ওয়েবসাইট থেকে চিরতরে Delete করা হবে। এই একশনটি পূর্বাবস্থায় ফিরিয়ে আনা সম্ভব নয়।
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
              >
                বাতিল করুন
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={confirmDeleteProduct}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>ডাটাবেস থেকে ডিলিট হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>স্থায়ীভাবে ডিলিট করুন</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div 
            className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-bold text-stone-900 text-base">
                {editingProduct ? 'পণ্য সম্পাদনা (Edit Product)' : 'নতুন পণ্য যোগ করুন (Add Product)'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">পণ্যের নাম *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: প্রিমিয়াম নাইট ক্রিম"
                  className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">ক্যাটাগরি</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Product['category'])}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none bg-white"
                  >
                    <option value="skincare">স্কিনকেয়ার</option>
                    <option value="cosmetics">মেকআপ</option>
                    <option value="fashion">ফ্যাশন</option>
                    <option value="fragrance">সুগন্ধি</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">পরিমাণ / ভলিউম</label>
                  <input
                    type="text"
                    value={volumeOrSize}
                    onChange={(e) => setVolumeOrSize(e.target.value)}
                    placeholder="যেমন: 50ml বা 90cm"
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">বিক্রয় মূল্য ({settings.currency_symbol}) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">আসল মূল্য (ছাড় থাকলে)</label>
                  <input
                    type="number"
                    value={originalPrice || ''}
                    onChange={(e) => setOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="যেমন: 1200"
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">স্টক সংখ্যা</label>
                  <input
                    type="number"
                    value={stockCount}
                    onChange={(e) => setStockCount(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">ছবির লিংক (Image URL)</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/src/assets/images/... অথবা ছবির সরাসরি লিংক"
                  className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">বিবরণ</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="পণ্য সম্পর্কে বিস্তারিত লিখুন..."
                  className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">উপাদানসমূহ (Ingredients)</label>
                <input
                  type="text"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  placeholder="যেমন: Hyaluronic acid, Vitamin C"
                  className="w-full p-2.5 rounded-lg border border-stone-300 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 font-medium text-stone-600 hover:text-stone-900"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-lg cursor-pointer"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
