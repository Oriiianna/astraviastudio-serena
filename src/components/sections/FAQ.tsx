import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: '¿Necesito experiencia previa para apuntarme?',
    answer: 'En absoluto. Todas nuestras clases para principiantes están diseñadas para personas que jamás han pisado una esterilla. Comenzamos desde los fundamentos, sin presión y sin juicio. Lo único que necesitas es llegar.',
  },
  {
    question: '¿Qué debo llevar a mi primera clase?',
    answer: 'Ropa cómoda que permita el movimiento. Nosotros proporcionamos esterillas, bloques, correas y mantas. Si tienes tu propia esterilla, puedes traerla. Una botella de agua y ganas de disfrutar.',
  },
  {
    question: '¿Puedo cancelar mi membresía en cualquier momento?',
    answer: 'Sí. Todos nuestros planes son sin permanencia. Puedes cancelar con un preaviso de 15 días antes de tu siguiente ciclo de facturación. Sin cargos adicionales ni complicaciones.',
  },
  {
    question: '¿Tenéis clases en línea?',
    answer: 'Los planes Premium y Unlimited incluyen acceso a nuestro catálogo de clases grabadas y a sesiones en directo por streaming. Practicar desde casa o de viaje es igual de válido.',
  },
  {
    question: '¿El estudio tiene aparcamiento?',
    answer: 'Disponemos de plazas de aparcamiento para bicicletas en el edificio. Para coche, hay zona de estacionamiento regulado en las calles adyacentes. También estamos a 5 minutos a pie del metro.',
  },
  {
    question: '¿Ofrecéis descuentos para estudiantes o desempleados?',
    answer: 'Sí. Tenemos una tarifa social para estudiantes universitarios y personas en situación de desempleo. Contáctanos directamente y lo gestionamos con discreción y sin burocracia.',
  },
];

export default function FAQ() {
  return (
    <section className="py-32 px-6 bg-background">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">Preguntas frecuentes</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">Lo que quieres saber</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border rounded-xl px-6 data-[state=open]:bg-muted/30 transition-colors"
              >
                <AccordionTrigger className="font-serif text-base font-medium text-foreground py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sm text-muted-foreground mb-4">¿Tienes otra pregunta?</p>
          <a
            href="#contacto"
            onClick={(e) => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="inline-flex items-center px-6 py-3 text-xs font-medium tracking-widest uppercase bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity"
          >
            Contáctanos
          </a>
        </motion.div>
      </div>
    </section>
  );
}
