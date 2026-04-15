
import React from 'react';
import { X, ShoppingBag, Trash2, ChevronRight, ChevronLeft, CreditCard } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-slate-900 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 sticky top-0 backdrop-blur">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Rakit PC-mu <span className="text-slate-500 font-normal">({items.length} item)</span></h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-slate-800 p-8 rounded-full">
                <ShoppingBag className="w-16 h-16 text-slate-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Keranjang masih kosong</h3>
                <p className="text-slate-400 mt-2">Sepertinya perakitanmu belum dimulai.</p>
              </div>
              <button 
                onClick={onClose}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-full font-bold transition-all"
              >
                Mulai Belanja
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-24 h-24 bg-slate-800 rounded-xl overflow-hidden flex-shrink-0 border border-slate-700">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{item.name}</h4>
                    <p className="text-cyan-500 font-bold">{formatIDR(item.price)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-slate-800 rounded-lg p-1 border border-slate-700">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 hover:text-white text-slate-400 disabled:opacity-20"
                        disabled={item.quantity <= 1}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 hover:text-white text-slate-400"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-slate-500 hover:text-rose-500 transition-colors p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-slate-800 bg-slate-900/80 backdrop-blur space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-slate-400 text-sm">
                <span>Subtotal</span>
                <span>{formatIDR(total)}</span>
              </div>
              <div className="flex justify-between text-slate-400 text-sm">
                <span>Pengiriman</span>
                <span className="text-emerald-400">GRATIS</span>
              </div>
              <div className="flex justify-between text-white text-xl font-bold pt-2 border-t border-slate-800">
                <span>Total</span>
                <span>{formatIDR(total)}</span>
              </div>
            </div>
            <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
              <CreditCard className="w-5 h-5" />
              Bayar Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
