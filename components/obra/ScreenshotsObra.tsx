'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

const SCREENSHOTS = [
  { key: 'medicoes', src: '/images/screenshots/medicoes.jpg' },
  { key: 'relatorio', src: '/images/screenshots/relatorio.jpg' },
  { key: 'orcamento', src: '/images/screenshots/orcamento.jpg' },
] as const;

function ScreenshotCard({
  src,
  alt,
  title,
  description,
  index,
}: {
  src: string;
  alt: string;
  title: string;
  description: string;
  index: number;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-200 w-full max-w-4xl mx-auto"
    >
      <div className="aspect-[4/3] sm:aspect-[5/3] relative bg-gray-100">
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
            <p className="text-gray-500 text-sm font-medium">{title}</p>
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 896px"
            onError={() => setImageError(true)}
          />
        )}
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

export default function ScreenshotsObra() {
  const { language, mounted } = useLanguage();

  if (!mounted) return null;

  const t = getTranslations(language);
  const obra = t.obra;
  const screenshots = obra?.screenshots;
  if (!screenshots?.title || !screenshots?.items) return null;

  return (
    <section id="screenshots" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            {screenshots.title}
          </h2>
          {screenshots.subtitle && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {screenshots.subtitle}
            </p>
          )}
        </motion.div>

        <div className="flex flex-col gap-10 sm:gap-12">
          {SCREENSHOTS.map(({ key, src }, index) => {
            const item = (screenshots.items as Record<string, { title: string; description: string; alt: string }>)[key];
            if (!item) return null;
            return (
              <ScreenshotCard
                key={key}
                src={src}
                alt={item.alt}
                title={item.title}
                description={item.description}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
