import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Laura Fernández',
    role: 'Practicante desde 2020',
    text: 'Entrar en Serena es como quitarte el peso del mundo. He probado muchos estudios, pero ninguno tiene esta calidad humana. Los profesores te ven, te conocen, te acompañan.',
    initials: 'LF',
    gradient: 'from-[#87A878] to-[#6B7C5C]',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Practicante desde 2019',
    text: 'Llegué con dolor crónico de espalda y sin esperanza. Tres meses con Andrés y empecé a sentirme libre de nuevo. El yoga terapéutico aquí es de otra dimensión.',
    initials: 'CM',
    gradient: 'from-[#C9A84C] to-[#87A878]',
  },
  {
    name: 'Ana Villanueva',
    role: 'Practicante desde 2021',
    text: 'Las clases de meditación con Marco cambiaron mi relación con la ansiedad. Aprendí a respirar de verdad. Suena simple, pero transforma absolutamente todo.',
    initials: 'AV',
    gradient: 'from-[#6B7C5C] to-[#4a6538]',
  },
  {
    name: 'Javier Santos',
    role: 'Practicante desde 2022',
    text: 'El ambiente es lo que más valoro. Sin competencia, sin juicio. Solo personas que quieren estar mejor. Vengo tres veces por semana y es el mejor dinero que gasto.',
    initials: 'JS',
    gradient: 'from-[#E8DDD0] to-[#C4B49A]',
  },
  {
    name: 'Marta Ruiz',
    role: 'Practicante desde 2023',
    text: 'Empecé con Yoga Suave sin saber nada y ahora hago Vinyasa. Sofía tiene una manera de enseñar que hace que todo parezca posible. Este estudio es mi segunda casa.',
    initials: 'MR',
    gradient: 'from-[#87A878] to-[#C9A84C]',
  },
];

function Stars() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="h-4 w-4 fill-[#C9A84C]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  function startAutoplay() {
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 4000);
  }

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(intervalRef.current);
  }, []);

  function goTo(idx: number) {
    clearInterval(intervalRef.current);
    setCurrent(idx);
    startAutoplay();
  }

  return (
    <section className="py-32 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Testimonios</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
            Lo que dice nuestra comunidad
          </h2>
        </motion.div>

        <div className="relative">
          {/* Cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="w-full flex-shrink-0 px-4">
                  <div className="bg-card border border-border rounded-2xl p-10 text-center max-w-2xl mx-auto">
                    {/* Avatar */}
                    <div className={`mx-auto mb-6 h-16 w-16 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center`}>
                      <span className="font-serif text-xl font-light text-white">{t.initials}</span>
                    </div>
                    <Stars />
                    <blockquote className="font-serif text-xl font-light italic text-foreground leading-relaxed mb-6">
                      "{t.text}"
                    </blockquote>
                    <p className="font-medium text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => goTo((current - 1 + testimonials.length) % testimonials.length)}
              className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-primary' : 'w-1.5 bg-border'}`}
              />
            ))}
            <button
              onClick={() => goTo((current + 1) % testimonials.length)}
              className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
