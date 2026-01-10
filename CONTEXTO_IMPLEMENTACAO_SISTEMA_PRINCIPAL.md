# 📋 Contexto para Implementação no Sistema Principal

Este documento fornece todo o contexto necessário para o desenvolvedor implementar a integração com a landing page no sistema principal **Construtivo Pós**.

---

## 🎯 Objetivo

Implementar na rota `/criar-conta` do sistema principal (`https://construtivopos.vercel.app/`) a capacidade de:

1. **Receber usuários** vindos da landing page após pagamento na Cakto
2. **Identificar o plano** adquirido através de parâmetros na URL
3. **Validar a transação** na Cakto
4. **Criar conta** com o plano já ativado e associado

---

## 🌐 URLs de Produção Confirmadas

### **Sistema Principal (Construtivo Pós)**
```
https://construtivopos.vercel.app/
Rota de criação: https://construtivopos.vercel.app/criar-conta
```

### **Landing Page**
```
https://serconstrutivo.vercel.app/
Callback: https://serconstrutivo.vercel.app/payment/success
```

---

## 🔄 Fluxo Completo em Produção

```
1. Usuário acessa: https://serconstrutivo.vercel.app
   ↓
2. Clica em "Começar Agora" em um plano (ex: 1 Obra, 2 Obras, etc.)
   ↓
3. Landing page redireciona para checkout da Cakto
   ↓
4. Usuário completa pagamento na Cakto
   ↓
5. Cakto redireciona para: https://serconstrutivo.vercel.app/payment/success
   ↓
6. Landing page processa e redireciona para:
   https://construtivopos.vercel.app/criar-conta?transaction_id=XXX&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
   ↓
7. Sistema principal detecta parâmetros, valida transação e cria conta com plano
```

---

## 📥 Parâmetros Recebidos na URL

Quando o usuário vem da landing page após pagamento, a URL será:

```
https://construtivopos.vercel.app/criar-conta?transaction_id=35YRZ4M&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
```

### **Parâmetros Disponíveis:**

| Parâmetro | Tipo | Descrição | Exemplo | Obrigatório |
|-----------|------|-----------|---------|-------------|
| `transaction_id` | string | ID da transação na Cakto | `35YRZ4M`, `4stqXfy` | ✅ Sim |
| `plan_id` | string | ID do plano selecionado | `one-works`, `two-works`, `three-works`, `four-works`, `five-works`, `six-works` | ✅ Sim |
| `quantidade_obras` | string | Quantidade de obras do plano | `1`, `2`, `3`, `4`, `5`, `6` | ✅ Sim |
| `email` | string | Email do cliente | `cliente@email.com` | ⚠️ Opcional |
| `test_mode` | string | Flag de teste (apenas dev) | `true` | ❌ Não (só em desenvolvimento) |

---

## 🗺️ Mapeamento de Planos

O sistema precisa mapear os `plan_id` recebidos da landing page para os planos internos:

| plan_id (Landing) | Quantidade Obras | Nome | Valor Mensal | ID Interno (Exemplo) |
|------------------|------------------|------|--------------|---------------------|
| `one-works` | 1 | 1 Obra | R$ 75/mês | 1 |
| `two-works` | 2 | 2 Obras | R$ 150/mês | 2 |
| `three-works` | 3 | 3 Obras | R$ 250/mês | 3 |
| `four-works` | 4 | 4 Obras | R$ 300/mês | 4 |
| `five-works` | 5 | 5 Obras | R$ 375/mês | 5 |
| `six-works` | 6 | 6 Obras | R$ 450/mês | 6 |

**Nota:** Os IDs internos (`1`, `2`, `3`, etc.) são exemplos. Use os IDs que já existem no seu banco de dados.

---

## ✅ O Que Implementar

### **1. Detectar Parâmetros da Landing Page**

Na rota `/criar-conta`, verificar se veio da landing page:

```typescript
// Exemplo (ajuste para sua stack)
const searchParams = useSearchParams(); // Next.js
// ou
const searchParams = new URLSearchParams(window.location.search); // Vanilla JS
// ou
const { transaction_id, plan_id, quantidade_obras, email } = req.query; // Express/Node

const transactionId = searchParams.get('transaction_id');
const planId = searchParams.get('plan_id');
const quantidadeObras = searchParams.get('quantidade_obras');
const email = searchParams.get('email');
const isTestMode = searchParams.get('test_mode') === 'true';

// Detectar se veio da landing page
const isFromLandingPage = !!(transactionId && planId);
```

### **2. Mapear Plan ID para Plano Interno**

```typescript
interface PlanMapping {
  id: number;                    // ID interno do sistema
  quantidadeObras: number;       // 1, 2, 3, 4, 5, 6
  nome: string;                  // "1 Obra", "2 Obras", etc.
  preco: number;                 // 75.00, 150.00, etc.
}

function mapPlanIdToInternalPlan(planId: string): PlanMapping | null {
  const mapping: Record<string, PlanMapping> = {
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

### **3. Validar Transação na Cakto (OBRIGATÓRIO EM PRODUÇÃO)**

⚠️ **CRÍTICO:** Nunca confie apenas nos parâmetros da URL! Sempre valide a transação.

```typescript
async function validateCaktoTransaction(
  transactionId: string, 
  planId: string,
  isTestMode: boolean = false
): Promise<{
  isValid: boolean;
  transaction?: CaktoTransaction;
  error?: string;
}> {
  // Se for modo teste, não validar transação real
  if (isTestMode) {
    return { isValid: true };
  }
  
  try {
    // Opção 1: Consultar API da Cakto
    const response = await fetch(
      `https://api.cakto.com.br/api/transactions/${transactionId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${process.env.CAKTO_API_KEY}`, // Configurar na Vercel
          'Content-Type': 'application/json',
        },
      }
    );
    
    if (!response.ok) {
      return { 
        isValid: false, 
        error: `Erro ao consultar transação: ${response.status}` 
      };
    }
    
    const transaction: CaktoTransaction = await response.json();
    
    // Validar status
    if (transaction.status !== 'paid' && transaction.status !== 'approved') {
      return { 
        isValid: false, 
        error: `Transação não aprovada. Status: ${transaction.status}` 
      };
    }
    
    // Verificar se transação já foi usada (consultar banco)
    const existingTransaction = await db.transactions.findUnique({
      where: { transactionId: transactionId },
    });
    
    if (existingTransaction) {
      return { 
        isValid: false, 
        error: 'Transação já foi processada anteriormente' 
      };
    }
    
    // Verificar se valor corresponde ao plano
    const plan = mapPlanIdToInternalPlan(planId);
    if (plan && transaction.amount !== plan.preco) {
      return { 
        isValid: false, 
        error: `Valor da transação (R$ ${transaction.amount}) não corresponde ao plano (R$ ${plan.preco})` 
      };
    }
    
    return { 
      isValid: true, 
      transaction 
    };
    
  } catch (error) {
    console.error('Erro ao validar transação:', error);
    return { 
      isValid: false, 
      error: 'Erro ao validar transação na Cakto' 
    };
  }
}
```

**Alternativa (Recomendada): Usar Webhook**

Para maior segurança, configure um webhook na Cakto que notifica seu sistema quando uma transação é aprovada. Isso evita que alguém use uma `transaction_id` falsa.

### **4. Preencher Formulário de Criação de Conta**

Se `isFromLandingPage = true`:

```typescript
// Preencher dados do formulário
const formData = {
  email: email || '', // Preencher se disponível
  selectedPlan: mapPlanIdToInternalPlan(planId),
  transactionId: transactionId,
  // Desabilitar seleção de plano (já foi escolhido e pago)
  disablePlanSelection: true,
  // Não exigir pagamento (já foi pago na Cakto)
  skipPayment: true,
};
```

### **5. Criar Conta e Ativar Plano**

Após validação bem-sucedida:

```typescript
async function createAccountWithPlan(userData: UserData, plan: PlanMapping, transactionId: string) {
  // 1. Criar conta do usuário
  const user = await db.user.create({
    data: {
      email: userData.email,
      name: userData.name,
      password: hashedPassword,
      // ... outros campos
    },
  });
  
  // 2. Ativar plano
  const subscription = await db.subscription.create({
    data: {
      userId: user.id,
      planId: plan.id,
      quantidadeObras: plan.quantidadeObras,
      status: 'active',
      startDate: new Date(),
      // ... outros campos
    },
  });
  
  // 3. Salvar transação
  await db.transaction.create({
    data: {
      transactionId: transactionId,
      userId: user.id,
      subscriptionId: subscription.id,
      provider: 'cakto',
      amount: plan.preco,
      status: 'paid',
      createdAt: new Date(),
    },
  });
  
  return { user, subscription };
}
```

---

## 🔐 Segurança - Validações Obrigatórias

### **Checklist de Segurança:**

- [ ] ✅ **SEMPRE validar transação** via API ou Webhook da Cakto
- [ ] ✅ **Verificar se transação não foi usada** (prevenir duplicação)
- [ ] ✅ **Verificar status** da transação (apenas "paid" ou "approved")
- [ ] ✅ **Verificar valor** corresponde ao plano
- [ ] ✅ **Limitar tempo** entre pagamento e criação de conta (ex: 24 horas)
- [ ] ✅ **Registrar logs** de todas as tentativas (sucesso e falha)
- [ ] ✅ **Verificar email** da transação corresponde ao cadastro (se disponível)

---

## 🧪 Cenários de Teste

### **Cenário 1: Fluxo Completo Real (Produção)**
```
1. Acessar: https://serconstrutivo.vercel.app
2. Clicar "Começar Agora" em qualquer plano
3. Completar pagamento na Cakto
4. Verificar redirecionamento para /criar-conta
5. Verificar parâmetros na URL
6. Completar criação de conta
7. Verificar plano ativado automaticamente
```

### **Cenário 2: Modo de Teste (Desenvolvimento)**
```
1. Acessar: http://localhost:3001
2. Pressionar Shift + Clique em "Começar Agora"
3. Verificar redirecionamento para /payment/test
4. Verificar redirecionamento para /criar-conta com test_mode=true
5. Verificar que transação não é validada (modo teste)
6. Completar criação de conta
7. Verificar plano ativado
```

### **Cenário 3: Acesso Direto (Sem Parâmetros)**
```
1. Acessar: https://construtivopos.vercel.app/criar-conta (sem parâmetros)
2. Verificar que funciona criação normal de conta
3. Verificar que não quebra o fluxo existente
```

### **Cenário 4: Transação Inválida**
```
1. Tentar criar conta com transaction_id inválido
2. Verificar que sistema rejeita e mostra erro
3. Verificar que não cria conta sem validação
```

### **Cenário 5: Transação Duplicada**
```
1. Usar mesma transaction_id duas vezes
2. Verificar que sistema previne duplicação
3. Verificar mensagem de erro apropriada
```

---

## 📊 Estrutura de Dados

### **Dados Recebidos da Landing Page:**
```typescript
interface LandingPageParams {
  transaction_id: string;      // ID da transação na Cakto
  plan_id: string;             // one-works, two-works, etc.
  quantidade_obras: string;    // "1", "2", etc. (como string)
  email?: string;              // Email do cliente (opcional)
  test_mode?: string;          // "true" se for teste
}
```

### **Dados da Transação na Cakto (para validar):**
```typescript
interface CaktoTransaction {
  id: string;
  status: 'paid' | 'approved' | 'pending' | 'failed' | 'refunded';
  amount: number;
  customer_email: string;
  product_name: string;
  created_at: string;
  payment_method: string;
}
```

### **Dados do Plano (mapeamento):**
```typescript
interface PlanMapping {
  id: number;                  // ID interno do sistema
  planId: string;              // one-works, two-works, etc.
  quantidadeObras: number;     // 1, 2, 3, 4, 5, 6
  nome: string;                // "1 Obra", "2 Obras", etc.
  preco: number;               // 75.00, 150.00, etc.
}
```

---

## 🔗 URLs e Endpoints

### **Sistema Principal (Produção):**
- **Base:** `https://construtivopos.vercel.app/`
- **Criar Conta:** `https://construtivopos.vercel.app/criar-conta`
- **Login:** `https://construtivopos.vercel.app/login`

### **Landing Page (Produção):**
- **Base:** `https://serconstrutivo.vercel.app/`
- **Página de Sucesso:** `https://serconstrutivo.vercel.app/payment/success`
- **Página de Teste:** `https://serconstrutivo.vercel.app/payment/test`

### **Cakto:**
- **Dashboard:** https://app.cakto.com.br
- **API:** https://api.cakto.com.br (verificar documentação para endpoints)
- **Documentação:** https://ajuda.cakto.com.br
- **Webhooks:** Configurar em https://app.cakto.com.br → Integrações → Webhooks

---

## 📝 Checklist de Implementação

### **Funcionalidades:**
- [ ] Modificar rota `/criar-conta` para detectar parâmetros da landing page
- [ ] Criar função de mapeamento `plan_id` → plano interno
- [ ] Implementar validação de transação via API Cakto
- [ ] Configurar webhook da Cakto (opcional mas recomendado)
- [ ] Preencher formulário com dados recebidos
- [ ] Associar plano ao usuário antes da criação
- [ ] Criar conta com plano já ativado
- [ ] Salvar dados da transação no banco
- [ ] Implementar prevenção de duplicação de transação
- [ ] Adicionar logs de auditoria

### **Segurança:**
- [ ] Validar transação sempre (exceto modo teste)
- [ ] Verificar duplicação de transação
- [ ] Validar valor da transação
- [ ] Limitar tempo entre pagamento e criação
- [ ] Registrar tentativas suspeitas
- [ ] Implementar rate limiting (se necessário)

### **UX:**
- [ ] Preencher email automaticamente (se disponível)
- [ ] Mostrar plano selecionado visualmente
- [ ] Desabilitar seleção de plano (já foi escolhido)
- [ ] Mostrar mensagem clara de sucesso
- [ ] Tratar erros de forma amigável

### **Testes:**
- [ ] Testar fluxo completo em produção
- [ ] Testar modo de teste (desenvolvimento)
- [ ] Testar acesso direto (sem parâmetros)
- [ ] Testar transação inválida
- [ ] Testar transação duplicada
- [ ] Testar todos os planos (1-6 obras)

---

## 📚 Documentação de Referência

### **Documentos Disponíveis:**
- **Resumo Executivo:** `RESUMO_IMPLEMENTACAO_SISTEMA_PRINCIPAL.md` ← **COMECE AQUI**
- **Fluxo Completo:** `FLUXO_INTEGRACAO_SISTEMA_PRINCIPAL.md`
- **Fluxo Produção:** `FLUXO_PRODUCAO_SISTEMA_PRINCIPAL.md`
- **Configuração:** `CONFIGURACAO_PRODUCAO.md`
- **Guia de Testes:** `GUIA_TESTES.md`

### **Links Externos:**
- [Documentação da Cakto](https://ajuda.cakto.com.br)
- [Webhooks da Cakto](https://ajuda.cakto.com.br/pt/article/como-funcionam-os-webhooks-1l9m78k/)
- [API da Cakto](https://ajuda.cakto.com.br) (verificar documentação de API)

---

## ❓ Dúvidas Frequentes

**P: E se o usuário fechar a página antes de criar a conta?**
R: Os parâmetros estarão na URL. O sistema pode salvar temporariamente ou permitir que o usuário retorne e complete o cadastro dentro de um período (ex: 24 horas).

**P: Como evitar que alguém use a mesma transação duas vezes?**
R: Verificar no banco de dados se a `transaction_id` já existe antes de criar a conta. Se existir, rejeitar a criação.

**P: E se a transação for reembolsada depois?**
R: Implementar webhook para receber notificações de reembolso e desativar o plano automaticamente.

**P: Como testar sem fazer compras reais?**
R: Use o modo de teste da landing page (Shift + Clique) ou configure `test_mode=true` na URL.

**P: A validação da transação é obrigatória?**
R: **SIM!** Em produção, sempre valide. Não confie apenas nos parâmetros da URL. Use API da Cakto ou webhook.

---

## 🆘 Problemas Conhecidos e Soluções

### **Erro 500 na Cakto:**
- **Causa:** URL de retorno configurada como `localhost` na Cakto
- **Solução:** Atualizar para `https://serconstrutivo.vercel.app/payment/success` na Cakto
- **Ver:** `CORRIGIR_ERRO_500_CAKTO.md`

### **Transação inválida:**
- **Causa:** Transação não existe ou não foi aprovada
- **Solução:** Validar transação via API antes de criar conta

### **Parâmetros ausentes:**
- **Causa:** Usuário acessou `/criar-conta` diretamente
- **Solução:** Funcionar normalmente, permitindo criação de conta sem plano pré-selecionado

---

**Última atualização:** Janeiro 2025  
**Status:** Pronto para implementação  
**Ambiente:** Produção  
**Sistema Principal:** `https://construtivopos.vercel.app/`  
**Landing Page:** `https://serconstrutivo.vercel.app/`
