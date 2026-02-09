'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import {
  BarChart3,
  Calculator,
  FileCheck,
  ShoppingCart,
  Wallet,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';

const icons = [BarChart3, Calculator, FileCheck, ShoppingCart, Wallet, Sparkles];

export default function FeaturesObra() {
  const { language, mounted } = useLanguage();

  if (!mounted) return null;

  const t = getTranslations(language);
  const obra = t.obra;
  if (!obra?.features) return null;

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {obra.features.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {obra.features.subtitle}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {obra.features.items.map((item, index) => {
            const Icon = icons[index] ?? BarChart3;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-200"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
