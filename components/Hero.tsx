'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Check, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

// Componente separado para lidar com erro de imagem
function DashboardImage() {
  const [imageError, setImageError] = useState(false);
  
  // Opções para especificar a imagem (prioridade):
  // 1. URL externa direta (descomente e cole a URL da imagem)
  // const imageSrc = 'https://sua-url-da-imagem-aqui.com/dashboard.jpg';
  
  // 2. URL externa via variável de ambiente
  const externalImageUrl = process.env.NEXT_PUBLIC_HERO_IMAGE_URL;
  
  // 3. Imagem local na pasta public
  const localImageSrc = '/images/hero/hero-dashboard.jpg';
  
  // Define qual fonte usar (prioridade: direta > env > local)
  const imageSrc = externalImageUrl || localImageSrc;
  
  if (imageError) {
    // Fallback visual caso a imagem não carregue
    return (
      <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
        <div className="text-center p-4">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-gray-500 text-sm mb-2">
            Imagem não encontrada
          </p>
          <p className="text-gray-400 text-xs">
            Adicione em: public/images/hero/hero-dashboard.jpg
          </p>
        </div>
      </div>
    );
  }

  // Use Next.js Image para otimização automática
  return (
    <div className="aspect-video relative rounded-lg overflow-hidden bg-gray-100">
      <Image
        src={imageSrc}
        alt="Dashboard do Construtivo Pós - Gestão completa de pós obra"
        fill
        priority
        className="object-cover rounded-lg"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
        onError={() => setImageError(true)}
        unoptimized={!!externalImageUrl} // Desabilita otimização para URLs externas
      />
    </div>
  );
}

export default function Hero() {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

  const scrollToDemo = () => {
    const element = document.getElementById('video-demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-gray-50 via-white to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {t.hero.headline}
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {t.hero.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href="#pricing"
                className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {t.hero.ctaPrimary}
              </a>
              <button
                onClick={scrollToDemo}
                className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                {t.hero.ctaSecondary}
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-secondary" />
                <span>{t.hero.trust.cancel}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Dashboard Screenshot */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-4 border border-gray-200">
              {/* Screenshot do dashboard */}
              <DashboardImage />
              {/* Overlay decorativo */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

