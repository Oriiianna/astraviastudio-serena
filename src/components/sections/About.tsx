import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const values = [
  'Práctica auténtica y respetuosa',
  'Clases adaptadas a cada nivel',
  'Comunidad abierta e integradora',
  'Instructores con formación avanzada',
];

export default function About() {
  return (
    <section id="sobre-nosotros" className="py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image area */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: '-80px' }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative h-[520px] rounded-3xl overflow-hidden">
              <img 
                src="/images/yoga-img1.jpg" 
                alt="Yoga practice" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              {/* Floating quote */}
              <div className="absolute bottom-8 left-8 right-8">
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 bg-background border border-border rounded-2xl p-6 shadow-lg w-44">
              <p className="font-serif text-3xl font-light text-primary">12+</p>
              <p className="text-xs text-muted-foreground mt-1 leading-tight">años transformando vidas</p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Nuestra historia</p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground leading-tight mb-6">
              Un refugio en el corazón de la ciudad
            </h2>
            <div className="w-12 h-px bg-accent mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-6">
              Serena Studio nació en 2012 de un deseo sencillo: crear un espacio donde las personas pudieran llegar exactamente como son y salir un poco más cerca de sí mismas. Lo que comenzó como una pequeña sala con doce esterillas se ha convertido en una comunidad vibrante de más de 3.000 practicantes.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Nuestro enfoque combina la tradición del yoga clásico con una sensibilidad contemporánea. Cada clase es una invitación: a respirar, a soltar, a recordar que el bienestar es tu estado natural.
            </p>

            {/* Values */}
            <ul className="space-y-3 mb-10">
              {values.map((v) => (
                <li key={v} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="flex-shrink-0 h-5 w-5 rounded-full bg-primary/15 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </span>
                  {v}
                </li>
              ))}
            </ul>

            <a
              href="#contacto"
              onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-primary hover:text-primary/70 transition-colors border-b border-primary/30 pb-1"
            >
              Comienza tu práctica
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
