import { motion } from 'motion/react';

interface EditorialProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  reverse?: boolean;
}

export default function EditorialSection({ title, subtitle, description, image, reverse }: EditorialProps) {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-24">
      <div className={`grid lg:grid-cols-2 gap-16 lg:gap-32 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        <motion.div 
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className={reverse ? 'lg:order-2' : ''}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-neutral-400 block mb-6">
            {subtitle}
          </span>
          <h2 className="text-4xl lg:text-5xl mb-8 leading-tight">
            {title}
          </h2>
          <p className="text-neutral-500 font-sans leading-relaxed text-lg mb-12 max-w-lg">
            {description}
          </p>
          <a 
            href="#" 
            className="text-xs uppercase tracking-widest font-semibold border-b border-neutral-300 pb-2 hover:border-neutral-900 transition-colors"
          >
            Discover More
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className={`relative aspect-[4/5] overflow-hidden rounded-2xl cinematic-shadow ${reverse ? 'lg:order-1' : ''}`}
        >
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
}
