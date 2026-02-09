'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, CheckCircle } from 'lucide-react';
import { getSystemUrl, getSystemUrlObra } from '@/lib/cakto';

/**
 * Página de teste para simular o fluxo de pagamento sem precisar passar pela Cakto
 * Acesse: http://localhost:3001/payment/test?plan_id=one-works&quantidade_obras=1
 */
export default function PaymentTestPage() {
  const router = useRouter();
  const [status, setStatus] = useState<'processing' | 'success'>('processing');

  useEffect(() => {
    // Obter parâmetros da URL ou usar valores padrão
    const urlParams = new URLSearchParams(window.location.search);
    const planId = urlParams.get('plan_id') || 'one-works';
    const quantidadeObras = urlParams.get('quantidade_obras') || '1';
    const email = urlParams.get('email') || 'teste@exemplo.com';
    const transactionId = urlParams.get('transaction_id') || `TEST_${Date.now()}`;
    const product = urlParams.get('product');

    const isObra = product === 'obra';

    // Simular processamento
    setTimeout(() => {
      setStatus('success');

      // Redirecionar para o sistema correto: Obra -> /cadastro, Pós -> /criar-conta
      const systemUrl = isObra ? getSystemUrlObra() : getSystemUrl();
      const path = isObra ? '/cadastro' : '/criar-conta';
      const redirectUrl = new URL(`${systemUrl}${path}`);

      // Adicionar parâmetros para criação de conta
      redirectUrl.searchParams.set('transaction_id', transactionId);
      redirectUrl.searchParams.set('plan_id', planId);
      redirectUrl.searchParams.set('quantidade_obras', quantidadeObras);
      redirectUrl.searchParams.set('email', email);
      redirectUrl.searchParams.set('test_mode', 'true'); // Flag para indicar que é teste

      // Redirecionar após 2 segundos
      setTimeout(() => {
        window.location.href = redirectUrl.toString();
      }, 2000);
    }, 1000);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        {status === 'processing' && (
          <>
            <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Simulando pagamento...
            </h1>
            <p className="text-gray-600">
              Modo de teste - Simulando aprovação de pagamento
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Pagamento simulado com sucesso!
            </h1>
            <p className="text-gray-600 mb-4">
              Redirecionando para criação de conta...
            </p>
            <p className="text-sm text-gray-500">
              (Modo de teste - nenhuma transação real foi processada)
            </p>
          </>
        )}
      </div>
    </div>
  );
}
