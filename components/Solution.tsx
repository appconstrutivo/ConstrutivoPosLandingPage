'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

// Mapeamento de imagens de screenshots por índice de step conforme GUIA_IMAGENS_VIDEOS.md
// Os screenshots estão em /images/screenshots/ conforme o guia
const solutionScreenshots = [
  '/images/screenshots/conf-obra.jpg',          // 0: Configure suas obras e comece
  '/images/screenshots/vistoria-detalhe.jpg',   // 1: Realize vistorias completas
  '/images/screenshots/laudo.jpg',              // 2: Gere laudos e entregue chaves
  '/images/screenshots/manutencao-lista.jpg',   // 3: Controle manutenções e ocorrências
  '/images/screenshots/dashboard.jpg',          // 4: Gerencie tudo em um só lugar
  '/images/screenshots/permissoes.jpg',         // 5: Trabalhe em equipe com permissões
];

// Componente para renderizar screenshot com fallback
function SolutionScreenshot({ src, alt, index }: { src: string; alt: string; index: number }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    // Fallback visual
    return (
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl aspect-video flex items-center justify-center border-2 border-dashed border-gray-300">
        <div className="text-center">
          <div className="text-4xl mb-2">📸</div>
          <p className="text-gray-500 text-sm">
            Imagem não encontrada
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Adicione: {src.replace('/images/', 'public/images/')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-200">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
        onError={() => setImageError(true)}
      />
    </div>
  );
}

export default function Solution() {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

  return (
    <section id="solution" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.solution.title}
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-secondary" />

          <div className="space-y-12 lg:space-y-0">
            {t.solution.steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="lg:w-5/12 bg-white rounded-xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-xl">{index + 1}</span>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Screenshot Image */}
                <div className="lg:w-5/12">
                  <SolutionScreenshot
                    src={solutionScreenshots[index] || '/images/screenshots/dashboard.jpg'}
                    alt={step.title}
                    index={index}
                  />
                </div>

                {/* Arrow (mobile) */}
                {index < t.solution.steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

