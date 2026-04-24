import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-sand rounded-xl mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <button className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 shadow-lg">
          <Plus className="w-5 h-5 text-neutral-900" />
        </button>
      </div>
      <div className="space-y-1">
        <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">
          {product.category}
        </span>
        <h3 className="text-lg font-sans font-medium">{product.name}</h3>
        <p className="text-neutral-500 font-mono text-sm tracking-tighter">{product.price}</p>
      </div>
    </motion.div>
  );
}

export default function ProductCollection({ products }: { products: Product[] }) {
  return (
    <section className="py-24 px-6 lg:px-24 bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
         <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-neutral-400 block mb-4">New Arrivals</span>
            <h2 className="text-4xl lg:text-5xl">The Riviera Collection</h2>
         </div>
         <a href="#" className="text-xs uppercase tracking-widest font-semibold border-b border-neutral-300 pb-2 hover:border-neutral-900 transition-colors">
            View All Pieces
         </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
