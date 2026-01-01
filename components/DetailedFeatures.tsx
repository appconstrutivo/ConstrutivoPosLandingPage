'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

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
              {/* Image Placeholder */}
              <div className="lg:w-1/2">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl aspect-video flex items-center justify-center border-2 border-dashed border-gray-300 shadow-lg">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📸</div>
                    <p className="text-gray-500">
                      Espaço para screenshot detalhado
                    </p>
                  </div>
                </div>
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

