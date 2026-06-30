/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  Clock,
  Gift,
  Coins,
  Calendar,
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Eye,
  EyeOff,
  Home,
  ShieldCheck,
  Instagram,
  Smartphone,
  User,
  Key,
  DollarSign,
  Menu,
  ChevronRight,
  Info,
  Check,
  HelpCircle,
  Share2,
  Globe
} from 'lucide-react';
import { PRICELIST_DATA, CATEGORIES_CONFIG } from './data';
import { PricelistItem, CartItem, ServiceCategory, CheckoutFormData } from './types';

export default function App() {
  // Store States
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('joko');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form'>('cart');
  const [showPassword, setShowPassword] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDdsRegulerModalOpen, setIsDdsRegulerModalOpen] = useState(false);

  // Form States
  const [formData, setFormData] = useState<CheckoutFormData>({
    usernameRoblox: '',
    passwordRoblox: '',
    uangSekarang: '',
    noWhatsApp: '',
  });

  // Form validation errors state
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Auto-dismiss toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Utility to format currency in Rupiah
  const formatRupiah = (value: number) => {
    if (value === 0) return 'Gratis';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Determine cart items categories
  const hasJoko = useMemo(() => {
    return cart.some(item => item.item.category === 'joko');
  }, [cart]);

  const hasGamepassOrRobux = useMemo(() => {
    return cart.some(item => item.item.category !== 'joko');
  }, [cart]);

  // Handle Cart Operations
  const addToCart = (item: PricelistItem) => {
    if (item.isComingSoon) return;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(cartItem => cartItem.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += 1;
        setToastMessage(`Menambah jumlah: ${item.name}`);
        return updated;
      }
      setToastMessage(`Ditambahkan ke keranjang: ${item.name}`);
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, amount: number) => {
    setCart(prevCart => {
      return prevCart
        .map(cartItem => {
          if (cartItem.item.id === itemId) {
            const newQty = cartItem.quantity + amount;
            return { ...cartItem, quantity: newQty };
          }
          return cartItem;
        })
        .filter(cartItem => cartItem.quantity > 0);
    });
  };

  const removeFromCart = (itemId: string, itemName: string) => {
    setCart(prevCart => prevCart.filter(cartItem => cartItem.item.id !== itemId));
    setToastMessage(`Dihapus dari keranjang: ${itemName}`);
  };

  const clearCart = () => {
    setCart([]);
    setToastMessage('Keranjang dikosongkan');
  };

  const cartCount = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
  }, [cart]);

  // Search filter
  const filteredItems = useMemo(() => {
    return PRICELIST_DATA.filter(item => {
      const matchesCategory = item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (item.subCategory && item.subCategory.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Group items by subcategory (for beautiful layout segmentation)
  const groupedItems = useMemo(() => {
    const groups: Record<string, PricelistItem[]> = {};
    filteredItems.forEach(item => {
      const sub = item.subCategory || 'Layanan Utama';
      if (!groups[sub]) groups[sub] = [];
      groups[sub].push(item);
    });
    return groups;
  }, [filteredItems]);

  // Handle Form Input Change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  // Validate form before WA redirection
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.usernameRoblox.trim()) {
      newErrors.usernameRoblox = 'Username Roblox wajib diisi!';
    }
    
    if (hasJoko) {
      if (!formData.passwordRoblox || !formData.passwordRoblox.trim()) {
        newErrors.passwordRoblox = 'Password Roblox wajib diisi untuk Layanan Joko!';
      }
      if (!formData.uangSekarang || !formData.uangSekarang.trim()) {
        newErrors.uangSekarang = 'Info Uang Sekarang wajib diisi!';
      }
    }

    if (hasGamepassOrRobux) {
      if (!formData.noWhatsApp || !formData.noWhatsApp.trim()) {
        newErrors.noWhatsApp = 'Nomor WhatsApp wajib diisi!';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Order and Redirect to WhatsApp
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate Order Text
    let orderItemsText = '';
    cart.forEach((cartItem, index) => {
      orderItemsText += `${index + 1}. *${cartItem.item.name}* (x${cartItem.quantity}) - ${formatRupiah(cartItem.item.price * cartItem.quantity)}\n`;
    });

    const isJokoOrder = hasJoko;
    const isGamepassOrder = hasGamepassOrRobux;

    let message = `Halo Admin Toko Entong, saya mau order:\n\n`;
    message += `${orderItemsText}\n`;
    message += `*Total Pembayaran:* ${formatRupiah(cartTotal)}\n\n`;

    if (isJokoOrder) {
      message += `Kode: *Joko Cash*\n\n`;
    }

    message += `*Data Akun:*\n`;
    message += `• Username Roblox: ${formData.usernameRoblox}\n`;

    if (isJokoOrder) {
      message += `• Password Roblox: ${formData.passwordRoblox}\n`;
      message += `• Uang Sekarang di Game: ${formData.uangSekarang}\n`;
    }

    if (isGamepassOrder) {
      message += `• No WhatsApp: ${formData.noWhatsApp}\n`;
    }

    message += `\nTerima kasih, mohon segera diproses ya Admin! 😊🙏`;

    // Direct WhatsApp url encoding
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/62882006648106?text=${encodedMessage}`;
    
    window.location.href = waUrl;
  };

  // Active Category Config Object
  const activeCategoryConfig = useMemo(() => {
    return CATEGORIES_CONFIG.find(c => c.id === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="relative min-h-screen text-slate-100 font-sans overflow-x-hidden">
      {/* Animated gradient mesh background */}
      <div className="mesh-bg" />

      {/* Hero Header Glow background glow effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[600px] right-1/4 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24 relative z-10">
        
        {/* TOP BAR / NAVIGATION */}
        <header className="flex items-center justify-between p-3 sm:p-4 mb-6 sm:mb-8 border border-[#00d2ff]/10 glass-card rounded-2xl">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-[#00d2ff] to-blue-500 p-0.5 shadow-[0_0_15px_rgba(0,210,255,0.5)] flex items-center justify-center font-extrabold text-xl sm:text-2xl text-[#050505] tracking-tighter">
              E
            </div>
            <div>
              <h1 className="text-base sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-1 sm:gap-1.5">
                Toko Entong <span className="text-[#00d2ff] neon-text-blue">Store</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-[#00d2ff]/80 font-medium hidden sm:block tracking-wide">ROBLOX JOKI & GIFT GAMEPASS</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/62882006648106?text=Halo%20Admin,%20saya%20butuh%20bantuan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#00d2ff]/10 to-[#00d2ff]/20 hover:from-[#00d2ff]/20 hover:to-[#00d2ff]/30 border border-[#00d2ff]/30 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
            >
              <Smartphone className="w-4 h-4 text-[#00d2ff]" />
              <span>Hubungi Admin WA</span>
            </a>
            
            {/* Interactive Cart Button */}
            <button 
              onClick={() => {
                setCheckoutStep('cart');
                setIsCartOpen(true);
              }}
              id="cart-trigger-button"
              className="relative p-3 rounded-xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 hover:bg-[#00d2ff]/20 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-lg shadow-[#00d2ff]/5 group"
            >
              <ShoppingCart className="w-6 h-6 text-[#00d2ff] group-hover:scale-110 transition-transform" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-rose-600 text-white font-extrabold text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#030712] shadow-md"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </header>

        {/* HERO BANNER SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
          
          {/* Welcome Card */}
          <div className="lg:col-span-7 rounded-3xl glass-card p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group border-[#00d2ff]/20 shadow-xl shadow-[#00d2ff]/5">
            {/* Ambient inner glow */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#00d2ff]/15 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/20 text-xs font-semibold text-[#00d2ff] mb-6 uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-[#00d2ff] fill-[#00d2ff]/20 animate-pulse" />
                <span>Pricelist Resmi & Aman</span>
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4">
                Selamat Datang Di <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] via-sky-400 to-indigo-400 neon-text-blue">
                  Toko Entong
                </span>
              </h2>
              
              <p className="text-lg sm:text-2xl font-bold text-[#00d2ff] neon-text-blue mb-6 flex items-center gap-2">
                🚀 Top Up Roblox Ga Pake Lama!
              </p>
              
              <p className="text-slate-400 text-sm max-w-xl leading-relaxed mb-6">
                Penyedia joki game simulator paling lancar, gift gamepass CDID dan DDS paling hemat, serta Robux 100% legal terpercaya. Proses kilat dan pengerjaan super rapi!
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl text-xs text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Anti-Minus & Legal</span>
              </div>
              <div className="flex items-center gap-2 bg-[#00d2ff]/10 border border-[#00d2ff]/20 px-3 py-2 rounded-xl text-xs text-[#00d2ff] font-semibold">
                <Clock className="w-4 h-4" />
                <span>Proses Cepat & Rapih</span>
              </div>
            </div>
          </div>

          {/* Operational Hours / Live Status */}
          <div className="lg:col-span-5 rounded-3xl glass-card p-6 sm:p-8 border-[#00d2ff]/10 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 tracking-wide uppercase">
                <Clock className="w-5 h-5 text-[#00d2ff]" />
                Waktu & Operasional Toko
              </h3>
              
              <div className="space-y-4">
                {/* Store status row */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/40 border border-slate-800/50">
                  <span className="text-sm font-medium text-slate-400">Jam Operasional Toko:</span>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    BUKA (09.00 - 23.00 WIB)
                  </span>
                </div>
                
                {/* DDS Reguler status */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/40 border border-slate-800/50">
                  <span className="text-sm font-medium text-slate-400">Gamepass DDS Reguler:</span>
                  <span className="inline-flex items-center gap-1.5 bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/20 px-3 py-1 rounded-full text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#00d2ff]" />
                    TERSEDIA (12.00 - 19.00 WIB)
                  </span>
                </div>

                {/* DDS Kilat status */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/40 border border-slate-800/50">
                  <span className="text-sm font-medium text-slate-400">Gamepass DDS Kilat:</span>
                  <span className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                    BUKA (09.00 - 23.00 WIB)
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#00d2ff]/5 border border-[#00d2ff]/10 text-xs text-[#00d2ff] leading-relaxed flex gap-2.5 items-start">
              <Info className="w-4 h-4 text-[#00d2ff] shrink-0 mt-0.5" />
              <p>
                Layanan GamePass DDS Reguler otomatis <span className="font-bold text-rose-400">tidak tersedia</span> di luar jam operasional. Silakan pesan GamePass DDS Kilat untuk layanan instan kapan saja.
              </p>
            </div>
          </div>

        </section>

        {/* SEARCH BAR & GENERAL INSTRUCTIONS */}
        <section className="mb-8">
          <div className="relative glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between border-blue-500/10">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/20">
                <Search className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Cari Item Pricelist</h4>
                <p className="text-xs text-slate-400">Temukan joki, gamepass, atau robux impianmu dengan cepat</p>
              </div>
            </div>
            
            <div className="relative w-full md:max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik nama item/nominal cash (contoh: 1 Miliar, Custom)..."
                className="w-full bg-[#050b18]/80 text-sm text-slate-200 placeholder-slate-500 border border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 rounded-xl py-3 pl-4 pr-10 outline-none transition-all duration-300"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* CATEGORY NAV / FILTER */}
        <section className="mb-8">
          <h3 className="text-base font-bold text-sky-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span>●</span> PILIH KATEGORI LAYANAN
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES_CONFIG.map((category) => {
              const isActive = selectedCategory === category.id;
              
              // Map icons dynamically
              const getIcon = (iconName: string) => {
                switch (iconName) {
                  case 'Zap': return <Zap className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Clock': return <Clock className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Gift': return <Gift className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Coins': return <Coins className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  case 'Calendar': return <Calendar className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#00d2ff]'}`} />;
                  default: return <Home className="w-5 h-5 text-[#00d2ff]" />;
                }
              };

              return (
                <button
                  key={category.id}
                  onClick={() => {
                    if (category.id === 'gamepass_dds_reguler') {
                      setIsDdsRegulerModalOpen(true);
                    }
                    setSelectedCategory(category.id as ServiceCategory);
                    setSearchQuery(''); // clear search when category shifts
                  }}
                  className={`relative p-3 sm:p-4 rounded-2xl text-left transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group h-28 sm:h-32 ${
                    isActive 
                      ? 'bg-gradient-to-tr from-[#00d2ff] to-blue-500 border-[#00d2ff] shadow-[0_0_20px_rgba(0,210,255,0.4)] scale-[1.02] text-black font-extrabold' 
                      : 'glass-card hover:border-[#00d2ff]/40 hover:bg-[#050505]/40 text-slate-300'
                  }`}
                >
                  {/* Glowing ambient decoration inside active */}
                  {isActive && (
                    <div className="absolute -right-5 -bottom-5 w-16 h-16 bg-white/20 rounded-full blur-xl" />
                  )}

                  <div className="flex items-center justify-between w-full">
                    <div className={`p-2.5 rounded-xl ${isActive ? 'bg-black/10' : 'bg-[#00d2ff]/10'}`}>
                      {getIcon(category.icon)}
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 font-bold rounded-md ${
                      isActive 
                        ? 'bg-black/10 text-black' 
                        : 'bg-[#00d2ff]/10 text-[#00d2ff]'
                    }`}>
                      {category.badge}
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className={`text-xs font-semibold ${isActive ? 'text-black/70' : 'text-slate-400'}`}>ROBLOX</p>
                    <h4 className={`text-sm font-bold tracking-tight line-clamp-1 ${isActive ? 'text-black' : 'text-white'}`}>{category.name}</h4>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* WARNINGS & DISCLAIMERS FOR ACTIVE CATEGORY */}
        <AnimatePresence mode="wait">
          {activeCategoryConfig && (
            <motion.section
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8"
            >
              {/* Joko Category Specific Disclaimer */}
              {selectedCategory === 'joko' && (
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm leading-relaxed flex gap-3 shadow-lg">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <span className="font-extrabold text-amber-400 uppercase tracking-wider block mb-1">Pemberitahuan Penting:</span>
                    <p className="font-medium">
                      ⚠️ Info: Layanan Joko memerlukan login ke akun kamu dan butuh waktu proses pengerjaan (tidak instan langsung masuk).
                    </p>
                  </div>
                </div>
              )}

              {/* Gamepass DDS Reguler Warning */}
              {selectedCategory === 'gamepass_dds_reguler' && (
                <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm leading-relaxed flex gap-3 shadow-lg">
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <span className="font-extrabold text-rose-400 uppercase tracking-wider block mb-1">Cek Stok Terlebih Dahulu:</span>
                    <p className="font-bold">
                      ⚠️ Wajib cek stok via WA sebelum order
                    </p>
                    <p className="text-xs text-rose-300/80 mt-1">
                      Kategori DDS Reguler diproses secara manual. Silakan gunakan link bantuan melayang atau hubungi admin di WA sebelum klik Tambah ke Keranjang agar pesanan berjalan lancar.
                    </p>
                  </div>
                </div>
              )}

              {/* General description for others */}
              {selectedCategory !== 'joko' && selectedCategory !== 'gamepass_dds_reguler' && (
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-400/20 text-blue-200 text-sm flex gap-3 items-center">
                  <Info className="w-5 h-5 text-blue-400 shrink-0" />
                  <p>{activeCategoryConfig.description}</p>
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>

        {/* PRICELIST GRID SECTION */}
        <section className="mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-white tracking-wide uppercase flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              DAFTAR HARGA {activeCategoryConfig?.name}
            </h3>
            
            {searchQuery && (
              <span className="text-xs bg-blue-500/20 border border-blue-400/20 px-3 py-1 rounded-full text-blue-300">
                Ditemukan {filteredItems.length} hasil untuk "{searchQuery}"
              </span>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-3xl glass-card py-16 px-4 text-center border-blue-500/10">
              <AlertTriangle className="w-12 h-12 text-blue-400/60 mx-auto mb-4" />
              <h4 className="text-lg font-bold text-slate-200 mb-1">Item Tidak Ditemukan</h4>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Coba gunakan kata kunci pencarian lain atau pilih kategori layanan di atas.
              </p>
            </div>
          ) : (
            // Group and map item categories beautifully
            <div className="space-y-10">
              {Object.keys(groupedItems).map((subCatName) => {
                const itemsInSub = groupedItems[subCatName];
                
                return (
                  <div key={subCatName} className="space-y-4">
                    {/* Subcategory title banner */}
                    <div className="flex items-center gap-2.5 pb-2 border-b border-blue-500/15">
                      <ChevronRight className="w-5 h-5 text-blue-400" />
                      <h4 className="text-base font-extrabold text-blue-100 tracking-wide uppercase">
                        {subCatName}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {itemsInSub.map((item) => {
                        const inCartItem = cart.find(c => c.item.id === item.id);
                        
                        // Coming soon render
                        if (item.isComingSoon) {
                          return (
                            <div 
                              key={item.id}
                              className="relative rounded-2xl glass-card border-slate-800/40 p-5 opacity-65 flex flex-col justify-between overflow-hidden"
                            >
                              <div className="absolute right-3 top-3 bg-slate-900 border border-slate-700/60 text-[10px] px-2 py-0.5 rounded-md font-extrabold uppercase text-slate-400 tracking-wider">
                                Segera Hadir
                              </div>
                              <div>
                                <h5 className="font-bold text-slate-300 text-base mb-1">{item.name}</h5>
                                <p className="text-xs text-slate-500">Kategori: {activeCategoryConfig?.name}</p>
                              </div>
                              <div className="mt-6 flex items-center justify-between">
                                <span className="font-mono text-xs font-semibold text-slate-500">BELUM TERSEDIA</span>
                                <button
                                  disabled
                                  className="px-4 py-2 bg-slate-800 text-slate-500 border border-slate-700 rounded-xl text-xs font-extrabold uppercase"
                                >
                                  🔒 Soon
                                </button>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div 
                            key={item.id}
                            className={`rounded-2xl glass-card p-5 flex flex-col justify-between glass-card-hover relative overflow-hidden group ${
                              inCartItem 
                                ? 'border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.15)] bg-slate-950/60' 
                                : ''
                            }`}
                          >
                            {/* Accent line top */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 group-hover:via-blue-400/50 transition-all duration-300" />
                            
                            {/* Badges or tags inside */}
                            {inCartItem && (
                              <div className="absolute top-3 right-3 bg-blue-500 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase flex items-center gap-1 shadow-md shadow-blue-500/20">
                                <Check className="w-3 h-3" />
                                <span>{inCartItem.quantity} Pesanan</span>
                              </div>
                            )}

                            <div>
                              <span className="text-[10px] px-2 py-0.5 bg-blue-500/10 text-blue-300 rounded-md font-bold uppercase tracking-wider inline-block mb-2">
                                {item.itemType === 'cash' ? '💵 Cash Sim' : item.itemType === 'gp' ? '🎟️ Gamepass' : item.itemType === 'robux' ? '🪙 Robux' : '🛒 Layanan'}
                              </span>
                              
                              <h5 className="font-extrabold text-white text-base leading-snug group-hover:text-blue-300 transition-colors mb-1">
                                {item.name}
                              </h5>
                              <p className="text-[11px] text-slate-400 font-medium">
                                Toko Entong Official • Aman & Legal
                              </p>
                            </div>

                            <div className="mt-6 flex items-center justify-between pt-4 border-t border-blue-500/10">
                              <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Harga</span>
                                <span className="text-lg font-mono font-extrabold text-sky-400">
                                  {formatRupiah(item.price)}
                                </span>
                              </div>

                              {/* Tactile Big Kid-Friendly Button */}
                              {inCartItem ? (
                                <div className="flex items-center bg-slate-900 border border-[#00d2ff]/30 rounded-xl p-1 shadow-inner">
                                  <button
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="w-8 h-8 rounded-lg bg-[#00d2ff]/10 hover:bg-[#00d2ff]/20 text-[#00d2ff] flex items-center justify-center font-bold text-lg cursor-pointer transition-colors"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="px-3 font-mono font-bold text-sm text-[#00d2ff] min-w-[20px] text-center">
                                    {inCartItem.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="w-8 h-8 rounded-lg bg-[#00d2ff]/10 hover:bg-[#00d2ff]/20 text-[#00d2ff] flex items-center justify-center font-bold text-lg cursor-pointer transition-colors"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => addToCart(item)}
                                  className="px-4 py-2.5 rounded-xl bg-[#00d2ff] text-[#050505] font-extrabold text-xs tracking-wide uppercase hover:bg-[#33e0ff] active:scale-95 transition-all shadow-md shadow-[#00d2ff]/20 cursor-pointer flex items-center gap-1.5"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Tambah ke Keranjang</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* TIME SCHEDULE & POLICY SUMMARY */}
        <section className="mt-12 glass-card rounded-3xl p-6 sm:p-8 border-blue-500/10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-extrabold text-white mb-4 flex items-center gap-2 uppercase tracking-wider">
              <Clock className="w-5 h-5 text-blue-400" />
              Jam Operasional & Proses Toko
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Toko Entong aktif memproses pesanan setiap hari sesuai dengan jadwal proses masing-masing kategori di bawah ini.
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs font-medium">
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">JAM OPERASIONAL TOKO</p>
                <p className="text-white mt-1">Setiap Hari (09:00 - 23:00 WIB)</p>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">PROSES GAMEPASS REGULER</p>
                <p className="text-white mt-1">Setiap Hari (12:00 - 19:00 WIB)</p>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">PROSES GAMEPASS KILAT</p>
                <p className="text-white mt-1">Setiap Hari (09:00 - 23:00 WIB)</p>
              </div>
              <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-900">
                <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wide">PENGIRIMAN JOKI</p>
                <p className="text-white mt-1">Instan / Sesuai Antrean</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h4 className="text-lg font-extrabold text-white mb-4 flex items-center gap-2 uppercase tracking-wider">
                <Info className="w-5 h-5 text-blue-400" />
                Kebijakan Transaksi
              </h4>
              <ul className="space-y-3.5 text-sm text-slate-300 leading-relaxed font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">1</span>
                  <span>Transaksi resmi hanya diproses melalui admin WA di nomor resmi kami <span className="font-extrabold text-sky-400">62882006648106</span>.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">2</span>
                  <span>Pastikan memasukkan <span className="font-extrabold text-blue-300">Username Roblox</span> secara lengkap & akurat untuk menghindari salah kirim.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">3</span>
                  <span>Setelah mengklik Pesan, format order otomatis akan disusun. Silakan klik kirim format tersebut langsung ke WhatsApp kami.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 text-center border-t border-[#00d2ff]/10 pt-8 pb-4 text-slate-500 text-xs font-medium">
          {/* Social Media Section */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <a
              href="https://www.instagram.com/sientong.id"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#00d2ff]/5 border border-[#00d2ff]/20 hover:border-[#00d2ff]/60 hover:bg-[#00d2ff]/10 px-4 py-2 rounded-2xl transition-all duration-300 text-slate-300 hover:text-[#00d2ff]"
            >
              <Instagram className="w-4 h-4 text-[#00d2ff]" />
              <span>Instagram @sientong.id</span>
            </a>
            <a
              href="https://www.tiktok.com/@sientong.id"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#00d2ff]/5 border border-[#00d2ff]/20 hover:border-[#00d2ff]/60 hover:bg-[#00d2ff]/10 px-4 py-2 rounded-2xl transition-all duration-300 text-slate-300 hover:text-[#00d2ff]"
            >
              <Share2 className="w-4 h-4 text-[#00d2ff]" />
              <span>TikTok @sientong.id</span>
            </a>
            <a
              href="https://whatsapp.com/channel/0029Vb8UNHf4NVisBt9LY61B"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/20 hover:border-emerald-500/60 hover:bg-emerald-500/10 px-4 py-2 rounded-2xl transition-all duration-300 text-slate-300 hover:text-emerald-400"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Saluran WhatsApp</span>
            </a>
          </div>

          <p>© 2026 TOKO ENTONG — AMAN, CEPAT DAN TERPERCAYA. POWERED BY SIENTONG.ID</p>
          <p className="mt-2 text-[10px] text-slate-600">Created with Love. Perfect for mobile and PC view.</p>
        </footer>

      </div>

      {/* FLOATING ACTION BUTTONS */}
      {/* 1. Floating Help Button (WhatsApp) */}
      <div className="fixed bottom-6 left-6 z-40">
        <a
          href="https://wa.me/62882006648106?text=Halo%20Admin,%20saya%20butuh%20bantuan"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-sm px-4 py-3 rounded-full shadow-[0_4px_20px_rgba(16,185,129,0.4)] hover:shadow-[0_4px_25px_rgba(16,185,129,0.6)] active:scale-95 transition-all duration-300 group"
          title="Butuh Bantuan? Hubungi WhatsApp Admin"
        >
          <div className="relative w-5 h-5 flex items-center justify-center bg-white/20 rounded-full">
            <MessageSquare className="w-3 h-3 text-white group-hover:scale-110 transition-transform" />
          </div>
          <span className="tracking-wide hidden sm:inline">Butuh Bantuan?</span>
          <span className="tracking-wide sm:hidden">Bantuan</span>
        </a>
      </div>

      {/* 2. Floating Cart Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => {
            setCheckoutStep('cart');
            setIsCartOpen(true);
          }}
          className="flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-extrabold text-sm p-4 rounded-full shadow-[0_4px_25px_rgba(59,130,246,0.5)] hover:shadow-[0_4px_30px_rgba(59,130,246,0.7)] active:scale-95 transition-all duration-300 group cursor-pointer"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-3.5 -right-3.5 bg-rose-500 text-white font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900 shadow-md">
                {cartCount}
              </span>
            )}
          </div>
          <span className="hidden sm:inline uppercase tracking-wider text-xs">Keranjangku ({formatRupiah(cartTotal)})</span>
        </button>
      </div>

      {/* TOAST NOTIFICATION CONTAINER */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 border border-blue-500/30 shadow-[0_4px_25px_rgba(59,130,246,0.3)] backdrop-blur-md text-white text-sm font-bold py-3.5 px-6 rounded-2xl flex items-center gap-2.5"
          >
            <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DRAWER MODAL (CART & CHECKOUT FORM) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-[#02040a] z-50 backdrop-blur-xs"
            />

            {/* Sidebar drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#080d1a] border-l border-blue-500/15 z-50 shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-5 border-b border-blue-500/10 flex items-center justify-between bg-[#040811]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-lg tracking-wide uppercase">
                      {checkoutStep === 'cart' ? 'Keranjang Pesanan' : 'Formulir Pembelian'}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">Toko Entong Game Store</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable content area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                
                {/* STEP 1: CART LIST VIEW */}
                {checkoutStep === 'cart' && (
                  <>
                    {cart.length === 0 ? (
                      <div className="py-20 text-center">
                        <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/15 flex items-center justify-center mx-auto mb-4">
                          <ShoppingCart className="w-8 h-8 text-blue-400" />
                        </div>
                        <h4 className="text-base font-bold text-slate-300">Keranjang Masih Kosong</h4>
                        <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-relaxed">
                          Silakan kembali ke daftar harga, pilih kategori, lalu tambahkan item top up favoritmu!
                        </p>
                        <button
                          onClick={() => setIsCartOpen(false)}
                          className="mt-6 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all"
                        >
                          Cari Pricelist
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Daftar Item ({cartCount})</span>
                          <button
                            onClick={clearCart}
                            className="text-xs text-rose-400 hover:text-rose-300 font-extrabold flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Kosongkan</span>
                          </button>
                        </div>

                        {/* List items */}
                        <div className="space-y-3">
                          {cart.map((cartItem) => (
                            <div 
                              key={cartItem.item.id}
                              className="p-4 rounded-2xl bg-slate-950/60 border border-blue-500/10 hover:border-blue-500/25 transition-all flex items-center justify-between gap-4"
                            >
                              <div className="flex-1 min-w-0">
                                <span className="text-[9px] px-1.5 py-0.5 bg-blue-500/10 text-blue-300 rounded-md font-bold uppercase tracking-wider inline-block mb-1">
                                  {cartItem.item.category === 'joko' ? 'JOKI' : 'GIFT GAMEPASS/ROBUX'}
                                </span>
                                <h5 className="font-extrabold text-white text-sm tracking-tight truncate">
                                  {cartItem.item.name}
                                </h5>
                                <p className="text-xs text-slate-400 mt-0.5">
                                  Harga: {formatRupiah(cartItem.item.price)}
                                </p>
                              </div>

                              <div className="flex flex-col items-end gap-2 shrink-0">
                                <span className="font-mono text-sm font-extrabold text-sky-400">
                                  {formatRupiah(cartItem.item.price * cartItem.quantity)}
                                </span>
                                
                                <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                                  <button
                                    onClick={() => updateQuantity(cartItem.item.id, -1)}
                                    className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 flex items-center justify-center font-bold text-xs"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="px-1.5 font-mono font-bold text-xs text-white">
                                    {cartItem.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(cartItem.item.id, 1)}
                                    className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 flex items-center justify-center font-bold text-xs"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Order Summary box */}
                        <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-400/15 space-y-3 mt-6">
                          <h6 className="font-bold text-white text-xs uppercase tracking-wider">Rincian Total</h6>
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>Subtotal Pesanan:</span>
                            <span>{formatRupiah(cartTotal)}</span>
                          </div>
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>Biaya Admin / Layanan:</span>
                            <span className="text-emerald-400 font-bold">Rp 0 (Gratis)</span>
                          </div>
                          <div className="pt-2 border-t border-blue-500/15 flex justify-between items-center text-sm font-extrabold">
                            <span className="text-white">Total Pembayaran:</span>
                            <span className="text-lg text-sky-400 font-mono">{formatRupiah(cartTotal)}</span>
                          </div>
                        </div>

                        {/* Order Warnings & Disclaimers inside Cart */}
                        {hasJoko && (
                          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs flex gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <p>
                              <span className="font-bold">Order Joko Terdeteksi:</span> Layanan Joko butuh login Roblox. Kamu wajib mengisi Username dan Password Roblox di form berikutnya.
                            </p>
                          </div>
                        )}
                        {hasGamepassOrRobux && !hasJoko && (
                          <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs flex gap-2">
                            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                            <p>
                              <span className="font-bold">Order Non-Joki Terdeteksi:</span> Layanan Gamepass/Robux membutuhkan Username Roblox untuk pengiriman, serta nomor WA kamu untuk dikonfirmasi.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}

                {/* STEP 2: DYNAMIC FORM VIEW */}
                {checkoutStep === 'form' && (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-5">
                    <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-900/60 mb-2">
                      <span className="text-xs text-slate-400 block mb-1">Total Transaksi</span>
                      <span className="text-xl font-mono font-extrabold text-sky-400">{formatRupiah(cartTotal)}</span>
                      <span className="text-[10px] text-slate-400 block mt-1">Item dipesan: {cart.map(c => `${c.item.name} (${c.quantity}x)`).join(', ')}</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2">
                      Isi Data Pengiriman & Akun
                    </h4>

                    {/* FIELD: USERNAME ROBLOX (All cases) */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-blue-400" />
                        <span>Username Roblox</span>
                        <span className="text-rose-400 font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        name="usernameRoblox"
                        value={formData.usernameRoblox}
                        onChange={handleInputChange}
                        placeholder="Contoh: EntongGamer99"
                        className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 outline-none transition-all duration-300 ${
                          errors.usernameRoblox 
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                            : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                        }`}
                      />
                      {errors.usernameRoblox ? (
                        <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                          <span>⚠️</span> {errors.usernameRoblox}
                        </p>
                      ) : (
                        <p className="text-[10px] text-slate-500">
                          Pastikan username benar dan huruf besar/kecilnya sesuai.
                        </p>
                      )}
                    </div>

                    {/* CONDITIONAL JOKO FIELDS */}
                    {hasJoko && (
                      <>
                        {/* FIELD: PASSWORD ROBLOX */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                            <Key className="w-3.5 h-3.5 text-blue-400" />
                            <span>Password Roblox</span>
                            <span className="text-rose-400 font-bold">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              name="passwordRoblox"
                              value={formData.passwordRoblox}
                              onChange={handleInputChange}
                              placeholder="Masukkan Password Akun Roblox Anda"
                              className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 pr-12 outline-none transition-all duration-300 ${
                                errors.passwordRoblox 
                                  ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                                  : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                              }`}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                          {errors.passwordRoblox ? (
                            <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                              <span>⚠️</span> {errors.passwordRoblox}
                            </p>
                          ) : (
                            <p className="text-[10px] text-amber-400 font-semibold leading-relaxed">
                              🔒 Aman 100% rahasia dan akan langsung dihapus setelah joki selesai dikerjakan. Silakan matikan verifikasi 2 langkah (2FA) sementara waktu.
                            </p>
                          )}
                        </div>

                        {/* FIELD: UANG SEKARANG DI GAME */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                            <DollarSign className="w-3.5 h-3.5 text-blue-400" />
                            <span>Uang Sekarang di Game</span>
                            <span className="text-rose-400 font-bold">*</span>
                          </label>
                          <input
                            type="text"
                            name="uangSekarang"
                            value={formData.uangSekarang}
                            onChange={handleInputChange}
                            placeholder="Contoh: 50 Juta Cash / 1M Cash CDID"
                            className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 outline-none transition-all duration-300 ${
                              errors.uangSekarang 
                                ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                                : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                            }`}
                          />
                          {errors.uangSekarang ? (
                            <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                              <span>⚠️</span> {errors.uangSekarang}
                            </p>
                          ) : (
                            <p className="text-[10px] text-slate-500">
                              Isi jumlah koin/cash yang sedang kamu miliki di dalam game sekarang.
                            </p>
                          )}
                        </div>
                      </>
                    )}

                    {/* CONDITIONAL GAMEPASS / ROBUX FIELDS */}
                    {hasGamepassOrRobux && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                          <span>Nomor WhatsApp Aktif</span>
                          <span className="text-rose-400 font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          name="noWhatsApp"
                          value={formData.noWhatsApp}
                          onChange={handleInputChange}
                          placeholder="Contoh: 0882006648106"
                          className={`w-full bg-[#050b18] text-sm text-slate-200 border rounded-xl p-3.5 outline-none transition-all duration-300 ${
                            errors.noWhatsApp 
                              ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30' 
                              : 'border-blue-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30'
                          }`}
                        />
                        {errors.noWhatsApp ? (
                          <p className="text-[11px] text-rose-400 font-bold flex items-center gap-1">
                            <span>⚠️</span> {errors.noWhatsApp}
                          </p>
                        ) : (
                          <p className="text-[10px] text-slate-500">
                            Isi nomor WA yang bisa dihubungi admin untuk konfirmasi transaksi.
                          </p>
                        )}
                      </div>
                    )}

                    {/* JOKO MANDATORY CODE DISCLOSURE */}
                    {hasJoko && (
                      <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-400/15 text-xs text-sky-300 flex gap-2">
                        <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <p>
                          ⚠️ Transaksi memuat item <span className="font-extrabold text-white">Joko</span>. Format WhatsApp otomatis akan menyematkan kode rahasia <span className="font-extrabold text-blue-400 text-sm">"Joko Cash"</span> untuk prioritas antrean pengerjaan kilat.
                        </p>
                      </div>
                    )}
                  </form>
                )}

              </div>

              {/* FOOTER ACTION BUTTONS OF DRAWER */}
              <div className="p-5 border-t border-blue-500/10 bg-[#040811]">
                
                {checkoutStep === 'cart' && cart.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-400 font-semibold">Total Belanja:</span>
                      <span className="text-lg font-mono font-extrabold text-sky-400">{formatRupiah(cartTotal)}</span>
                    </div>
                    
                    <button
                      onClick={() => setCheckoutStep('form')}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Lanjut ke Pengisian Formulir</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {checkoutStep === 'form' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep('cart')}
                        className="col-span-1 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 font-extrabold text-xs uppercase tracking-wider transition-all hover:bg-slate-800 cursor-pointer"
                      >
                        Kembali
                      </button>
                      
                      <button
                        type="button"
                        onClick={handleCheckoutSubmit}
                        className="col-span-2 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Kirim Pesanan ke WA</span>
                      </button>
                    </div>

                    <p className="text-[10px] text-center text-slate-500 mt-2">
                      Dengan mengklik tombol, kamu akan dialihkan otomatis ke WA Admin 62882006648106.
                    </p>
                  </div>
                )}

              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* POPUP CEK STOK VIA WA FOR DDS REGULER */}
      <AnimatePresence>
        {isDdsRegulerModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDdsRegulerModalOpen(false)}
              className="absolute inset-0 bg-[#050505] backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-[#0b0f19] border-2 border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(245,158,11,0.15)] text-center overflow-hidden"
            >
              {/* Decorative top warning light */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500" />
              
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                <AlertTriangle className="w-8 h-8 text-amber-400 animate-bounce" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-3">
                Cek Stok Via WA Dulu!
              </h3>
              
              <p className="text-sm text-slate-300 leading-relaxed mb-6 font-medium">
                Stok untuk <span className="text-amber-400 font-extrabold">GP DDS REGULER</span> sangat terbatas dan cepat habis. Harap pastikan stok tersedia ke admin sebelum melanjutkan pesanan agar proses transaksi berjalan lancar!
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href="https://wa.me/62882006648106?text=Halo%20Admin,%20apakah%20stok%20Gamepass%20DDS%20Reguler%20tersedia?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Hubungi Admin WA</span>
                </a>

                <button
                  onClick={() => setIsDdsRegulerModalOpen(false)}
                  className="w-full py-3 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Saya Sudah Cek Stok
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
