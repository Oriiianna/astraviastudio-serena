import { useState } from 'react';
import { motion } from 'framer-motion';

type ClassEntry = {
  time: string;
  name: string;
  teacher: string;
  level: string;
  duration: string;
  day: string;
};

const schedule: ClassEntry[] = [
  { day: 'Lunes', time: '07:30', name: 'Yoga Flow', teacher: 'Valentina', level: 'Todos', duration: '75 min' },
  { day: 'Lunes', time: '10:00', name: 'Yoga Suave', teacher: 'Sofía', level: 'Principiante', duration: '60 min' },
  { day: 'Lunes', time: '18:30', name: 'Vinyasa', teacher: 'Valentina', level: 'Intermedio', duration: '60 min' },
  { day: 'Martes', time: '07:00', name: 'Power Yoga', teacher: 'Sofía', level: 'Avanzado', duration: '50 min' },
  { day: 'Martes', time: '09:00', name: 'Hatha', teacher: 'Andrés', level: 'Principiante', duration: '60 min' },
  { day: 'Martes', time: '20:00', name: 'Meditación', teacher: 'Marco', level: 'Todos', duration: '45 min' },
  { day: 'Miércoles', time: '07:30', name: 'Yoga Flow', teacher: 'Valentina', level: 'Todos', duration: '75 min' },
  { day: 'Miércoles', time: '10:00', name: 'Yoga Suave', teacher: 'Andrés', level: 'Principiante', duration: '60 min' },
  { day: 'Miércoles', time: '18:30', name: 'Vinyasa', teacher: 'Sofía', level: 'Intermedio', duration: '60 min' },
  { day: 'Miércoles', time: '20:00', name: 'Meditación', teacher: 'Marco', level: 'Todos', duration: '45 min' },
  { day: 'Jueves', time: '07:00', name: 'Power Yoga', teacher: 'Sofía', level: 'Avanzado', duration: '50 min' },
  { day: 'Jueves', time: '09:00', name: 'Hatha', teacher: 'Andrés', level: 'Principiante', duration: '60 min' },
  { day: 'Viernes', time: '07:30', name: 'Yoga Flow', teacher: 'Valentina', level: 'Todos', duration: '75 min' },
  { day: 'Viernes', time: '10:00', name: 'Yoga Suave', teacher: 'Sofía', level: 'Principiante', duration: '60 min' },
  { day: 'Viernes', time: '20:00', name: 'Meditación', teacher: 'Marco', level: 'Todos', duration: '45 min' },
  { day: 'Sábado', time: '07:00', name: 'Power Yoga', teacher: 'Sofía', level: 'Avanzado', duration: '50 min' },
  { day: 'Sábado', time: '09:30', name: 'Vinyasa', teacher: 'Valentina', level: 'Intermedio', duration: '60 min' },
  { day: 'Sábado', time: '11:00', name: 'Yoga Suave', teacher: 'Andrés', level: 'Principiante', duration: '60 min' },
];

const days = ['Todos', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const levelColors: Record<string, string> = {
  'Todos': 'bg-primary/10 text-primary',
  'Principiante': 'bg-[#87A878]/15 text-[#4a6538] dark:text-[#87A878]',
  'Intermedio': 'bg-[#C9A84C]/15 text-[#8B6914] dark:text-[#C9A84C]',
  'Avanzado': 'bg-[#6B7C5C]/15 text-[#4a6538] dark:text-[#87A878]',
};

export default function Schedule() {
  const [activeDay, setActiveDay] = useState('Todos');

  const filtered = activeDay === 'Todos' ? schedule : schedule.filter(c => c.day === activeDay);

  return (
    <section id="horarios" className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Semana a semana</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Horarios</h2>
        </motion.div>

        {/* Day filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-4 py-2 text-xs font-medium tracking-widest uppercase rounded-full transition-all duration-200 ${
                activeDay === day
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {day}
            </button>
          ))}
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="overflow-x-auto rounded-2xl border border-border"
        >
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                {['Día', 'Hora', 'Clase', 'Profesor', 'Nivel', 'Duración', ''].map((h) => (
                  <th key={h} className="px-6 py-4 text-left text-xs font-medium tracking-wider uppercase text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((c, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{c.day}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground font-medium">{c.time}</td>
                  <td className="px-6 py-4">
                    <span className="font-serif text-base text-foreground">{c.name}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{c.teacher}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${levelColors[c.level] || ''}`}>
                      {c.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{c.duration}</td>
                  <td className="px-6 py-4">
                    <a
                      href="#contacto"
                      onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      Reservar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
