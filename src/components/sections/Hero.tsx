import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  function scrollDown() {
    document.getElementById('beneficios')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e2b17] via-[#344c27] to-[#4a6538]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

      {/* Decorative organic shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#87A878]/20 blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#C9A84C]/10 blur-3xl -translate-x-1/3 translate-y-1/3" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-xs font-medium uppercase text-[#87A878] tracking-[0.3em] mb-8"
        >
          Estudio de Yoga — Madrid
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] mb-8"
        >
          Encuentra el equilibrio
          <br />
          <em className="italic font-light">entre cuerpo y mente.</em>
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="w-16 h-px bg-[#C9A84C] mx-auto mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-base md:text-lg text-white/70 max-w-xl mx-auto leading-relaxed mb-12"
        >
          Un espacio creado para respirar, reconectar y transformar tu bienestar.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contacto"
            onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="inline-flex items-center justify-center px-8 py-4 text-xs font-medium tracking-widest uppercase bg-[#87A878] text-white rounded-full hover:bg-[#6B7C5C] transition-all duration-300 hover:shadow-lg hover:shadow-[#87A878]/30"
          >
            Reservar Clase
          </a>
          <a
            href="#sobre-nosotros"
            onClick={(e) => { e.preventDefault(); document.getElementById('sobre-nosotros')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="inline-flex items-center justify-center px-8 py-4 text-xs font-medium tracking-widest uppercase border border-white/30 text-white rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Conocer el Estudio
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Explorar</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
