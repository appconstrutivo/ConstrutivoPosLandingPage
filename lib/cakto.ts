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

/** Quantidades de obras disponíveis para checkout Obra (1, 2, 3, 4, 5, 10, 15). */
export const OBRA_CHECKOUT_QUANTITIES = [1, 2, 3, 4, 5, 10, 15] as const;

/**
 * Obtém a URL de checkout da Cakto para o Construtivo Obra pela quantidade de obras.
 * Quantidades suportadas: 1, 2, 3, 4, 5, 10, 15.
 */
export function getCaktoObraCheckoutUrl(quantity: number): string | null {
  const checkoutUrls: Record<number, string> = {
    1: process.env.NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_1 || '',
    2: process.env.NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_2 || '',
    3: process.env.NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_3 || '',
    4: process.env.NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_4 || '',
    5: process.env.NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_5 || '',
    10: process.env.NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_10 || '',
    15: process.env.NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_15 || '',
  };
  const url = checkoutUrls[quantity];
  return (typeof url === 'string' && url.trim() !== '') ? url : null;
}

/**
 * Retorna o plan_id usado no fluxo Obra para uma quantidade (ex.: obra-1, obra-5, obra-15).
 */
export function getObraPlanId(quantity: number): string {
  return `obra-${quantity}`;
}

/**
 * URL do sistema Construtivo Obra para redirecionamento após pagamento (cadastro).
 */
export function getSystemUrlObra(): string {
  return process.env.NEXT_PUBLIC_SYSTEM_URL_OBRA || 'https://construtivoobra.vercel.app';
}
