
import React from 'react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onSearch: (term: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onSearch }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const logoUrl = "https://i.pinimg.com/736x/3c/07/40/3c0740017fa1c2ca4b529179ef1ffb08.jpg";

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 cursor-pointer group">
            <img 
              src={logoUrl} 
              alt="ALVVRYTECH Logo" 
              className="w-12 h-12 object-cover rounded-xl border border-cyan-500/30 group-hover:border-cyan-400 transition-all shadow-lg shadow-cyan-500/10"
            />
            <span className="text-2xl font-extrabold tracking-tighter text-white hidden xs:block">
              ALVVRY<span className="text-cyan-400">TECH</span>
            </span>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
              <input
                type="text"
                placeholder="Cari hardware..."
                onChange={(e) => onSearch(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder:text-slate-500"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-slate-300 hover:text-white font-medium transition-colors">Belanja</a>
            <a href="#" className="text-slate-300 hover:text-white font-medium transition-colors">Panduan Rakit</a>
            <button 
              onClick={onCartClick}
              className="relative p-2 text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-900 text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <button 
              onClick={onCartClick}
              className="relative p-2 text-slate-300"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-900 text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-4">
          <input
            type="text"
            placeholder="Cari hardware..."
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg py-2 px-4"
          />
          <div className="flex flex-col gap-4">
            <a href="#" className="text-slate-300 font-medium">Belanja</a>
            <a href="#" className="text-slate-300 font-medium">Panduan Rakit</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
