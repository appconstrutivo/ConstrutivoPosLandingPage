'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Linkedin, Instagram, Youtube, Facebook, Heart } from 'lucide-react';
import Link from 'next/link';

export default function FooterHub() {
  const { language, mounted } = useLanguage();

  if (!mounted) return null;

  const t = getTranslations(language);

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="text-2xl font-bold text-white">
            Construtivo
          </div>
          <div className="flex gap-6">
            <Link
              href="/obra"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Construtivo Obra
            </Link>
            <Link
              href="/pos"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Construtivo Pós
            </Link>
          </div>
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
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2024 Construtivo. Todos os direitos reservados.</p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            {t.footer.madeWith} <Heart className="w-4 h-4 text-red-500 fill-current" /> {t.footer.in}
          </p>
        </div>
      </div>
    </footer>
  );
}
