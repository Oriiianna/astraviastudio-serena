import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 3000, suffix: '+', label: 'Alumnos activos', prefix: '' },
  { value: 15, suffix: '', label: 'Profesores certificados', prefix: '' },
  { value: 98, suffix: '%', label: 'Satisfacción', prefix: '' },
  { value: 12, suffix: '', label: 'Años de experiencia', prefix: '' },
];

function Counter({ target, suffix, prefix }: { target: number; suffix: string; prefix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString('es-ES')}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#2C3B28] to-[#4a6538]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
            >
              <div className="font-serif text-5xl md:text-6xl font-light text-white mb-3">
                <Counter target={s.value} suffix={s.suffix} prefix={s.prefix} />
              </div>
              <div className="w-8 h-px bg-[#C9A84C] mx-auto mb-3" />
              <p className="text-sm text-white/60 font-light tracking-wide">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
