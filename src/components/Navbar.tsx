import { motion } from 'motion/react';
import { Search, ShoppingBag, User, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass-nav h-20 flex items-center px-6 lg:px-12 justify-between"
    >
      <div className="flex items-center gap-6 lg:gap-10">
        <button className="lg:hidden p-2 -ml-2" id="nav-mobile-menu">
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium text-neutral-600">
          <a href="#" className="hover:text-neutral-950 transition-colors">Jewelry</a>
          <a href="#" className="hover:text-neutral-950 transition-colors">Collections</a>
          <a href="#" className="hover:text-neutral-950 transition-colors">Gift Guide</a>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2">
        <a href="/" className="font-display text-2xl lg:text-3xl tracking-tighter hover:opacity-70 transition-opacity">
          VILLA MONACO
        </a>
      </div>

      <div className="flex items-center gap-4 lg:gap-6">
        <button className="p-2 hover:opacity-60 transition-opacity" id="nav-search">
          <Search className="w-5 h-5 font-light" />
        </button>
        <button className="hidden lg:block p-2 hover:opacity-60 transition-opacity" id="nav-account">
          <User className="w-5 h-5" />
        </button>
        <button className="p-2 relative hover:opacity-60 transition-opacity" id="nav-cart">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brand-orange rounded-full"></span>
        </button>
      </div>
    </motion.nav>
  );
}
