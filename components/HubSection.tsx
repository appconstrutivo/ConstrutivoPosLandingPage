'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Building2, ClipboardCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HubSection() {
  const { language, mounted } = useLanguage();

  if (!mounted) return null;

  const t = getTranslations(language);
  const hub = t.hub;
  if (!hub) return null;

  return (
    <section className="min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-br from-gray-50 via-white to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          className="text-center text-xl sm:text-2xl lg:text-3xl text-gray-700 font-medium max-w-3xl mx-auto mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {hub.tagline}
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Link
              href="/obra"
              className="block h-full p-8 lg:p-10 rounded-2xl bg-white border-2 border-gray-200 hover:border-primary/40 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Building2 className="w-7 h-7" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                  {hub.obra.title}
                </h2>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {hub.obra.summary}
              </p>
              <span className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                {hub.obra.cta}
                <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/pos"
              className="block h-full p-8 lg:p-10 rounded-2xl bg-white border-2 border-gray-200 hover:border-secondary/40 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <ClipboardCheck className="w-7 h-7" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                  {hub.pos.title}
                </h2>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {hub.pos.summary}
              </p>
              <span className="inline-flex items-center gap-2 text-secondary font-semibold group-hover:gap-3 transition-all">
                {hub.pos.cta}
                <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
