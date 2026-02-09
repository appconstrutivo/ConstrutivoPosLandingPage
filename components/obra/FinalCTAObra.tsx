'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FinalCTAObra() {
  const { language, mounted } = useLanguage();

  if (!mounted) return null;

  const t = getTranslations(language);
  const obra = t.obra;
  if (!obra?.finalCTA) return null;

  const { title, subtitle, ctaPrimary, ctaSecondary, guarantee7Days, noFidelity } = obra.finalCTA;

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-white to-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="#pricing"
              className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl"
            >
              {ctaPrimary}
            </a>
            <a
              href="#contact"
              className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/5 transition-all"
            >
              {ctaSecondary}
            </a>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm text-gray-600">
            <div className="flex items-center justify-center gap-2">
              <Check className="w-5 h-5 text-secondary" />
              <span>{guarantee7Days}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Check className="w-5 h-5 text-secondary" />
              <span>{noFidelity}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
