# 🔄 Fluxo Completo de Integração - Landing Page → Construtivo Pós

Este documento descreve o fluxo completo desde o clique no botão "Começar Agora" até a criação da conta no sistema principal, incluindo todos os detalhes técnicos necessários para implementação.

## 📋 Visão Geral do Fluxo

```
1. Usuário clica "Começar Agora" na landing page
   ↓
2. Landing page redireciona para checkout Cakto (ou modo teste)
   ↓
3. Usuário completa pagamento na Cakto
   ↓
4. Cakto redireciona para /payment/success na landing page
   ↓
5. Landing page processa e redireciona para /criar-conta no sistema principal
   ↓
6. Sistema principal recebe parâmetros e cria conta com plano
```

## 🎯 Fluxo Detalhado Passo a Passo

### **Etapa 1: Clique no Botão "Começar Agora"**
**Local:** Landing Page Pública (ex: `https://construtivo-pos-landing.vercel.app`)

**Ação do Usuário:**
- Clica no botão "Começar Agora" de um plano específico

**Ação do Sistema (Landing Page):**
1. Identifica o plano selecionado (ex: `one-works`, `two-works`, etc.)
2. Identifica a quantidade de obras (1, 2, 3, 4, 5, ou 6)
3. Salva no `localStorage`:
   - `cakto_plan_id`: ID do plano (ex: `one-works`)
   - `cakto_quantidade_obras`: Quantidade de obras (ex: `1`)

**Modo de Teste:**
- Se pressionar **Shift + Clique**, redireciona para `/payment/test` (simula pagamento)
- Se não, redireciona para checkout real da Cakto

---

### **Etapa 2: Checkout na Cakto (ou Modo Teste)**
**Local:** Cakto (`https://pay.cakto.com.br/...`) ou Página de Teste (`/payment/test`)

**Ação do Usuário:**
- Preenche dados do cartão e confirma pagamento
- **OU** (modo teste) apenas aguarda o redirecionamento automático

**Ação do Sistema:**
- **Cakto Real:** Processa pagamento e redireciona para URL configurada
- **Modo Teste:** Simula pagamento aprovado e redireciona

---

### **Etapa 3: Callback na Landing Page**
**Local:** Landing Page Pública (`https://[URL-LANDING]/payment/success`)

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
**Local:** Sistema Principal (`https://construtivopos.vercel.app/criar-conta`)

**URL de Redirecionamento (Produção):**
```
https://construtivopos.vercel.app/criar-conta?transaction_id=XXXXX&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
```

**URL de Redirecionamento (Desenvolvimento Local):**
```
http://localhost:3006/criar-conta?transaction_id=TEST_XXXXX&plan_id=one-works&quantidade_obras=1&email=cliente@email.com&test_mode=true
```

**Parâmetros Enviados:**

| Parâmetro | Tipo | Descrição | Exemplo |
|-----------|------|-----------|---------|
| `transaction_id` | string | ID da transação na Cakto (ou `TEST_` + timestamp em modo teste) | `35YRZ4M` ou `TEST_1704892800000` |
| `plan_id` | string | ID do plano selecionado | `one-works`, `two-works`, `three-works`, `four-works`, `five-works`, `six-works` |
| `quantidade_obras` | string | Quantidade de obras do plano | `1`, `2`, `3`, `4`, `5`, `6` |
| `email` | string | Email do cliente (se disponível) | `cliente@email.com` |
| `test_mode` | string | Flag indicando modo de teste (`true` ou ausente) | `true` (apenas em modo teste) |

---

### **Etapa 5: Processamento no Sistema Principal**
**Local:** Sistema Principal - Rota `/criar-conta`

**O QUE O SISTEMA PRINCIPAL DEVE FAZER:**

#### **5.1. Receber e Validar Parâmetros**

```typescript
// Exemplo de código (ajuste conforme sua stack)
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
}
```

#### **5.2. Mapear Plan ID para Plano do Sistema**

O sistema principal precisa mapear os `plan_id` recebidos para os planos internos:

| plan_id (Landing) | Quantidade Obras | Descrição |
|-------------------|------------------|-----------|
| `one-works` | 1 | Plano 1 Obra |
| `two-works` | 2 | Plano 2 Obras |
| `three-works` | 3 | Plano 3 Obras |
| `four-works` | 4 | Plano 4 Obras |
| `five-works` | 5 | Plano 5 Obras |
| `six-works` | 6 | Plano 6 Obras |

#### **5.3. Validar Transação (SE NÃO FOR MODO TESTE)**

**⚠️ IMPORTANTE:** Se `test_mode !== 'true'`, o sistema DEVE validar a transação:

```typescript
if (!isTestMode) {
  // Validar transação na Cakto via API ou Webhook
  const isValid = await validateCaktoTransaction(transactionId);
  
  if (!isValid) {
    // Transação inválida - redirecionar para erro
    redirect('/erro?motivo=transacao-invalida');
    return;
  }
}
```

**Opções de Validação:**
1. **Via API da Cakto:** Consultar status da transação
2. **Via Webhook:** Verificar se recebeu webhook de confirmação
3. **Via Banco de Dados:** Verificar se transação já foi processada

#### **5.4. Preencher Formulário de Criação de Conta**

O sistema deve:
1. **Preencher o campo de email** (se fornecido)
2. **Associar o plano** ao usuário que será criado
3. **Salvar informações da transação** para referência futura

**Exemplo de dados a salvar:**
```typescript
const userData = {
  email: email || '', // Preencher se disponível
  plan: {
    id: planId,
    quantidadeObras: parseInt(quantidadeObras),
    // ... outros dados do plano
  },
  transaction: {
    id: transactionId,
    provider: 'cakto',
    isTest: isTestMode,
    createdAt: new Date(),
  }
};
```

#### **5.5. Permitir Criação de Conta**

O sistema deve:
- **Permitir que o usuário complete o cadastro** com os dados do plano já associados
- **Não exigir pagamento novamente** (já foi pago na Cakto)
- **Ativar o plano automaticamente** após criação da conta

---

## 🔐 Considerações de Segurança

### **1. Validação de Transação**
- **NUNCA confie apenas nos parâmetros da URL**
- **SEMPRE valide a transação** via API ou Webhook da Cakto
- **Verifique se a transação não foi usada antes** (prevenir reutilização)

### **2. Modo de Teste**
- **Identifique claramente** quando está em modo de teste (`test_mode=true`)
- **Não valide transação real** em modo de teste
- **Desabilite modo de teste em produção**

### **3. Prevenção de Fraude**
- **Verificar se o email da transação** corresponde ao email do cadastro
- **Limitar tempo** entre pagamento e criação de conta (ex: 24 horas)
- **Registrar logs** de todas as tentativas de criação via pagamento

---

## 📊 Estrutura de Dados Esperada

### **Dados do Plano (Mapeamento)**

```typescript
interface PlanMapping {
  'one-works': {
    quantidadeObras: 1;
    nome: '1 Obra';
    preco: 75.00;
  };
  'two-works': {
    quantidadeObras: 2;
    nome: '2 Obras';
    preco: 150.00;
  };
  'three-works': {
    quantidadeObras: 3;
    nome: '3 Obras';
    preco: 250.00;
  };
  'four-works': {
    quantidadeObras: 4;
    nome: '4 Obras';
    preco: 300.00;
  };
  'five-works': {
    quantidadeObras: 5;
    nome: '5 Obras';
    preco: 375.00;
  };
  'six-works': {
    quantidadeObras: 6;
    nome: '6 Obras';
    preco: 450.00;
  };
}
```

### **Dados da Transação**

```typescript
interface TransactionData {
  transaction_id: string;        // ID da transação na Cakto
  plan_id: string;              // ID do plano
  quantidade_obras: string;     // Quantidade de obras (como string)
  email?: string;                // Email do cliente (opcional)
  test_mode?: string;            // 'true' se for modo teste
}
```

---

## 🛠️ Implementação Sugerida no Sistema Principal

### **1. Modificar Rota `/criar-conta`**

A rota deve:
- **Detectar se veio da landing page** (presença de `plan_id` e `transaction_id`)
- **Se sim:** Preencher dados e associar plano
- **Se não:** Comportamento normal de criação de conta

### **2. Criar Função de Validação**

```typescript
async function validateCaktoTransaction(transactionId: string): Promise<boolean> {
  // Opção 1: Consultar API da Cakto
  // Opção 2: Verificar webhook recebido
  // Opção 3: Consultar banco de dados interno
  
  // Retornar true se transação válida e aprovada
}
```

### **3. Criar Função de Mapeamento de Plano**

```typescript
function mapPlanIdToInternalPlan(planId: string) {
  const mapping = {
    'one-works': { id: 1, quantidadeObras: 1, nome: '1 Obra' },
    'two-works': { id: 2, quantidadeObras: 2, nome: '2 Obras' },
    // ... etc
  };
  
  return mapping[planId] || null;
}
```

### **4. Salvar Dados da Transação**

```typescript
async function saveTransactionData(userId: string, transactionData: TransactionData) {
  // Salvar no banco de dados:
  // - transaction_id
  // - plan_id
  // - quantidade_obras
  // - data da transação
  // - status (aprovado, pendente, etc.)
}
```

---

## 🧪 Cenários de Teste

### **Cenário 1: Modo Teste**
```
URL: /criar-conta?transaction_id=TEST_123&plan_id=one-works&quantidade_obras=1&test_mode=true
Ação: Não validar transação, apenas preencher dados e permitir criação
```

### **Cenário 2: Pagamento Real**
```
URL: /criar-conta?transaction_id=35YRZ4M&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
Ação: Validar transação na Cakto, preencher dados, permitir criação
```

### **Cenário 3: Parâmetros Ausentes**
```
URL: /criar-conta (sem parâmetros)
Ação: Comportamento normal de criação de conta (sem plano pré-selecionado)
```

### **Cenário 4: Transação Inválida**
```
URL: /criar-conta?transaction_id=INVALID&plan_id=one-works&quantidade_obras=1
Ação: Validar transação, se inválida, mostrar erro e não permitir criação
```

---

## 📝 Checklist de Implementação

- [ ] Modificar rota `/criar-conta` para receber parâmetros da URL
- [ ] Criar função de mapeamento `plan_id` → plano interno
- [ ] Implementar validação de transação (API ou Webhook)
- [ ] Preencher formulário com dados recebidos
- [ ] Associar plano ao usuário antes da criação
- [ ] Salvar dados da transação no banco
- [ ] Tratar modo de teste (`test_mode=true`)
- [ ] Implementar tratamento de erros
- [ ] Adicionar logs para auditoria
- [ ] Testar todos os cenários

---

## 🔗 URLs e Endpoints

### **Landing Page**
- **Produção:** `https://[URL-LANDING]` (substituir pela URL real)
- **Página de Sucesso:** `https://[URL-LANDING]/payment/success`
- **Página de Teste:** `https://[URL-LANDING]/payment/test`
- **Desenvolvimento:** `http://localhost:3001`

### **Sistema Principal**
- **Produção:** `https://construtivopos.vercel.app/`
- **Rota de Criação (Produção):** `https://construtivopos.vercel.app/criar-conta`
- **Desenvolvimento:** `http://localhost:3006`
- **Rota de Criação (Desenvolvimento):** `http://localhost:3006/criar-conta`

### **Cakto**
- **Dashboard:** `https://app.cakto.com.br`
- **API:** `https://api.cakto.com.br` (verificar documentação)

---

## 📚 Referências

- [Documentação da Cakto](https://ajuda.cakto.com.br)
- [Webhooks da Cakto](https://ajuda.cakto.com.br/pt/article/como-funcionam-os-webhooks-1l9m78k/)
- [API da Cakto](https://ajuda.cakto.com.br) (verificar documentação de API)

---

## ❓ Dúvidas Frequentes

**P: E se o usuário fechar a página antes de criar a conta?**
R: Os parâmetros estarão na URL. O sistema pode salvar temporariamente ou permitir que o usuário retorne e complete o cadastro.

**P: Como evitar que alguém use a mesma transação duas vezes?**
R: Validar se a `transaction_id` já foi usada no banco de dados antes de permitir criação.

**P: E se a transação for reembolsada depois?**
R: Implementar webhook para receber notificações de reembolso e desativar o plano automaticamente.

**P: Como testar sem fazer compras reais?**
R: Use o modo de teste da landing page (Shift + Clique ou `test_mode=true`).

---

**Última atualização:** Janeiro 2025
**Versão:** 1.0
