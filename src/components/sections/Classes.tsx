import { motion } from 'framer-motion';
import { Clock, BarChart2 } from 'lucide-react';

const classes = [
  {
    name: 'Yoga Flow',
    duration: '75 min',
    level: 'Todos los niveles',
    schedule: 'Lun · Mié · Vie — 07:30',
    desc: 'Una práctica fluida que encadena posturas con la respiración, creando movimiento meditativo y calor interno.',
    image: '/images/classes/class-2.jpg',
  },
  {
    name: 'Hatha',
    duration: '60 min',
    level: 'Principiante',
    schedule: 'Mar · Jue — 09:00',
    desc: 'La base de toda práctica. Posturas estáticas, respiración consciente y fundamentos sólidos para el camino.',
    image: '/images/classes/class-3.jpg',
  },
  {
    name: 'Vinyasa',
    duration: '60 min',
    level: 'Intermedio',
    schedule: 'Lun · Mié · Sáb — 18:30',
    desc: 'Secuencias dinámicas coordinadas con el aliento. Creatividad, energía y presencia en cada transición.',
    image: '/images/classes/class-4.jpg',
  },
  {
    name: 'Power Yoga',
    duration: '50 min',
    level: 'Avanzado',
    schedule: 'Mar · Jue · Sáb — 07:00',
    desc: 'Alta intensidad, fuerza profunda y resistencia mental. Para quienes buscan desafiar sus límites con intención.',
    image: '/images/classes/class-5.jpg',
  },
  {
    name: 'Meditación',
    duration: '45 min',
    level: 'Todos los niveles',
    schedule: 'Mié · Vie — 20:00',
    desc: 'Silencio guiado, técnicas de mindfulness y pranayama para cultivar una mente serena y un corazón abierto.',
    image: '/images/classes/class-6.jpg',
  },
  {
    name: 'Yoga Suave',
    duration: '60 min',
    level: 'Principiante',
    schedule: 'Lun · Mié · Vie — 10:00',
    desc: 'Posturas gentiles, estiramientos profundos y relajación total. La puerta de entrada perfecta al mundo del yoga.',
    image: '/images/classes/class-7.jpg',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Classes() {
  return (
    <section id="clases" className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Nuestras clases</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">
            Una práctica para cada momento
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Desde la quietud del Hatha hasta el fuego del Power Yoga, cada clase es una oportunidad de encontrarte.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {classes.map((c) => (
            <motion.div
              key={c.name}
              variants={item}
              className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image header */}
              <div className="h-40 relative overflow-hidden">
                <img 
                  src={c.image} 
                  alt={c.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-5">
                  <h3 className="font-serif text-2xl font-light text-white">{c.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> {c.duration}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <BarChart2 className="h-3.5 w-3.5" /> {c.level}
                  </span>
                </div>
                <p className="text-xs text-primary font-medium tracking-wider uppercase mb-3">{c.schedule}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{c.desc}</p>
                <a
                  href="#contacto"
                  onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="inline-flex items-center text-xs font-medium tracking-widest uppercase text-primary border-b border-primary/30 pb-0.5 hover:border-primary transition-colors"
                >
                  Reservar
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
