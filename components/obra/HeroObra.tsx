'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Check, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const DASHBOARD_IMAGE = '/images/screenshots/dashboard-cons.obra.jpg';

function DashboardImage() {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="aspect-video bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 rounded-lg flex items-center justify-center">
        <div className="text-center p-6">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-gray-600 font-medium">Dashboard em tempo real</p>
          <p className="text-gray-500 text-sm">Receitas x despesas • Medições • Centros de custo</p>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video relative rounded-lg overflow-hidden bg-gray-100">
      <Image
        src={DASHBOARD_IMAGE}
        alt="Dashboard Construtivo Obra - Receitas x despesas, medições e centros de custo"
        fill
        priority
        className="object-cover rounded-lg"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
        onError={() => setImageError(true)}
      />
    </div>
  );
}

export default function HeroObra() {
  const { language, mounted } = useLanguage();

  if (!mounted) return null;

  const t = getTranslations(language);
  const obra = t.obra;
  if (!obra) return null;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-gray-50 via-white to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {obra.hero.headline}
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {obra.hero.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href="#pricing"
                className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {obra.hero.ctaPrimary}
              </a>
              <button
                onClick={() => scrollToSection('features')}
                className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                {obra.hero.ctaSecondary}
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-secondary" />
                <span>{obra.hero.trust.cancel}</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-4 border border-gray-200 overflow-hidden">
              <DashboardImage />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
