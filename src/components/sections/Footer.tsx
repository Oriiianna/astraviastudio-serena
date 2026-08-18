import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube } from 'lucide-react';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.95a8.16 8.16 0 004.77 1.52V7.03a4.85 4.85 0 01-1-.34z" />
    </svg>
  );
}

const socials = [
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: TikTokIcon, href: '#', label: 'TikTok' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
];

const links = [
  { title: 'Estudio', items: [{ label: 'Sobre nosotros', href: '#sobre-nosotros' }, { label: 'Profesores', href: '#profesores' }, { label: 'Galería', href: '#' }, { label: 'Prensa', href: '#' }] },
  { title: 'Práctica', items: [{ label: 'Clases', href: '#clases' }, { label: 'Horarios', href: '#horarios' }, { label: 'Membresías', href: '#membresias' }, { label: 'Eventos', href: '#eventos' }] },
  { title: 'Más', items: [{ label: 'Blog', href: '#blog' }, { label: 'FAQ', href: '#' }, { label: 'Contacto', href: '#contacto' }, { label: 'Trabaja con nosotros', href: '#' }] },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubscribed(true);
  }

  function scrollTo(id: string) {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <footer className="bg-[#1e2b17] text-white/70 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="font-serif text-3xl font-light text-white tracking-[0.2em] uppercase mb-4">Serena</p>
              <p className="text-sm leading-relaxed mb-8 max-w-xs">
                Un espacio para respirar, reconectar y transformar tu bienestar. Madrid desde 2012.
              </p>

              {/* Newsletter */}
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-white/50 mb-3">Newsletter</p>
                {subscribed ? (
                  <p className="text-sm text-[#87A878]">Gracias por suscribirte.</p>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="Tu email"
                      className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#87A878] transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#87A878] text-white text-xs rounded-full hover:bg-[#6B7C5C] transition-colors"
                    >
                      Ok
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>

          {/* Link columns */}
          {links.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (i + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-4">{col.title}</p>
              <ul className="space-y-3">
                {col.items.map(item => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => { if (item.href.startsWith('#')) { e.preventDefault(); scrollTo(item.href); } }}
                      className="text-sm hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">© 2026 Serena Studio. Todos los derechos reservados.</p>

          <div className="flex items-center gap-4">
            {[
              { label: 'Política de privacidad', href: '#' },
              { label: 'Aviso legal', href: '#' },
              { label: 'Cookies', href: '#' },
            ].map(l => (
              <a key={l.label} href={l.href} className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-2 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all duration-200"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
