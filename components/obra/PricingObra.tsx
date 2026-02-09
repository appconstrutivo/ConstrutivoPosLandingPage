'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { getTranslations } from '@/lib/i18n';
import { getCaktoObraCheckoutUrl, getObraPlanId } from '@/lib/cakto';
import { Check, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useMemo, useEffect } from 'react';

/** Formata valor em reais (BRL). */
function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Rótulo da opção no select: "1 Obra", "02 Obra", "10 Obra", etc. */
function formatObraOptionSuffix(quantity: number, unitObra: string): string {
  const num = quantity === 1 ? '1' : quantity < 10 ? `0${quantity}` : String(quantity);
  return `${num} ${unitObra}`;
}

export default function PricingObra() {
  const { language, mounted } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const t = getTranslations(language);
  const obra = t.obra;
  const planOptions = obra?.pricing?.planOptions;
  const hasPlanOptions = Array.isArray(planOptions) && planOptions.length > 0;
  const max = hasPlanOptions ? 0 : Math.min(Math.max(1, obra?.pricing?.maxObras ?? 30), 99);
  const legacyOptions = useMemo(() => Array.from({ length: max }, (_, i) => i + 1), [max]);

  useEffect(() => {
    if (hasPlanOptions && planOptions && planOptions.every((o) => o.quantity !== quantity)) {
      setQuantity(planOptions[0].quantity);
    }
  }, [hasPlanOptions, quantity, planOptions]);

  if (!mounted) return null;
  if (!obra?.pricing?.plans?.length) return null;

  const { title, subtitle, plans, basePrice, pricePerObra, quantityLabel, period, descriptionSingle, descriptionMultiple, planNamePersonalized, optionLabelPrefix, highlightBadge, optionHighlightLabel } = obra.pricing;
  const plan = plans[0];
  const quantityUnitOne = obra.pricing.quantityUnitOne ?? 'obra';
  const quantityUnitMany = obra.pricing.quantityUnitMany ?? 'obras';
  const unitDisplay = quantityUnitOne.charAt(0).toUpperCase() + quantityUnitOne.slice(1);

  const isDynamicPricing = hasPlanOptions || (typeof basePrice === 'number' && typeof pricePerObra === 'number');

  const selectedPlanOption = hasPlanOptions ? planOptions!.find((o) => o.quantity === quantity) : null;
  const price = hasPlanOptions && selectedPlanOption
    ? selectedPlanOption.price
    : typeof basePrice === 'number' && typeof pricePerObra === 'number'
      ? basePrice + (quantity - 1) * pricePerObra
      : 0;
  const displayPrice = isDynamicPricing ? formatBRL(price) : plan.price;
  const isHighlighted = Boolean(selectedPlanOption?.highlight);

  const handleAssinar = (event?: React.MouseEvent) => {
    try {
      setLoading(true);
      const isTestMode =
        event?.shiftKey ||
        process.env.NEXT_PUBLIC_TEST_MODE === 'true' ||
        localStorage.getItem('cakto_test_mode') === 'true';

      if (isTestMode) {
        window.location.href = `/payment/test?plan_id=${getObraPlanId(quantity)}&quantidade_obras=${quantity}&product=obra`;
        return;
      }

      const checkoutUrl = getCaktoObraCheckoutUrl(quantity);
      if (!checkoutUrl) {
        console.error(`URL de checkout Obra não configurada para ${quantity} obra(s).`);
        alert(
          'Erro de configuração: A URL de checkout da Cakto não está configurada para este plano. ' +
            'Configure as variáveis NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_* no .env.local.'
        );
        setLoading(false);
        return;
      }

      localStorage.setItem('cakto_plan_id', getObraPlanId(quantity));
      localStorage.setItem('cakto_quantidade_obras', String(quantity));
      localStorage.setItem('cakto_product', 'obra');
      window.location.href = checkoutUrl;
    } catch (error) {
      console.error('Erro ao processar checkout Obra:', error);
      alert(
        `Erro ao processar sua solicitação. Tente novamente.`
      );
      setLoading(false);
    }
  };

  const displayPlanName = isDynamicPricing && quantity > 1 && planNamePersonalized
    ? `${planNamePersonalized} ${quantity}`
    : plan.name;

  const planDescription = isDynamicPricing && quantity > 1 && descriptionMultiple
    ? descriptionMultiple
    : (descriptionSingle ?? plan.description);

  const selectOptions = hasPlanOptions ? planOptions! : legacyOptions.map((n) => ({ quantity: n, price: basePrice! + (n - 1) * pricePerObra!, highlight: false }));
  const prefix = (optionLabelPrefix ?? '').trim();

  return (
    <section id="pricing" className="py-20 sm:py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            {title}
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-10 shadow-xl shadow-gray-200/60 ring-1 ring-gray-200/80 hover:shadow-2xl hover:ring-gray-300/80 transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/80" aria-hidden />

            <div className="text-center mb-8">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                {displayPlanName}
              </span>
              <p className="text-gray-600 text-sm sm:text-base mb-6 min-h-[2.5rem]" key={quantity}>
                {planDescription}
              </p>

              {isDynamicPricing && quantityLabel && (
                <div className="mb-6">
                  {isHighlighted && highlightBadge && (
                    <div className="flex justify-center mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                        <Sparkles className="h-3.5 w-3.5" />
                        {highlightBadge}
                      </span>
                    </div>
                  )}
                  <label htmlFor="obra-quantity" className="block text-sm font-medium text-gray-700 mb-2">
                    {quantityLabel}
                  </label>
                  <select
                    id="obra-quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full max-w-[320px] mx-auto block rounded-xl border border-gray-200 bg-gray-50/80 px-4 py-3.5 text-gray-900 font-medium shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:bg-white transition-colors outline-none"
                    aria-label={quantityLabel}
                  >
                    {selectOptions.map((opt) => (
                      <option key={opt.quantity} value={opt.quantity}>
                        {hasPlanOptions
                          ? `${prefix}${formatObraOptionSuffix(opt.quantity, unitDisplay)}${opt.highlight && optionHighlightLabel ? ` — ${optionHighlightLabel}` : ''}`
                          : `${opt.quantity} ${opt.quantity === 1 ? quantityUnitOne : quantityUnitMany}`}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex items-baseline justify-center gap-1.5 flex-wrap">
                <span className="text-4xl sm:text-5xl font-bold text-gray-900 tabular-nums tracking-tight">
                  {displayPrice}
                </span>
                {period && <span className="text-base sm:text-lg text-gray-500 font-medium">{period}</span>}
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-3.5 w-3.5 text-primary stroke-[2.5]" />
                  </span>
                  <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={(e) => handleAssinar(e)}
              disabled={loading}
              title="Pressione Shift + Clique para modo de teste"
              className="block w-full text-center py-4 px-6 rounded-xl font-semibold text-white bg-primary hover:bg-primary-dark shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processando...</span>
                </>
              ) : (
                plan.cta
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
