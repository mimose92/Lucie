import { Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-sand py-20 px-6 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-20">
        <div className="lg:col-span-1">
          <a href="/" className="font-display text-2xl tracking-tighter mb-8 block font-bold">
            VILLA MONACO
          </a>
          <p className="text-neutral-500 text-sm leading-relaxed max-w-xs mb-8">
            Exquisite jewelry crafted with the روح of the Mediterranean. Inspired by the effortless elegance of the French Riviera.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-all"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-all"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-all"><Facebook className="w-4 h-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-sans font-bold text-[11px] uppercase tracking-widest mb-8 text-neutral-900">Collections</h4>
          <ul className="space-y-4 text-sm text-neutral-500">
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Ete Indien</a></li>
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Météorites</a></li>
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Soleil d'Or</a></li>
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Lumière Bleue</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans font-bold text-[11px] uppercase tracking-widest mb-8 text-neutral-900">Support</h4>
          <ul className="space-y-4 text-sm text-neutral-500">
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Size Guide</a></li>
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Care Instructions</a></li>
            <li><a href="#" className="hover:text-neutral-900 transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
           <h4 className="font-sans font-bold text-[11px] uppercase tracking-widest mb-8 text-neutral-900">Newsletter</h4>
           <p className="text-neutral-500 text-sm mb-6">Join the Villa Monaco world for exclusive updates.</p>
           <div className="relative">
              <input 
                 type="email" 
                 placeholder="your@email.com" 
                 className="w-full bg-white border-none py-4 px-6 rounded-full text-sm focus:ring-2 focus:ring-brand-orange transition-all outline-none"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-neutral-900 text-white px-6 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-neutral-800 transition-all">
                 Join
              </button>
           </div>
        </div>
      </div>

      <div className="pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-neutral-400">
        <p>© 2026 Villa Monaco Jewelry. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-neutral-900 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-neutral-900 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
