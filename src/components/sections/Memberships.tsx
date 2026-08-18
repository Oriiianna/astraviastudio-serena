import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';

const plans = [
  {
    name: 'Básico',
    price: '49',
    period: 'mes',
    desc: 'Para quienes empiezan a explorar.',
    features: [
      { label: '4 clases al mes', included: true },
      { label: 'Acceso a clases grupales', included: true },
      { label: 'App de seguimiento', included: false },
      { label: 'Clases en línea', included: false },
      { label: 'Descuento en talleres', included: false },
      { label: 'Acceso ilimitado', included: false },
    ],
    highlighted: false,
  },
  {
    name: 'Premium',
    price: '89',
    period: 'mes',
    desc: 'El plan más elegido por nuestra comunidad.',
    features: [
      { label: '12 clases al mes', included: true },
      { label: 'Acceso a clases grupales', included: true },
      { label: 'App de seguimiento', included: true },
      { label: 'Clases en línea', included: true },
      { label: 'Descuento en talleres', included: false },
      { label: 'Acceso ilimitado', included: false },
    ],
    highlighted: true,
  },
  {
    name: 'Unlimited',
    price: '129',
    period: 'mes',
    desc: 'Sin límites. Solo tu práctica.',
    features: [
      { label: 'Clases ilimitadas', included: true },
      { label: 'Acceso a clases grupales', included: true },
      { label: 'App de seguimiento', included: true },
      { label: 'Clases en línea', included: true },
      { label: 'Descuento en talleres', included: true },
      { label: 'Acceso ilimitado', included: true },
    ],
    highlighted: false,
  },
];

export default function Memberships() {
  return (
    <section id="membresias" className="py-32 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Inversión en ti</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">
            Elige tu camino
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Todos los planes incluyen acceso al vestuario, taquillas y área de descanso. Sin permanencia mínima.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true, margin: '-80px' }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-[#4a6538] to-[#6B7C5C] text-white shadow-xl shadow-[#4a6538]/30 scale-105'
                  : 'bg-card border border-border'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#C9A84C] text-white text-xs font-medium tracking-widest uppercase px-4 py-1 rounded-full">
                    Más popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className={`font-serif text-2xl font-light mb-2 ${plan.highlighted ? 'text-white' : 'text-foreground'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white/70' : 'text-muted-foreground'}`}>
                  {plan.desc}
                </p>
                <div className="flex items-end gap-1">
                  <span className={`font-serif text-5xl font-light ${plan.highlighted ? 'text-white' : 'text-foreground'}`}>
                    €{plan.price}
                  </span>
                  <span className={`text-sm mb-2 ${plan.highlighted ? 'text-white/60' : 'text-muted-foreground'}`}>
                    /{plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f.label} className="flex items-center gap-3">
                    <span className={`flex-shrink-0 h-5 w-5 rounded-full flex items-center justify-center ${
                      f.included
                        ? plan.highlighted ? 'bg-white/20' : 'bg-primary/15'
                        : 'bg-muted'
                    }`}>
                      {f.included
                        ? <Check className={`h-3 w-3 ${plan.highlighted ? 'text-white' : 'text-primary'}`} />
                        : <Minus className="h-3 w-3 text-muted-foreground" />
                      }
                    </span>
                    <span className={`text-sm ${
                      f.included
                        ? plan.highlighted ? 'text-white' : 'text-foreground'
                        : 'text-muted-foreground'
                    }`}>
                      {f.label}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
                className={`block text-center py-3.5 px-6 rounded-full text-xs font-medium tracking-widest uppercase transition-all duration-200 ${
                  plan.highlighted
                    ? 'bg-white text-[#4a6538] hover:bg-white/90'
                    : 'bg-primary text-primary-foreground hover:opacity-90'
                }`}
              >
                Elegir Plan
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
