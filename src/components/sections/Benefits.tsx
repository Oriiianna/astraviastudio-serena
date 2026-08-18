import { motion } from 'framer-motion';
import { Wind, Zap, Heart, Smile, Home, Award } from 'lucide-react';

const benefits = [
  { icon: Wind, title: 'Reduce el estrés', desc: 'Técnicas de respiración y meditación que calman el sistema nervioso y restauran la paz interior.' },
  { icon: Zap, title: 'Mejora la flexibilidad', desc: 'Posturas progresivas diseñadas para ampliar el rango de movimiento de forma segura y efectiva.' },
  { icon: Heart, title: 'Fortalece cuerpo y mente', desc: 'Una práctica equilibrada que desarrolla fuerza física y resiliencia mental al mismo tiempo.' },
  { icon: Smile, title: 'Conecta contigo', desc: 'Un espacio para el autoconocimiento, la introspección y la reconexión con tu esencia más profunda.' },
  { icon: Home, title: 'Ambiente cálido', desc: 'Estudios diseñados con materiales naturales, luz cuidada y una energía que invita a soltar.' },
  { icon: Award, title: 'Profesores certificados', desc: 'Instructores con formación internacional y años de práctica dedicada, aquí para guiarte con intención.' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Benefits() {
  return (
    <section id="beneficios" className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Por qué elegirnos</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
            Una práctica para toda la vida
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((b) => (
            <motion.div
              key={b.title}
              variants={item}
              className="group p-8 rounded-2xl border border-border bg-card hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-3">{b.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
