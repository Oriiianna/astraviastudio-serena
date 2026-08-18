import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const teachers = [
  {
    name: 'Valentina Morales',
    specialty: 'Vinyasa · Meditación',
    bio: 'Formada en Mysore, India, Valentina trae la profundidad de la tradición Ashtanga con la fluidez del Vinyasa contemporáneo. Doce años en la esterilla, ocho años enseñando.',
    image: '/images/teachers/teacher-1.jpg',
  },
  {
    name: 'Andrés Castellano',
    specialty: 'Hatha · Yoga Terapéutico',
    bio: 'Fisioterapeuta y profesor de yoga, Andrés especializa en práctica terapéutica para lesiones y recuperación. Su clase es un refugio de precisión y cuidado.',
    image: '/images/teachers/teacher-2.jpg',
  },
  {
    name: 'Sofía Chen',
    specialty: 'Power Yoga · Yin',
    bio: 'La dualidad define la práctica de Sofía: la intensidad del Power Yoga y la entrega profunda del Yin. Cada clase es un viaje completo de principio a fin.',
    image: '/images/teachers/teacher-3.jpg',
  },
  {
    name: 'Marco Benedetti',
    specialty: 'Meditación · Pranayama',
    bio: 'Marco estudió durante tres años en monasterios del Himalaya. Su especialidad es la respiración y la meditación guiada, herramientas que transforma el sistema nervioso.',
    image: '/images/teachers/teacher-4.jpg',
  },
];

export default function Teachers() {
  return (
    <section id="profesores" className="py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Nuestro equipo</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
            Guías en tu camino
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-80px' }}
              className="group text-center"
            >
              {/* Circular avatar */}
              <div className="relative mx-auto mb-6 h-44 w-44">
                <div className="h-full w-full rounded-full overflow-hidden group-hover:shadow-xl transition-shadow duration-300">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Decorative ring */}
                <div className="absolute inset-0 rounded-full border border-border group-hover:border-primary/30 transition-colors duration-300 scale-110" />
              </div>

              <h3 className="font-serif text-xl font-medium text-foreground mb-1">{t.name}</h3>
              <p className="text-xs font-medium tracking-widest uppercase text-primary mb-3">{t.specialty}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{t.bio}</p>

              {/* Social */}
              <div className="flex justify-center">
                <a href="#" className="p-2 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200">
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
