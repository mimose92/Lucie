import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[100vh] w-full overflow-hidden flex items-center justify-center">
      {/* Background with Riviera vibes */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "linear" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Jewelry Hero"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      <div className="relative z-10 text-center px-6">
        <motion.span 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="inline-block font-mono text-[11px] uppercase tracking-[0.4em] text-white/90 mb-6"
        >
          Mediterranean Riviera Craftsmanship
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-white text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] mb-10 max-w-5xl mx-auto"
        >
          Elegance is an <br />
          <span className="italic">Everlasting Sparkle</span>
        </motion.h1>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.8 }}
        >
          <a 
            href="#" 
            className="group inline-flex items-center gap-3 bg-white text-neutral-900 px-8 py-4 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-neutral-100 transition-all transform hover:scale-105"
          >
            Explore Collections
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
         <span className="text-white/60 text-[10px] uppercase tracking-widest vertical-rl rotate-180">Scroll</span>
         <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
            <motion.div 
               animate={{ y: [0, 48] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
         </div>
      </motion.div>
    </section>
  );
}
