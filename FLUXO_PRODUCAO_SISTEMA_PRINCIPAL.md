# 🔄 Fluxo de Integração em Produção - Landing Page → Construtivo Pós

Este documento descreve o fluxo completo de integração em **PRODUÇÃO**, desde o clique no botão "Começar Agora" até a criação da conta no sistema principal.

## 🌐 URLs de Produção

### **Sistema Principal (Construtivo Pós)**
```
https://construtivopos.vercel.app/
```

### **Landing Page**
```
https://serconstrutivo.vercel.app/
```

### **Página de Sucesso (Callback)**
```
https://serconstrutivo.vercel.app/payment/success
```

### **Rota de Criação de Conta**
```
https://construtivopos.vercel.app/criar-conta
```

---

## 📋 Fluxo Completo em Produção

```
1. Usuário acessa landing page pública
   ↓
2. Clica em "Começar Agora" em um plano
   ↓
3. Landing page salva dados e redireciona para checkout Cakto
   ↓
4. Usuário completa pagamento na Cakto
   ↓
5. Cakto redireciona para: https://serconstrutivo.vercel.app/payment/success
   ↓
6. Landing page processa callback e redireciona para sistema principal
   ↓
7. Sistema principal recebe em: https://construtivopos.vercel.app/criar-conta?[parâmetros]
   ↓
8. Sistema principal cria conta com plano associado
```

---

## 🎯 Fluxo Detalhado Passo a Passo

### **Etapa 1: Usuário Acessa Landing Page**
**Local:** Landing Page Pública (`https://serconstrutivo.vercel.app`)

**Ação do Usuário:**
- Navega até a landing page
- Escolhe um plano e clica em "Começar Agora"

**Ação do Sistema (Landing Page):**
1. Identifica o plano selecionado (ex: `one-works`, `two-works`, etc.)
2. Identifica a quantidade de obras (1, 2, 3, 4, 5, ou 6)
3. Salva no `localStorage` do navegador:
   - `cakto_plan_id`: ID do plano (ex: `one-works`)
   - `cakto_quantidade_obras`: Quantidade de obras (ex: `1`)
4. Redireciona para checkout da Cakto

---

### **Etapa 2: Checkout na Cakto**
**Local:** Cakto (`https://pay.cakto.com.br/[checkout-id]`)

**Ação do Usuário:**
- Preenche dados do cartão
- Confirma pagamento

**Ação do Sistema (Cakto):**
- Processa pagamento
- Após aprovação, redireciona para URL de retorno configurada

---

### **Etapa 3: Callback na Landing Page**
**Local:** Landing Page - Rota `/payment/success`
```
https://serconstrutivo.vercel.app/payment/success
```

**Ação do Sistema (Landing Page):**
1. Recupera dados do `localStorage`:
   - `cakto_plan_id`
   - `cakto_quantidade_obras`
2. Obtém parâmetros da URL (se a Cakto retornar):
   - `transaction_id` (ID da transação)
   - `email` (email do cliente)
   - `status` (status do pagamento)
3. Valida que o pagamento foi aprovado
4. Prepara URL de redirecionamento para o sistema principal
5. Redireciona para: `https://construtivopos.vercel.app/criar-conta?[parâmetros]`

---

### **Etapa 4: Redirecionamento para Sistema Principal**
**Local:** Sistema Principal - Rota `/criar-conta`
```
https://construtivopos.vercel.app/criar-conta
```

**URL de Redirecionamento Completa:**
```
https://construtivopos.vercel.app/criar-conta?transaction_id=XXXXX&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
```

**Parâmetros Enviados:**

| Parâmetro | Tipo | Descrição | Exemplo |
|-----------|------|-----------|---------|
| `transaction_id` | string | ID da transação na Cakto | `35YRZ4M`, `4stqXfy` |
| `plan_id` | string | ID do plano selecionado | `one-works`, `two-works`, `three-works`, `four-works`, `five-works`, `six-works` |
| `quantidade_obras` | string | Quantidade de obras do plano | `1`, `2`, `3`, `4`, `5`, `6` |
| `email` | string | Email do cliente (se disponível) | `cliente@email.com` |
| `test_mode` | string | Flag indicando modo de teste (apenas em desenvolvimento) | `true` (não aparece em produção) |

---

### **Etapa 5: Processamento no Sistema Principal**
**Local:** Sistema Principal - Rota `/criar-conta`
**URL:** `https://construtivopos.vercel.app/criar-conta`

**O QUE O SISTEMA PRINCIPAL DEVE IMPLEMENTAR:**

#### **5.1. Receber e Validar Parâmetros da URL**

```typescript
// Exemplo (ajuste conforme sua stack)
const searchParams = new URLSearchParams(window.location.search);

const transactionId = searchParams.get('transaction_id');
const planId = searchParams.get('plan_id');
const quantidadeObras = searchParams.get('quantidade_obras');
const email = searchParams.get('email');
const isTestMode = searchParams.get('test_mode') === 'true';

// Validações básicas
if (!planId || !quantidadeObras) {
  // Redirecionar para erro ou página de criação normal
  console.error('Parâmetros obrigatórios ausentes');
  // Continuar com criação normal de conta (sem plano pré-selecionado)
}
```

#### **5.2. Mapear Plan ID para Plano do Sistema**

Mapeamento obrigatório dos IDs recebidos da landing page:

| plan_id (Recebido) | Quantidade Obras | Descrição do Plano |
|-------------------|------------------|-------------------|
| `one-works` | 1 | Plano 1 Obra - R$ 75/mês |
| `two-works` | 2 | Plano 2 Obras - R$ 150/mês |
| `three-works` | 3 | Plano 3 Obras - R$ 250/mês |
| `four-works` | 4 | Plano 4 Obras - R$ 300/mês |
| `five-works` | 5 | Plano 5 Obras - R$ 375/mês |
| `six-works` | 6 | Plano 6 Obras - R$ 450/mês |

**Exemplo de função de mapeamento:**
```typescript
function mapPlanIdToInternalPlan(planId: string) {
  const mapping = {
    'one-works': { 
      id: 1, 
      quantidadeObras: 1, 
      nome: '1 Obra',
      preco: 75.00 
    },
    'two-works': { 
      id: 2, 
      quantidadeObras: 2, 
      nome: '2 Obras',
      preco: 150.00 
    },
    'three-works': { 
      id: 3, 
      quantidadeObras: 3, 
      nome: '3 Obras',
      preco: 250.00 
    },
    'four-works': { 
      id: 4, 
      quantidadeObras: 4, 
      nome: '4 Obras',
      preco: 300.00 
    },
    'five-works': { 
      id: 5, 
      quantidadeObras: 5, 
      nome: '5 Obras',
      preco: 375.00 
    },
    'six-works': { 
      id: 6, 
      quantidadeObras: 6, 
      nome: '6 Obras',
      preco: 450.00 
    },
  };
  
  return mapping[planId] || null;
}
```

#### **5.3. Validar Transação na Cakto (OBRIGATÓRIO EM PRODUÇÃO)**

⚠️ **CRÍTICO:** Em produção, SEMPRE valide a transação antes de criar a conta!

```typescript
async function validateCaktoTransaction(transactionId: string): Promise<boolean> {
  // Opção 1: Consultar API da Cakto
  try {
    const response = await fetch(`https://api.cakto.com.br/api/transactions/${transactionId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${process.env.CAKTO_API_KEY}`, // Configurar na Vercel
        'Content-Type': 'application/json',
      },
    });
    
    const data = await response.json();
    
    // Verificar se transação foi aprovada
    return data.status === 'paid' || data.status === 'approved';
  } catch (error) {
    console.error('Erro ao validar transação:', error);
    return false;
  }
  
  // Opção 2: Verificar webhook recebido (mais seguro)
  // Verificar se recebeu webhook de confirmação da Cakto
  // Consultar banco de dados para verificar se transação já foi processada
}
```

**Implementação Recomendada:**
1. **Webhook:** Configure webhook na Cakto para receber notificações
2. **Validação:** Verifique se webhook foi recebido antes de criar conta
3. **Prevenção:** Verifique se `transaction_id` já foi usada (evitar duplicação)

#### **5.4. Preencher Formulário de Criação de Conta**

Quando os parâmetros estiverem presentes, o sistema deve:

1. **Preencher campo de email** (se fornecido)
2. **Associar plano** ao usuário que será criado
3. **Bloquear seleção de plano** (já está pré-selecionado)
4. **Salvar informações da transação** para referência

**Exemplo de dados a processar:**
```typescript
interface PaymentData {
  transactionId: string;
  planId: string;
  quantidadeObras: number;
  email?: string;
  isValid: boolean;
}

const paymentData: PaymentData = {
  transactionId: transactionId || '',
  planId: planId || '',
  quantidadeObras: parseInt(quantidadeObras || '0'),
  email: email || undefined,
  isValid: await validateCaktoTransaction(transactionId || ''),
};
```

#### **5.5. Criar Conta com Plano Ativado**

Após validação:

1. **Permitir que usuário complete cadastro** (nome, senha, etc.)
2. **Não exigir pagamento novamente** (já foi pago na Cakto)
3. **Ativar plano automaticamente** após criação da conta
4. **Registrar transação** no banco de dados
5. **Redirecionar para dashboard** após criação bem-sucedida

---

## 🔐 Segurança e Validações

### **1. Validação de Transação (CRÍTICO)**

**NUNCA confie apenas nos parâmetros da URL!**

- ✅ **SEMPRE valide** a transação via API ou Webhook da Cakto
- ✅ **Verifique se transação não foi usada** antes (evitar duplicação)
- ✅ **Verifique status** da transação (apenas "paid" ou "approved")
- ✅ **Verifique valor** da transação corresponde ao plano
- ✅ **Verifique email** da transação corresponde ao cadastro (se possível)

### **2. Prevenção de Fraude**

```typescript
// Exemplo de validação completa
async function validatePayment(transactionId: string, planId: string, email?: string) {
  // 1. Verificar se transação já foi usada
  const existingTransaction = await db.transactions.findUnique({
    where: { transactionId },
  });
  
  if (existingTransaction) {
    throw new Error('Transação já foi processada');
  }
  
  // 2. Validar transação na Cakto
  const transaction = await validateCaktoTransaction(transactionId);
  if (!transaction || transaction.status !== 'paid') {
    throw new Error('Transação inválida ou não aprovada');
  }
  
  // 3. Verificar se valor corresponde ao plano
  const plan = mapPlanIdToInternalPlan(planId);
  if (transaction.amount !== plan.preco) {
    throw new Error('Valor da transação não corresponde ao plano');
  }
  
  // 4. Verificar se email corresponde (se disponível)
  if (email && transaction.customer_email !== email) {
    console.warn('Email da transação diferente do email do cadastro');
  }
  
  return true;
}
```

### **3. Logs e Auditoria**

Registre todas as tentativas de criação de conta via pagamento:

```typescript
await db.auditLog.create({
  data: {
    action: 'account_creation_from_payment',
    transactionId,
    planId,
    email,
    ipAddress: request.ip,
    userAgent: request.headers['user-agent'],
    timestamp: new Date(),
  },
});
```

---

## 📊 Estrutura de Dados

### **Dados Recebidos da Landing Page**

```typescript
interface LandingPageParams {
  transaction_id: string;      // ID da transação na Cakto
  plan_id: string;             // ID do plano: one-works, two-works, etc.
  quantidade_obras: string;    // Quantidade de obras: "1", "2", etc.
  email?: string;              // Email do cliente (opcional)
}
```

### **Dados da Transação (a validar na Cakto)**

```typescript
interface CaktoTransaction {
  id: string;
  status: 'paid' | 'approved' | 'pending' | 'failed' | 'refunded';
  amount: number;
  customer_email: string;
  product_name: string;
  created_at: string;
}
```

### **Dados do Plano (mapeamento)**

```typescript
interface Plan {
  id: number;                  // ID interno do sistema
  planId: string;              // ID recebido da landing: one-works, etc.
  quantidadeObras: number;     // 1, 2, 3, 4, 5, 6
  nome: string;                // "1 Obra", "2 Obras", etc.
  preco: number;               // 75.00, 150.00, etc.
}
```

---

## 🛠️ Implementação no Sistema Principal

### **Checklist de Implementação**

- [ ] Modificar rota `/criar-conta` para detectar parâmetros da landing page
- [ ] Criar função de mapeamento `plan_id` → plano interno
- [ ] Implementar validação de transação via API Cakto
- [ ] Configurar webhook da Cakto (opcional mas recomendado)
- [ ] Preencher formulário com dados recebidos
- [ ] Associar plano ao usuário antes da criação
- [ ] Salvar dados da transação no banco
- [ ] Implementar prevenção de duplicação de transação
- [ ] Adicionar logs de auditoria
- [ ] Tratar erros e casos excepcionais
- [ ] Testar fluxo completo em produção

### **Exemplo de Implementação Completa**

```typescript
// Rota /criar-conta
export default async function CriarContaPage() {
  const searchParams = useSearchParams();
  
  // Detectar se veio da landing page
  const transactionId = searchParams.get('transaction_id');
  const planId = searchParams.get('plan_id');
  const quantidadeObras = searchParams.get('quantidade_obras');
  const email = searchParams.get('email');
  
  const isFromLandingPage = !!(transactionId && planId);
  
  if (isFromLandingPage) {
    // Validar transação
    const isValid = await validatePayment(transactionId, planId, email || undefined);
    
    if (!isValid) {
      // Redirecionar para erro
      return <ErrorPage message="Transação inválida" />;
    }
    
    // Mapear plano
    const plan = mapPlanIdToInternalPlan(planId);
    
    // Preencher formulário com dados
    return <CriarContaForm 
      preFilledEmail={email}
      selectedPlan={plan}
      transactionId={transactionId}
      disabledPlanSelection={true}
    />;
  }
  
  // Comportamento normal (sem plano pré-selecionado)
  return <CriarContaForm />;
}
```

---

## 🧪 Testes em Produção

### **Cenário 1: Fluxo Completo Real**
```
1. Acessar landing page pública
2. Clicar "Começar Agora" (sem Shift)
3. Completar pagamento na Cakto
4. Verificar redirecionamento para /criar-conta
5. Verificar parâmetros na URL
6. Completar criação de conta
7. Verificar plano ativado
```

### **Cenário 2: Validação de Transação**
```
1. Tentar criar conta com transaction_id inválido
2. Verificar se sistema rejeita
3. Tentar usar mesma transaction_id duas vezes
4. Verificar se sistema previne duplicação
```

### **Cenário 3: Parâmetros Ausentes**
```
1. Acessar /criar-conta diretamente (sem parâmetros)
2. Verificar se funciona criação normal
3. Verificar se não quebra o fluxo
```

---

## 📝 Notas Importantes

### **URLs Públicas**

- ✅ **Sistema Principal:** `https://construtivopos.vercel.app/`
- ✅ **Criar Conta:** `https://construtivopos.vercel.app/criar-conta`
- ⚠️ **Landing Page:** Substituir `[URL-PUBLICA-LANDING]` pela URL real quando disponível

### **Configuração na Cakto**

- URL de retorno deve ser: `https://[URL-LANDING]/payment/success`
- Usar **HTTPS** (obrigatório)
- URL deve ser **pública** (não localhost)

### **Modo de Teste**

- Em produção, `test_mode` não deve aparecer
- Apenas use em desenvolvimento local
- Não valide transação real se `test_mode=true`

---

## 📚 Referências

- [Documentação da Cakto](https://ajuda.cakto.com.br)
- [API da Cakto](https://ajuda.cakto.com.br) (verificar documentação)
- [Webhooks da Cakto](https://ajuda.cakto.com.br/pt/article/como-funcionam-os-webhooks-1l9m78k/)

---

**Última atualização:** Janeiro 2025  
**Ambiente:** Produção  
**Status:** Pronto para implementação
