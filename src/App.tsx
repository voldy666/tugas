
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AIConsultant from './components/AIConsultant';
import LoadingScreen from './components/LoadingScreen';
import { PRODUCTS } from './constants';
import { Product, CartItem, Category } from './types';
import { Rocket, ShieldCheck, Zap, Laptop, Filter } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Semua'>('Semua');
  const [isAppLoading, setIsAppLoading] = useState(true);
  const logoUrl = "https://i.pinimg.com/736x/3c/07/40/3c0740017fa1c2ca4b529179ef1ffb08.jpg";

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  if (isAppLoading) {
    return <LoadingScreen onFinished={() => setIsAppLoading(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] relative animate-in fade-in duration-1000 overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-900/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-purple-900/10 blur-[120px] rounded-full"></div>
      </div>

      <Navbar 
        cartCount={cart.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
      />

      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center bg-transparent py-24 sm:py-32">
          {/* Subtle Grid Overlay for Hero */}
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                <Rocket className="w-4 h-4" /> Mendukung Rakitan Masa Depan
              </div>
              <h1 className="text-6xl sm:text-8xl font-extrabold text-white tracking-tighter mb-8 leading-none">
                BUILD <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">LEGENDARY</span> PERFORMANCE.
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed font-light">
                ALVVRYTECH menyediakan komponen kelas atas untuk gamer, kreator, dan antusias. Rasakan kedalaman teknologi premium dengan kurasi hardware terbaik kami.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                   onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                   className="px-10 py-5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-cyan-900/40 transition-all hover:-translate-y-1 relative overflow-hidden group"
                >
                  <span className="relative z-10">Jelajahi Hardware</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                </button>
                <button className="px-10 py-5 bg-slate-900/50 backdrop-blur-md hover:bg-slate-800 text-white rounded-2xl font-bold text-lg transition-all border border-slate-800/50">
                  Konfigurator Kustom
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights with sophisticated cards */}
        <section className="bg-black/40 backdrop-blur-sm py-16 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { icon: ShieldCheck, title: "Garansi Plus", desc: "Cakupan perlindungan 5 tahun" },
                { icon: Zap, title: "Pengiriman Cepat", desc: "Tiba esok hari di seluruh Indonesia" },
                { icon: Rocket, title: "Cek Kompatibilitas", desc: "Set hardware terverifikasi AI" },
                { icon: Laptop, title: "Dukungan Rakit", desc: "Bantuan teknis ahli 24/7" }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col gap-4 group cursor-default">
                  <div className="bg-[#0f172a]/50 p-4 w-fit rounded-2xl border border-white/5 group-hover:border-cyan-500/50 transition-all group-hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]">
                    <feature.icon className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1 tracking-tight">{feature.title}</h4>
                    <p className="text-slate-500 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Shop Section with Deep Black background */}
        <section id="shop" className="py-32 relative bg-transparent">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-xl">
                <div className="w-12 h-1 bg-cyan-500 mb-6"></div>
                <h2 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase">Inventaris <span className="text-cyan-400">Elite</span></h2>
                <p className="text-slate-400 text-lg">Temukan hardware paling kuat di dunia. Setiap komponen dipilih untuk estetika hitam yang bersih dan performa tanpa kompromi.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="bg-slate-900/50 backdrop-blur-md p-1.5 rounded-2xl flex border border-white/5">
                  {['Semua', ...Object.values(Category)].slice(0, 5).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat as any)}
                      className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                        selectedCategory === cat 
                          ? 'bg-cyan-600 text-white shadow-xl shadow-cyan-900/30 scale-105' 
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                  <button className="px-4 py-2 text-slate-400 hover:text-white rounded-xl flex items-center gap-2 border-l border-white/5 ml-1">
                    <Filter className="w-4 h-4" /> Filter
                  </button>
                </div>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                ))}
              </div>
            ) : (
              <div className="py-32 text-center bg-slate-900/20 backdrop-blur-xl rounded-[3rem] border border-dashed border-white/5">
                <div className="bg-slate-800/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                   <Filter className="w-8 h-8 text-slate-600" />
                </div>
                <p className="text-slate-400 text-xl font-medium">Komponen tidak ditemukan.</p>
                <button onClick={() => { setSearchQuery(''); setSelectedCategory('Semua'); }} className="mt-4 text-cyan-400 font-bold hover:text-cyan-300 transition-colors uppercase tracking-widest text-xs">
                  Atur ulang filter
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-black relative py-24 border-t border-white/5 overflow-hidden">
        {/* Footer Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30"></div>
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-cyan-900/5 blur-[100px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex items-center gap-4 group">
                <img 
                  src={logoUrl} 
                  alt="ALVVRYTECH Logo" 
                  className="w-14 h-14 object-cover rounded-2xl border border-white/10 shadow-2xl shadow-cyan-500/20 group-hover:scale-110 transition-transform"
                />
                <span className="text-3xl font-black tracking-tighter text-white">
                  ALVVRY<span className="text-cyan-400">TECH</span>
                </span>
              </div>
              <p className="text-slate-500 text-base leading-relaxed font-light">
                Pengecer terkemuka untuk komponen PC premium. Kami mendefinisikan ulang standar perakitan komputer melalui hardware terbaik dan AI konsultan yang cerdas.
              </p>
            </div>
            <div>
              <h5 className="text-white font-extrabold mb-8 uppercase tracking-widest text-sm">Hardware</h5>
              <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Semua Produk</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">PC Rakitan</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Edisi Khusus</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Aksesoris</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-extrabold mb-8 uppercase tracking-widest text-sm">Bantuan</h5>
              <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Lacak Pesanan</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Garansi & Retur</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Kontak Ahli</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-extrabold mb-8 uppercase tracking-widest text-sm">Join the Elite</h5>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">Dapatkan pembaruan stok komponen langka dan berita hardware terbaru.</p>
              <div className="flex flex-col gap-3">
                <input type="email" placeholder="Email Anda" className="bg-[#0f172a]/50 border border-white/5 rounded-xl px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white placeholder:text-slate-600" />
                <button className="bg-white text-black hover:bg-cyan-400 hover:text-white px-5 py-3 rounded-xl font-black text-sm transition-all uppercase tracking-widest">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-600 text-xs font-medium uppercase tracking-[0.2em]">© 2024 ALVVRYTECH Hardware • Built for enthusiasts</p>
            <div className="flex gap-8">
              <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest hover:text-slate-400 cursor-pointer transition-colors">Terms</span>
              <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest hover:text-slate-400 cursor-pointer transition-colors">Privacy</span>
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      <AIConsultant />
    </div>
  );
};

export default App;
