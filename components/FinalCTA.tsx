'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

// Componente para exibir o badge de garantia
function GuaranteeBadge() {
  const [imageError, setImageError] = useState(false);
  
  // Opções para especificar a imagem (prioridade):
  // 1. URL externa direta (descomente e cole a URL da imagem)
  // const imageSrc = 'https://sua-url-da-imagem-aqui.com/guarantee-7-days.png';
  
  // 2. URL externa via variável de ambiente
  const externalImageUrl = process.env.NEXT_PUBLIC_GUARANTEE_IMAGE_URL;
  
  // 3. Imagem local na pasta public
  const localImageSrc = '/images/guarantee/guarantee-7-days.png';
  
  // Define qual fonte usar (prioridade: direta > env > local)
  const imageSrc = externalImageUrl || localImageSrc;
  
  if (imageError) {
    // Fallback visual caso a imagem não carregue
    return (
      <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/30">
        <div className="text-center p-2">
          <div className="text-2xl sm:text-3xl font-bold text-white mb-1">7</div>
          <div className="text-xs sm:text-sm text-white/90 font-semibold">DIAS</div>
          <div className="text-[10px] sm:text-xs text-white/80 mt-1">GARANTIA</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-32 h-32 sm:w-40 sm:h-40">
      <Image
        src={imageSrc}
        alt="Garantia de cancelamento grátis em 7 dias"
        fill
        className="object-contain"
        sizes="(max-width: 640px) 128px, 160px"
        onError={() => setImageError(true)}
        unoptimized={!!externalImageUrl}
      />
    </div>
  );
}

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
              href="#pricing"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              {t.finalCTA.ctaPrimary}
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/5521976610890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all"
            >
              {t.finalCTA.ctaSecondary}
            </a>
          </div>

          {/* Garantia de 7 dias */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center mb-6"
          >
            <GuaranteeBadge />
            <p className="mt-4 text-white/90 text-sm sm:text-base max-w-md">
              {t.finalCTA.guarantee7Days}
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-2 text-white/80 text-sm">
            <Check className="w-5 h-5" />
            <span>{t.finalCTA.noFidelity}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

