'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { getCaktoCheckoutUrl, getSuccessCallbackUrl } from '@/lib/cakto';
import { Check, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Pricing() {
  const { language, mounted } = useLanguage();
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  if (!mounted) {
    return null;
  }

  const t = getTranslations(language);

  // Função para redirecionar para checkout da Cakto
  const handleAssinar = (quantidadeObras: number, planId: string, event?: React.MouseEvent) => {
    try {
      // Ativar loading para este plano específico
      setLoading(prev => ({ ...prev, [planId]: true }));

      // Verificar se está em modo de teste (pressionar Shift + Clique ou variável de ambiente)
      const isTestMode = event?.shiftKey || 
                        process.env.NEXT_PUBLIC_TEST_MODE === 'true' ||
                        localStorage.getItem('cakto_test_mode') === 'true';
      
      if (isTestMode) {
        // Modo de teste: redirecionar para página de teste
        const testUrl = `/payment/test?plan_id=${planId}&quantidade_obras=${quantidadeObras}`;
        window.location.href = testUrl;
        return;
      }

      // Obter URL de checkout da Cakto para este plano
      const checkoutUrl = getCaktoCheckoutUrl(planId);

      if (!checkoutUrl) {
        console.error(`URL de checkout da Cakto não configurada para o plano: ${planId}`);
        alert(
          'Erro de configuração: A URL de checkout da Cakto não está configurada para este plano. ' +
          'Por favor, configure a variável de ambiente correspondente no arquivo .env.local e reinicie o servidor.'
        );
        setLoading(prev => ({ ...prev, [planId]: false }));
        return;
      }

      // Salvar informações do plano no localStorage para recuperar após o pagamento
      // Isso é necessário porque a Cakto pode não retornar esses dados na URL de callback
      localStorage.setItem('cakto_plan_id', planId);
      localStorage.setItem('cakto_quantidade_obras', quantidadeObras.toString());

      // Redirecionar diretamente para checkout da Cakto
      // A URL de retorno deve ser configurada na plataforma Cakto
      window.location.href = checkoutUrl;
    } catch (error) {
      console.error('Erro ao processar checkout:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      alert(`Erro ao processar sua solicitação: ${errorMessage}. Por favor, tente novamente.`);
      setLoading(prev => ({ ...prev, [planId]: false }));
    }
  };

  // Função auxiliar para extrair quantidade de obras do ID do plano
  const getQuantidadeObras = (planId: string): number => {
    // Mapeamento de IDs para quantidade de obras
    const planMapping: Record<string, number> = {
      'one-works': 1,
      'two-works': 2,
      'three-works': 3,
      'four-works': 4,
      'five-works': 5,
      'six-works': 6,
    };
    
    // Se encontrar no mapeamento, retorna o valor
    if (planMapping[planId]) {
      return planMapping[planId];
    }
    
    // Fallback: tenta extrair número do ID
    const match = planId.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.pricing.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.pricing.subtitle}
          </p>
        </motion.div>

        {/* Alerta de Promoção */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-2 border-accent rounded-xl p-4 md:p-6 shadow-lg animate-pulse-soft">
            <div className="text-center">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                {t.pricing.promoAlert.title}
              </h3>
              <p className="text-base md:text-lg text-gray-700 mb-2 font-semibold">
                {t.pricing.promoAlert.description}
              </p>
              <p className="text-sm md:text-base text-gray-600">
                {t.pricing.promoAlert.sold} • {t.pricing.promoAlert.remaining}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {t.pricing.plans.map((plan, index) => {
            const quantidadeObras = getQuantidadeObras(plan.id);
            const isLoading = loading[plan.id] || false;
            const isEnterprise = plan.id === 'enterprise' || plan.price.toLowerCase().includes('consulta') || plan.price.toLowerCase().includes('contact');
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border-2 ${
                  plan.popular
                    ? 'border-primary scale-105 lg:scale-110'
                    : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {t.pricing.popular}
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-600 ml-2">{plan.period}</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {isEnterprise ? (
                  <a
                    href="#contact"
                    className={`block w-full text-center py-4 px-6 rounded-lg font-semibold transition-all ${
                      plan.popular
                        ? 'bg-primary text-white hover:bg-primary-dark'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {plan.cta}
                  </a>
                ) : (
                  <button
                    onClick={(e) => handleAssinar(quantidadeObras, plan.id, e)}
                    disabled={isLoading}
                    title="Pressione Shift + Clique para modo de teste"
                    className={`w-full text-center py-4 px-6 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-primary text-white hover:bg-primary-dark disabled:opacity-70 disabled:cursor-not-allowed'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200 disabled:opacity-70 disabled:cursor-not-allowed'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processando...</span>
                      </>
                    ) : (
                      plan.cta
                    )}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

