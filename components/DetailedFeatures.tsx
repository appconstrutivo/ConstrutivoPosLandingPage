'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

// Mapeamento de imagens por índice de seção conforme GUIA_IMAGENS_VIDEOS.md
const featureImages = [
  '/images/features/manutencoes.jpg',        // 0: Controle Completo de Manutenções
  '/images/features/multiplas-obras.jpg',    // 1: Gestão de Múltiplas Obras
  '/images/features/vistorias.jpg',          // 2: Vistorias Completas
  '/images/features/links-moradores.jpg',    // 3: Links Únicos para Moradores
  '/images/features/mobile.jpg',             // 4: Gestão Mobile-First
];

// Componente para renderizar imagem com fallback
function FeatureImage({ src, alt, index }: { src: string; alt: string; index: number }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    // Fallback visual
    return (
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl aspect-video flex items-center justify-center border-2 border-dashed border-gray-300 shadow-lg">
        <div className="text-center">
          <div className="text-6xl mb-4">📸</div>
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
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-200">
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

export default function DetailedFeatures() {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

  return (
    <section id="detailed-features" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.detailedFeatures.title}
          </h2>
        </motion.div>

        <div className="space-y-24">
          {t.detailedFeatures.sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Feature Image */}
              <div className="lg:w-1/2">
                <FeatureImage
                  src={featureImages[index] || '/images/features/placeholder.jpg'}
                  alt={section.title}
                  index={index}
                />
              </div>

              {/* Text Content */}
              <div className="lg:w-1/2">
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  {section.title}
                </h3>
                <div className="flex items-start gap-3 mb-6 p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-lg font-semibold text-gray-900">
                    {section.highlight}
                  </p>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {section.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

