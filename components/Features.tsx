'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import {
  ClipboardList,
  Wrench,
  Key,
  Building2,
  CheckSquare,
  FileText,
  PenTool,
  Users,
  Link as LinkIcon,
  Smartphone,
} from 'lucide-react';
import { motion } from 'framer-motion';

const icons = [
  ClipboardList, // Gestão de Vistorias
  Wrench, // Controle de Manutenção
  Key, // Entregas de Chaves
  Building2, // Múltiplas Obras
  CheckSquare, // Checklist
  FileText, // Laudos
  PenTool, // Assinatura Digital
  Users, // Gestão de Clientes
  LinkIcon, // Links Únicos
  Smartphone, // Mobile
];

export default function Features() {
  const { language, mounted } = useLanguage();

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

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
            {t.features.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.features.subtitle}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {t.features.items.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

