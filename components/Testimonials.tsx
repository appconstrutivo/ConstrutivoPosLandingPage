'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

// Dados de exemplo - substitua por dados reais quando disponíveis
const testimonials = [
  {
    name: 'Marcelo Guimarães',
    role: 'Gerente de Obras',
    company: 'Marte Engenharia',
    text: 'O Construtivo Pós transformou nossa gestão de manutenção pós entrega da obra. Era uma loucura receber mensagens via whatsapp, e-mail e telefone.',
    rating: 5,
  },
  {
    name: 'Maria Santos',
    role: 'Coordenadora de Qualidade',
    company: 'Aspas Construções',
    text: 'A facilidade de uso e os laudos automáticos fizeram toda a diferença, chega de pilhas de papel e custos com relatórios físicos. Recomendo para qualquer construtora que busca profissionalismo.',
    rating: 5,
  },
  {
    name: 'Carlos Oliveira',
    role: 'Diretor de Operações',
    company: 'Smart Engenharia',
    text: 'Sistema completo e confiável. A equipe adorou usar o sistema, vistoria de entrega ágil, gerenciamento demanutenção organizado. Excelente investimento!',
    rating: 5,
  },
];

export default function Testimonials() {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.testimonials.title}
          </h2>
          <p className="text-xl text-gray-600">
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-200 relative"
            >
              <Quote className="w-12 h-12 text-primary/20 absolute top-4 right-4" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating || 5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 leading-relaxed relative z-10">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-gray-600 text-sm">{testimonial.role}</p>
                <p className="text-primary font-medium text-sm">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

