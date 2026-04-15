
import React from 'react';
import { Product } from '../types';
import { Plus, Info, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="group bg-[#0f172a]/30 backdrop-blur-md border border-white/5 rounded-[2rem] overflow-hidden hover:border-cyan-500/30 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col hover:-translate-y-2">
      <div className="relative aspect-square overflow-hidden bg-black/40 p-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {product.isNew && (
          <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-cyan-500/10 backdrop-blur-md border border-cyan-500/20 text-cyan-400 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.15em] shadow-lg">
            <Star className="w-3 h-3 fill-cyan-400" /> Baru
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
           <button className="bg-white/10 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-white hover:text-black transition-all flex items-center gap-2">
             <Info className="w-3.5 h-3.5" /> Detail Produk
           </button>
        </div>
      </div>

      <div className="p-7 flex-1 flex flex-col">
        <div className="mb-3">
          <span className="text-cyan-400 text-[9px] font-black uppercase tracking-[0.2em] bg-cyan-500/5 border border-cyan-500/10 px-3 py-1 rounded-lg">
            {product.category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1 tracking-tight mb-2">
          {product.name}
        </h3>
        <p className="text-slate-400 text-sm line-clamp-2 flex-1 font-light leading-relaxed mb-6">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-slate-600 text-[10px] font-bold tracking-wider line-through decoration-cyan-500/30">{formatIDR(product.price * 1.15)}</span>
            <span className="text-2xl font-black text-white tracking-tighter">{formatIDR(product.price)}</span>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-cyan-600 hover:bg-cyan-500 text-white w-12 h-12 rounded-2xl transition-all active:scale-90 flex items-center justify-center shadow-lg shadow-cyan-900/30 group/btn"
          >
            <Plus className="w-6 h-6 group-hover/btn:rotate-90 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
