import { motion } from "motion/react";
import { Code2, Palette, Cpu } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Diseño Liquid Glass",
    description: "Interfaces translúcidas con refracción de luz dinámica y desenfoque avanzado que elevan la percepción de tu marca.",
  },
  {
    icon: Cpu,
    title: "Ingeniería de Vanguardia",
    description: "Arquitectura moderna, animaciones fluidas a 60fps y rendimiento optimizado sin comprometer la estética.",
  },
  {
    icon: Code2,
    title: "Desarrollo a Medida",
    description: "Soluciones digitales únicas, construidas desde cero para reflejar la exclusividad de tu negocio.",
  }
];

export function Services() {
  return (
    <section id="servicios" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Nuestros <span className="text-gradient">Pilares</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#334155] max-w-2xl mx-auto text-lg font-light"
          >
            Combinamos arte visual con tecnología de punta para crear ecosistemas digitales que no solo se ven, se sienten.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="liquid-glass liquid-glass-hover rounded-3xl p-8 flex flex-col h-full"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-8">
                <service.icon className="w-6 h-6 text-[#0f172a]" />
              </div>
              <h3 className="text-2xl font-display font-medium mb-4 titanium-text-gradient">{service.title}</h3>
              <p className="text-[#334155] leading-relaxed font-light flex-grow">
                {service.description}
              </p>
              
              <div className="mt-8 pt-6 border-t border-white/10">
                <button className="text-sm font-medium text-[#0f172a] flex items-center gap-2 group">
                  <span>Saber más</span>
                  <motion.span 
                    className="inline-block"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    →
                  </motion.span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
