'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { Building2, Layers, BarChart3, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

const icons = [Building2, Layers, BarChart3, Wallet];

export default function BenefitsObra() {
  const { language, mounted } = useLanguage();

  if (!mounted) return null;

  const t = getTranslations(language);
  const obra = t.obra;
  if (!obra?.benefits) return null;

  return (
    <section id="benefits" className="py-20 bg-gradient-to-br from-primary/5 via-white to-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {obra.benefits.title}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {obra.benefits.items.map((item, index) => {
            const Icon = icons[index] ?? Building2;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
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
