import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function CinematicBanner({ image }: { image: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className="h-[70vh] lg:h-[80vh] w-full overflow-hidden relative">
      <motion.div style={{ y }} className="absolute -top-[20%] left-0 w-full h-[140%]">
        <img 
          src={image} 
          alt="Cinematic Banner" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-neutral-900/10 flex items-center justify-center">
         <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center px-6"
         >
            <h2 className="text-white text-3xl md:text-5xl font-display italic tracking-tight">
               Crafted for the Modern Muse
            </h2>
         </motion.div>
      </div>
    </div>
  );
}
