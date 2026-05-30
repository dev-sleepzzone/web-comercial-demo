import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass mb-8"
          >
            <Sparkles className="w-4 h-4 text-indigo-300" />
            <span className="text-xs font-medium tracking-wider uppercase text-[#334155]">
              El futuro del diseño digital
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter leading-[1.1] mb-6"
          >
            Realidad <br />
            <span className="text-gradient">Líquida.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-[#334155] max-w-xl mb-10 leading-relaxed font-light"
          >
            Transformamos la esencia de tu marca en una experiencia digital inmersiva. 
            Donde la ingeniería de vanguardia se encuentra con el arte visual.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-[#0f172a] font-semibold hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2">
              <span>Descubrir Aura</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full liquid-glass liquid-glass-hover font-medium text-[#0f172a] flex items-center justify-center">
              Ver Portfolio
            </button>
          </motion.div>
        </div>

        {/* Visual Content (Glass Card Showcase) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="relative z-10 w-full aspect-square md:aspect-[4/3] lg:aspect-square perspective-1000"
        >
          <div className="absolute inset-0 liquid-glass rounded-3xl p-8 flex flex-col justify-between overflow-hidden group">
            {/* Inner decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-400/30 transition-colors duration-700" />
            
            <div className="relative z-10 flex justify-between items-start">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md">
                <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
              </div>
              <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-widest uppercase">
                Premium
              </div>
            </div>

            <div className="relative z-10 space-y-4">
              <div className="h-2 w-1/3 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-white"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, delay: 1, ease: "circOut" }}
                />
              </div>
              <h3 className="text-3xl font-display font-medium">Experiencia<br/>Sin Límites</h3>
              <p className="text-sm text-[#334155] max-w-xs">
                Interfaces que fluyen y reaccionan a cada interacción con precisión milimétrica.
              </p>
            </div>
            
            {/* Floating abstract shape inside the card */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="absolute right-8 bottom-8 w-32 h-32 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/20 backdrop-blur-md shadow-2xl"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
