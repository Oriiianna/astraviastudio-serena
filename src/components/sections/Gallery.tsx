import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';

const images = [
  { image: '/images/gallery/gallery-1.jpg', label: 'spacio de silencio', aspect: 'tall' },
  { image: '/images/gallery/gallery-2.jpg', label: 'Meditación grupal', aspect: 'wide' },
  { image: '/images/gallery/gallery-3.jpg', label: 'Vista del estudio', aspect: 'normal' },
  { image: '/images/gallery/gallery-4.jpg', label: 'Clase de Power Yoga', aspect: 'tall' },
  { image: '/images/gallery/gallery-5.jpg', label: 'Experiencia en clases', aspect: 'normal' },
  { image: '/images/gallery/gallery-6.jpg', label: 'Momentos de yoga', aspect: 'wide' },
];


export default function Gallery() {
  const [selected, setSelected] = useState<typeof images[number] | null>(null);

  return (
    <section className="py-32 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">El espacio</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Galería</h2>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="break-inside-avoid"
            >
              <div
                onClick={() => setSelected(img)}
                className={`relative cursor-pointer rounded-xl overflow-hidden group ${
                  img.aspect === 'tall' ? 'h-72' : img.aspect === 'wide' ? 'h-48' : 'h-56'
                }`}
              >
                <img 
                  src={img.image} 
                  alt={img.label} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-medium">{img.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden border-0 bg-transparent shadow-2xl">
          <button
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          {selected && (
            <div className="relative w-full h-96 rounded-lg overflow-hidden">
              <img 
                src={selected.image} 
                alt={selected.label} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <p className="text-white font-serif text-xl">{selected.label}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
