'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Linkedin, Instagram, Youtube, Facebook, Heart } from 'lucide-react';
import Link from 'next/link';

type Product = 'pos' | 'obra';

export default function Footer({ product = 'pos' }: { product?: Product }) {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);
  const isObra = product === 'obra';
  const productDesc = isObra
    ? (t.obra?.meta?.description ?? 'Sistema completo em nuvem para gestão e controle de obras. Orçamento SINAPI, medições, compras e dashboard em tempo real.')
    : 'Sistema completo para gerenciar vistorias de entrega, manutenções, ocorrências e muito mais. Digitalize seus processos e ganhe tempo, organização e profissionalismo.';

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-white mb-4">
              {isObra ? (
                <>Construtivo <span className="text-accent">Obra</span></>
              ) : (
                <>Construtivo <span className="text-secondary">Pós</span></>
              )}
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              {productDesc}
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label={t.footer.social.linkedin}
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label={t.footer.social.instagram}
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label={t.footer.social.youtube}
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label={t.footer.social.facebook}
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.links.product.title}</h3>
            <ul className="space-y-3">
              {t.footer.links.product.items.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('features')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.links.company.title}</h3>
            <ul className="space-y-3">
              {t.footer.links.company.items.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('about')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.links.legal.title}</h3>
            <ul className="space-y-3 mb-8">
              {t.footer.links.legal.items.map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <h3 className="text-white font-semibold mb-4">{t.footer.links.support.title}</h3>
            <ul className="space-y-3">
              {t.footer.links.support.items.map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            {t.footer.copyright}
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            {t.footer.madeWith} <Heart className="w-4 h-4 text-red-500 fill-current" /> {t.footer.in}
          </p>
        </div>
      </div>
    </footer>
  );
}

