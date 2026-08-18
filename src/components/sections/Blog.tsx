import { motion } from 'framer-motion';

const posts = [
  {
    date: '18 Julio 2026',
    category: 'Práctica',
    title: 'Por qué la respiración es la técnica más poderosa del yoga',
    excerpt: 'El pranayama no es accesorio. Es el corazón de la práctica. Exploramos cinco técnicas que puedes integrar hoy en tu rutina diaria.',
    image: '/images/blog/blog-1.jpg',
  },
  {
    date: '5 Julio 2026',
    category: 'Bienestar',
    title: '¿Cómo el yoga regula el sistema nervioso autónomo?',
    excerpt: 'La ciencia detrás de por qué te sientes diferente después de una buena clase. Más calma, más claridad, más capacidad de respuesta ante el estrés.',
    image: '/images/blog/blog-2.jpg',
  },
  {
    date: '22 Junio 2026',
    category: 'Estilo de vida',
    title: 'Cinco hábitos mañaneros de nuestros profesores',
    excerpt: 'De Valentina a Marco, cada uno tiene su ritual de mañana. Todos comparten una cosa: el silencio antes de empezar el día.',
    image: '/images/blog/blog-3.jpg',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Reflexiones</p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
              Del estudio a tu vida
            </h2>
          </div>
          <a href="#" className="text-xs font-medium tracking-widest uppercase text-primary border-b border-primary/30 pb-0.5 flex-shrink-0">
            Ver todos los artículos
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true, margin: '-80px' }}
              className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Cover */}
              <div className="h-44 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                  <span className="h-1 w-1 rounded-full bg-border" />
                  <span className="text-xs font-medium text-primary uppercase tracking-wider">{post.category}</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground leading-snug mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
