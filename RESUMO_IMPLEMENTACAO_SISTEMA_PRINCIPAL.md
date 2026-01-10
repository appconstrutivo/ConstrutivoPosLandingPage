# 📋 Resumo para Implementação - Sistema Principal (Construtivo Pós)

Este documento é um **resumo executivo** para o desenvolvedor implementar a integração com a landing page no sistema principal.

## 🎯 Objetivo

O sistema principal (`https://construtivopos.vercel.app/`) precisa receber usuários vindos da landing page após pagamento na Cakto e criar contas com o plano correspondente já ativado.

---

## 🔄 Fluxo em Produção

```
1. Usuário clica "Começar Agora" na landing page pública
   ↓
2. Usuário paga na Cakto
   ↓
3. Cakto redireciona para landing page (/payment/success)
   ↓
4. Landing page redireciona para:
   https://construtivopos.vercel.app/criar-conta?transaction_id=XXX&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
   ↓
5. Sistema principal recebe parâmetros e cria conta com plano
```

---

## 📥 Parâmetros Recebidos na Rota `/criar-conta`

Quando o usuário vem da landing page após pagamento, a URL terá os seguintes parâmetros:

| Parâmetro | Tipo | Descrição | Exemplo |
|-----------|------|-----------|---------|
| `transaction_id` | string | ID da transação na Cakto | `35YRZ4M`, `4stqXfy` |
| `plan_id` | string | ID do plano selecionado | `one-works`, `two-works`, `three-works`, `four-works`, `five-works`, `six-works` |
| `quantidade_obras` | string | Quantidade de obras do plano | `1`, `2`, `3`, `4`, `5`, `6` |
| `email` | string | Email do cliente (opcional) | `cliente@email.com` |
| `test_mode` | string | Flag de teste (apenas em desenvolvimento) | `true` (não aparece em produção) |

**Exemplo de URL completa:**
```
https://construtivopos.vercel.app/criar-conta?transaction_id=35YRZ4M&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
```

---

## 🗺️ Mapeamento de Planos

O sistema precisa mapear os `plan_id` recebidos para os planos internos:

| plan_id (Recebido) | Quantidade Obras | Nome do Plano | Valor |
|-------------------|------------------|---------------|-------|
| `one-works` | 1 | 1 Obra | R$ 75/mês |
| `two-works` | 2 | 2 Obras | R$ 150/mês |
| `three-works` | 3 | 3 Obras | R$ 250/mês |
| `four-works` | 4 | 4 Obras | R$ 300/mês |
| `five-works` | 5 | 5 Obras | R$ 375/mês |
| `six-works` | 6 | 6 Obras | R$ 450/mês |

---

## ✅ O que Implementar

### **1. Detectar Parâmetros da Landing Page**

Na rota `/criar-conta`, detecte se o usuário veio da landing page verificando a presença de `transaction_id` e `plan_id`:

```typescript
const searchParams = new URLSearchParams(window.location.search);

const transactionId = searchParams.get('transaction_id');
const planId = searchParams.get('plan_id');
const quantidadeObras = searchParams.get('quantidade_obras');
const email = searchParams.get('email');
const isTestMode = searchParams.get('test_mode') === 'true';

const isFromLandingPage = !!(transactionId && planId);
```

### **2. Mapear Plan ID para Plano Interno**

```typescript
function mapPlanIdToInternalPlan(planId: string) {
  const mapping = {
    'one-works': { id: 1, quantidadeObras: 1, nome: '1 Obra', preco: 75.00 },
    'two-works': { id: 2, quantidadeObras: 2, nome: '2 Obras', preco: 150.00 },
    'three-works': { id: 3, quantidadeObras: 3, nome: '3 Obras', preco: 250.00 },
    'four-works': { id: 4, quantidadeObras: 4, nome: '4 Obras', preco: 300.00 },
    'five-works': { id: 5, quantidadeObras: 5, nome: '5 Obras', preco: 375.00 },
    'six-works': { id: 6, quantidadeObras: 6, nome: '6 Obras', preco: 450.00 },
  };
  
  return mapping[planId] || null;
}
```

### **3. Validar Transação na Cakto (OBRIGATÓRIO)**

⚠️ **CRÍTICO:** Em produção, SEMPRE valide a transação antes de criar a conta!

```typescript
async function validateCaktoTransaction(transactionId: string): Promise<boolean> {
  // Opção 1: Consultar API da Cakto
  // Opção 2: Verificar webhook recebido (recomendado)
  // Opção 3: Consultar banco de dados interno
  
  // Retornar true se transação válida e aprovada
  // Retornar false se inválida ou já usada
}
```

**O que validar:**
- ✅ Transação existe na Cakto
- ✅ Status é "paid" ou "approved"
- ✅ Transação não foi usada antes (evitar duplicação)
- ✅ Valor corresponde ao plano
- ✅ Email corresponde (se disponível)

### **4. Preencher Formulário e Criar Conta**

Se `isFromLandingPage = true`:
- ✅ Preencher campo de email (se fornecido)
- ✅ Associar plano ao usuário que será criado
- ✅ Não exigir pagamento (já foi pago na Cakto)
- ✅ Ativar plano automaticamente após criação
- ✅ Salvar dados da transação para referência

---

## 🔐 Segurança

### **Validações Obrigatórias:**

1. **SEMPRE validar transação** via API ou Webhook da Cakto
2. **Verificar se transação não foi usada** antes (evitar duplicação)
3. **Verificar status** da transação (apenas "paid" ou "approved")
4. **Registrar logs** de todas as tentativas

### **Prevenção de Fraude:**

- Limitar tempo entre pagamento e criação de conta (ex: 24 horas)
- Verificar se email da transação corresponde ao cadastro
- Registrar tentativas suspeitas

---

## 📊 Estrutura de Dados

### **Dados Recebidos:**
```typescript
interface LandingPageParams {
  transaction_id: string;      // ID da transação na Cakto
  plan_id: string;             // one-works, two-works, etc.
  quantidade_obras: string;    // "1", "2", etc.
  email?: string;              // Email do cliente (opcional)
}
```

### **Dados a Salvar:**
```typescript
interface UserAccount {
  email: string;
  plan: {
    id: number;
    planId: string;           // one-works, etc.
    quantidadeObras: number;
    nome: string;
  };
  transaction: {
    id: string;               // transaction_id
    provider: 'cakto';
    createdAt: Date;
  };
}
```

---

## 🧪 Testes

### **Cenário 1: Fluxo Completo Real**
1. Acessar landing page pública
2. Clicar "Começar Agora" (sem Shift)
3. Completar pagamento na Cakto
4. Verificar redirecionamento para `/criar-conta`
5. Verificar parâmetros na URL
6. Completar criação de conta
7. Verificar plano ativado

### **Cenário 2: Validação de Transação**
- Tentar criar conta com `transaction_id` inválido → Deve rejeitar
- Tentar usar mesma `transaction_id` duas vezes → Deve prevenir duplicação

### **Cenário 3: Modo Normal (sem parâmetros)**
- Acessar `/criar-conta` diretamente (sem parâmetros)
- Deve funcionar criação normal de conta
- Não deve quebrar o fluxo existente

---

## 📝 Checklist de Implementação

- [ ] Modificar rota `/criar-conta` para detectar parâmetros da landing page
- [ ] Criar função de mapeamento `plan_id` → plano interno
- [ ] Implementar validação de transação via API Cakto ou Webhook
- [ ] Preencher formulário com dados recebidos
- [ ] Associar plano ao usuário antes da criação
- [ ] Salvar dados da transação no banco
- [ ] Implementar prevenção de duplicação de transação
- [ ] Adicionar logs de auditoria
- [ ] Tratar erros e casos excepcionais
- [ ] Testar todos os cenários
- [ ] Testar em produção após deploy

---

## 🔗 URLs Importantes

### **Sistema Principal (Produção):**
- **Base:** `https://construtivopos.vercel.app/`
- **Rota de Criação:** `https://construtivopos.vercel.app/criar-conta`

### **Landing Page (Produção):**
- **Base:** `https://serconstrutivo.vercel.app/`
- **Callback:** `https://serconstrutivo.vercel.app/payment/success`

### **Cakto:**
- **Dashboard:** https://app.cakto.com.br
- **Documentação:** https://ajuda.cakto.com.br

---

## 📚 Documentação Completa

Para mais detalhes técnicos, consulte:
- **Fluxo Completo:** `FLUXO_INTEGRACAO_SISTEMA_PRINCIPAL.md`
- **Fluxo Produção:** `FLUXO_PRODUCAO_SISTEMA_PRINCIPAL.md`
- **Configuração:** `CONFIGURACAO_PRODUCAO.md`

---

## ❓ Dúvidas ou Suporte

Se tiver dúvidas sobre a integração, consulte:
- [Documentação da Cakto](https://ajuda.cakto.com.br)
- [Webhooks da Cakto](https://ajuda.cakto.com.br/pt/article/como-funcionam-os-webhooks-1l9m78k/)

---

**Última atualização:** Janeiro 2025  
**Status:** Pronto para implementação  
**Ambiente:** Produção (`https://construtivopos.vercel.app/`)
