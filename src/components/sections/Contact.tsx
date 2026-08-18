import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const classes = [
  'Yoga Flow', 'Hatha', 'Vinyasa', 'Power Yoga', 'Meditación', 'Yoga Suave', 'Retiro / Workshop',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', clase: '', mensaje: '' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Reserva tu clase</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
            Comienza hoy
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-sm">
            La primera clase es siempre la más importante. Cuéntanos qué buscas y te ayudamos a encontrar tu práctica.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="bg-card border border-border rounded-2xl p-12 text-center">
                <div className="mb-4 text-4xl">✓</div>
                <h3 className="font-serif text-2xl font-light text-foreground mb-2">Mensaje enviado</h3>
                <p className="text-muted-foreground text-sm">Nos pondremos en contacto contigo en menos de 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground tracking-wider uppercase mb-2">Nombre</label>
                    <input
                      type="text"
                      required
                      value={form.nombre}
                      onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground tracking-wider uppercase mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground tracking-wider uppercase mb-2">Teléfono</label>
                    <input
                      type="tel"
                      value={form.telefono}
                      onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="+34 600 000 000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground tracking-wider uppercase mb-2">Clase de interés</label>
                    <select
                      value={form.clase}
                      onChange={e => setForm(f => ({ ...f, clase: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    >
                      <option value="">Seleccionar...</option>
                      {classes.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground tracking-wider uppercase mb-2">Mensaje</label>
                  <textarea
                    rows={4}
                    value={form.mensaje}
                    onChange={e => setForm(f => ({ ...f, mensaje: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    placeholder="Cuéntanos qué buscas, si tienes alguna lesión o cualquier duda..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-primary text-primary-foreground text-xs font-medium tracking-widest uppercase rounded-full hover:opacity-90 transition-opacity"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </motion.div>

          {/* Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-5">
              {[
                { Icon: MapPin, label: 'Ubicación', text: 'Calle del Bienestar, 42\n28001 Madrid, España' },
                { Icon: Phone, label: 'Teléfono', text: '+34 910 123 456' },
                { Icon: Mail, label: 'Email', text: 'hola@serenastudio.es' },
                { Icon: Clock, label: 'Horario', text: 'Lunes–Viernes: 07:00–22:00\nSábado–Domingo: 09:00–14:00' },
              ].map(({ Icon, label, text }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex-shrink-0 h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-muted-foreground mb-0.5">{label}</p>
                    <p className="text-sm text-foreground whitespace-pre-line">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="h-52 rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-[#87A878]/20 to-[#6B7C5C]/20 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-primary/50" />
                <p className="text-sm">Calle del Bienestar, 42</p>
                <p className="text-xs">Madrid, España</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
