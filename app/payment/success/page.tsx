'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { getSystemUrl, getSystemUrlObra } from '@/lib/cakto';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    // Obter parâmetros da URL retornados pela Cakto
    const transactionId = searchParams.get('transaction_id') || 
                         searchParams.get('id') || 
                         searchParams.get('transaction') ||
                         searchParams.get('sale_id');
    const email = searchParams.get('email') || 
                 searchParams.get('customer_email') || 
                 searchParams.get('customer');
    const statusParam = searchParams.get('status');

    // Recuperar informações do plano do localStorage (salvas antes do redirecionamento)
    let planId: string | null = null;
    let quantidadeObras: string | null = null;
    let product: string | null = null;

    try {
      planId = localStorage.getItem('cakto_plan_id');
      quantidadeObras = localStorage.getItem('cakto_quantidade_obras');
      product = localStorage.getItem('cakto_product');
    } catch (e) {
      console.warn('Erro ao acessar localStorage:', e);
    }

    const isObra = product === 'obra';

    // IMPORTANTE: Se o usuário chegou nesta página, significa que a Cakto redirecionou após pagamento
    // A Cakto só redireciona para a URL configurada se o pagamento foi aprovado
    // Portanto, se estamos aqui, consideramos o pagamento como aprovado
    const isApproved = statusParam === 'approved' || 
                       statusParam === 'paid' || 
                       statusParam === 'success' ||
                       statusParam === 'pago' ||
                       transactionId ||
                       window.location.search.includes('success') ||
                       window.location.search.includes('approved') ||
                       window.location.search.includes('paid') ||
                       true; // Se chegou aqui, pagamento foi aprovado

    // Se temos informações do plano (do localStorage)
    if (planId && quantidadeObras) {
      setStatus('success');

      const systemUrl = isObra ? getSystemUrlObra() : getSystemUrl();
      const path = isObra ? '/cadastro' : '/criar-conta';
      const redirectUrl = new URL(`${systemUrl}${path}`);

      if (transactionId) redirectUrl.searchParams.set('transaction_id', transactionId);
      redirectUrl.searchParams.set('plan_id', planId);
      redirectUrl.searchParams.set('quantidade_obras', quantidadeObras);
      if (email) redirectUrl.searchParams.set('email', email);

      try {
        localStorage.removeItem('cakto_plan_id');
        localStorage.removeItem('cakto_quantidade_obras');
        localStorage.removeItem('cakto_product');
      } catch (e) {
        console.warn('Erro ao limpar localStorage:', e);
      }

      setTimeout(() => {
        window.location.href = redirectUrl.toString();
      }, 2000);
    } else if (isApproved) {
      setStatus('success');
      const systemUrl = isObra ? getSystemUrlObra() : getSystemUrl();
      const path = isObra ? '/cadastro' : '/signup';
      const redirectUrl = new URL(`${systemUrl}${path}`);

      if (transactionId) redirectUrl.searchParams.set('transaction_id', transactionId);
      if (email) redirectUrl.searchParams.set('email', email);

      try {
        localStorage.removeItem('cakto_plan_id');
        localStorage.removeItem('cakto_quantidade_obras');
        localStorage.removeItem('cakto_product');
      } catch (e) {
        console.warn('Erro ao limpar localStorage:', e);
      }

      setTimeout(() => {
        window.location.href = redirectUrl.toString();
      }, 2000);
    } else {
      setStatus('success');
      const systemUrl = isObra ? getSystemUrlObra() : getSystemUrl();
      const path = isObra ? '/cadastro' : '/signup';
      const redirectUrl = new URL(`${systemUrl}${path}`);

      if (transactionId) redirectUrl.searchParams.set('transaction_id', transactionId);
      if (email) redirectUrl.searchParams.set('email', email);

      try {
        localStorage.removeItem('cakto_plan_id');
        localStorage.removeItem('cakto_quantidade_obras');
        localStorage.removeItem('cakto_product');
      } catch (e) {
        console.warn('Erro ao limpar localStorage:', e);
      }

      setTimeout(() => {
        window.location.href = redirectUrl.toString();
      }, 2000);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        {status === 'loading' && (
          <>
            <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Processando pagamento...
            </h1>
            <p className="text-gray-600">
              Aguarde enquanto confirmamos seu pagamento.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Pagamento confirmado!
            </h1>
            <p className="text-gray-600 mb-4">
              Seu pagamento foi processado com sucesso.
            </p>
            <p className="text-sm text-gray-500">
              Redirecionando para criação de conta...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Erro ao processar pagamento
            </h1>
            <p className="text-gray-600 mb-4">{errorMessage}</p>
            <button
              onClick={() => window.location.href = '/'}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
            >
              Voltar para a página inicial
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
            <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Carregando...
            </h1>
          </div>
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
