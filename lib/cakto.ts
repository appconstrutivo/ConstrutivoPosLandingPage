/**
 * Configuração e utilitários para integração com Cakto
 */

export interface CaktoConfig {
  checkoutUrls: Record<string, string>;
  successUrl: string;
  systemUrl: string;
}

/**
 * Obtém a URL de checkout da Cakto para um plano específico
 */
export function getCaktoCheckoutUrl(planId: string): string | null {
  // URLs de checkout da Cakto configuradas via variáveis de ambiente
  const checkoutUrls: Record<string, string> = {
    'one-works': process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_1_OBRA || '',
    'two-works': process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_2_OBRAS || '',
    'three-works': process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_3_OBRAS || '',
    'four-works': process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_4_OBRAS || '',
    'five-works': process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_5_OBRAS || '',
    'six-works': process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_6_OBRAS || '',
  };

  return checkoutUrls[planId] || null;
}

/**
 * Obtém a URL do sistema principal para redirecionamento após pagamento
 */
export function getSystemUrl(): string {
  return process.env.NEXT_PUBLIC_SYSTEM_URL || 'http://localhost:3006';
}

/**
 * Obtém a URL de callback de sucesso
 */
export function getSuccessCallbackUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_LANDING_URL || 'http://localhost:3001';
  return `${baseUrl}/payment/success`;
}
