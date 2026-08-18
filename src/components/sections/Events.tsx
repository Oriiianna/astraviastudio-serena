import { motion } from 'framer-motion';
import { CalendarDays, MapPin, Users } from 'lucide-react';

const events = [
  {
    type: 'Retiro',
    title: 'Retiro de Verano en Sierra Nevada',
    date: '14–17 Agosto 2026',
    location: 'Sierra Nevada, Granada',
    capacity: '12 personas',
    desc: 'Cuatro días de práctica intensiva, meditación al amanecer, silencio elegido y reconexión profunda en plena naturaleza. Alojamiento en casa rural incluido.',
    image: '/images/events/event-retreat.jpg',
  },
  {
    type: 'Workshop',
    title: 'Workshop: Respiración y Sistema Nervioso',
    date: '9 Agosto 2026',
    location: 'Serena Studio — Madrid',
    capacity: '20 personas',
    desc: 'Una mañana de tres horas para explorar las técnicas de pranayama que regulan el sistema nervioso autónomo. Teoría, práctica y herramientas para llevarte a casa.',
    image: '/images/events/event-workshop.jpg',
  },
  {
    type: 'Meditación Grupal',
    title: 'Luna Llena — Meditación y Sonido',
    date: '29 Julio 2026',
    location: 'Serena Studio — Madrid',
    capacity: '25 personas',
    desc: 'Una sesión especial de meditación guiada con cuencos de cristal en luna llena. Soltar lo que ya no sirve. Espacio de apertura para todos los niveles.',
    image: '/images/events/event-meditation.jpg',
  },
];

export default function Events() {
  return (
    <section id="eventos" className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Próximamente</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
            Retiros, workshops y más
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((ev, i) => (
            <motion.div
              key={ev.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true, margin: '-80px' }}
              className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Header image */}
              <div className="h-36 relative flex items-start p-5 overflow-hidden">
                <img 
                  src={ev.image} 
                  alt={ev.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="relative bg-primary text-white text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full">
                  {ev.type}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl font-medium text-foreground mb-4 leading-tight">{ev.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                    {ev.date}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                    {ev.location}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                    Aforo: {ev.capacity}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{ev.desc}</p>
                <a
                  href="#contacto"
                  onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="inline-flex items-center text-xs font-medium tracking-widest uppercase text-primary border-b border-primary/30 pb-0.5 hover:border-primary transition-colors"
                >
                  Reservar plaza
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
