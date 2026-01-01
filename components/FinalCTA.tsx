'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="final-cta" className="py-20 bg-gradient-to-br from-primary via-primary-dark to-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto text-white"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            {t.finalCTA.title}
          </h2>
          <p className="text-xl mb-10 text-white/90">
            {t.finalCTA.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="https://app.construtivopos.com.br/criar-conta"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              {t.finalCTA.ctaPrimary}
              <ArrowRight className="w-5 h-5" />
            </a>
            <button
              onClick={scrollToContact}
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all"
            >
              {t.finalCTA.ctaSecondary}
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-white/80 text-sm">
            <Check className="w-5 h-5" />
            <span>{t.finalCTA.guarantee}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

