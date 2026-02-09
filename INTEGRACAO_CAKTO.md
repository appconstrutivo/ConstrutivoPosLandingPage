# Integração com Cakto - Guia de Configuração

Este documento explica como configurar a integração com a plataforma de pagamento Cakto na landing page (Construtivo Pós e Construtivo Obra).

## 📋 Visão Geral

A integração funciona da seguinte forma:

1. **Usuário clica em "Começar Agora"** em um plano na landing page
2. **Redirecionamento para checkout da Cakto** com os dados do plano
3. **Usuário realiza o pagamento** na plataforma Cakto
4. **Cakto redireciona de volta** para a página de sucesso (`/payment/success`)
5. **Página de sucesso processa** os dados e redireciona para o sistema principal
6. **Sistema principal cria a conta** do usuário com base nos dados recebidos

## 🔧 Configuração

### 1. Criar arquivo `.env.local`

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
# URL do sistema principal (Construtivo Pós)
# Em desenvolvimento local, use: http://localhost:3006
# Em produção, use: https://construtivopos.vercel.app
NEXT_PUBLIC_SYSTEM_URL=http://localhost:3006

# URL da landing page (para callbacks)
# Em desenvolvimento local, use: http://localhost:3001
# Em produção, use: https://www.construtivopos.com.br (ou seu domínio)
NEXT_PUBLIC_LANDING_URL=http://localhost:3001

# URLs de Checkout da Cakto
# Configure as URLs de checkout da Cakto para cada plano
NEXT_PUBLIC_CAKTO_CHECKOUT_1_OBRA=https://cakto.com.br/checkout/produto/SEU_ID_AQUI
NEXT_PUBLIC_CAKTO_CHECKOUT_2_OBRAS=https://cakto.com.br/checkout/produto/SEU_ID_AQUI
NEXT_PUBLIC_CAKTO_CHECKOUT_3_OBRAS=https://cakto.com.br/checkout/produto/SEU_ID_AQUI
NEXT_PUBLIC_CAKTO_CHECKOUT_4_OBRAS=https://cakto.com.br/checkout/produto/SEU_ID_AQUI
NEXT_PUBLIC_CAKTO_CHECKOUT_5_OBRAS=https://cakto.com.br/checkout/produto/SEU_ID_AQUI
NEXT_PUBLIC_CAKTO_CHECKOUT_6_OBRAS=https://cakto.com.br/checkout/produto/SEU_ID_AQUI

# --- Construtivo Obra ---
# URL do sistema Construtivo Obra (redirecionamento após pagamento)
NEXT_PUBLIC_SYSTEM_URL_OBRA=https://construtivoobra.vercel.app

# URLs de Checkout da Cakto - Construtivo Obra (quantidades: 1, 2, 3, 4, 5, 10, 15 obras)
NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_1=https://pay.cakto.com.br/SEU_LINK_1_OBRA
NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_2=https://pay.cakto.com.br/SEU_LINK_2_OBRAS
NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_3=https://pay.cakto.com.br/SEU_LINK_3_OBRAS
NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_4=https://pay.cakto.com.br/SEU_LINK_4_OBRAS
NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_5=https://pay.cakto.com.br/SEU_LINK_5_OBRAS
NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_10=https://pay.cakto.com.br/SEU_LINK_10_OBRAS
NEXT_PUBLIC_CAKTO_OBRA_CHECKOUT_15=https://pay.cakto.com.br/SEU_LINK_15_OBRAS
```

### 2. Configurar produtos na Cakto

1. Acesse sua conta na Cakto: https://www.cakto.com.br
2. Cadastre um produto para cada plano (1 Obra, 2 Obras, 3 Obras, etc.)
3. Para cada produto, configure:
   - **Nome**: Ex: "Construtivo Pós - Plano 1 Obra"
   - **Valor**: R$ 75,00 (ou o valor correspondente ao plano)
   - **Descrição**: Descrição do plano
   - **URL de retorno**: `http://localhost:3001/payment/success` (em desenvolvimento)
   - **URL de retorno (produção)**: `https://seu-dominio.com.br/payment/success`

4. Após cadastrar cada produto, a Cakto gerará uma URL de checkout única
5. Copie essas URLs e cole no arquivo `.env.local`

### 3. Configurar página de obrigado na Cakto

Na configuração de cada produto na Cakto, configure a "Página de Obrigado" para redirecionar para:

- **Desenvolvimento**: `http://localhost:3001/payment/success?status=approved&plan_id={PLAN_ID}&quantidade_obras={QTD}&email={EMAIL}&transaction_id={TRANSACTION_ID}`
- **Produção**: `https://seu-dominio.com.br/payment/success?status=approved&plan_id={PLAN_ID}&quantidade_obras={QTD}&email={EMAIL}&transaction_id={TRANSACTION_ID}`

**Nota**: A Cakto pode usar diferentes nomes de parâmetros. Verifique a documentação da Cakto para os parâmetros corretos que serão retornados.

### 4. Configurar webhook (opcional, mas recomendado)

Para maior segurança e confiabilidade, configure um webhook na Cakto:

1. Na configuração da sua conta Cakto, adicione uma URL de webhook
2. **Desenvolvimento**: Use uma ferramenta como ngrok para expor `http://localhost:3006/api/webhooks/cakto`
3. **Produção**: `https://construtivopos.vercel.app/api/webhooks/cakto`

O webhook deve processar os eventos de pagamento aprovado e criar a conta no sistema principal automaticamente.

## 🧪 Testes Locais

### Pré-requisitos

1. Landing page rodando em `http://localhost:3001`
2. Sistema principal rodando em `http://localhost:3006`
3. Arquivo `.env.local` configurado corretamente

### Fluxo de Teste

1. Acesse `http://localhost:3001`
2. Clique em "Começar Agora" em qualquer plano
3. Você será redirecionado para o checkout da Cakto
4. Complete o pagamento (use dados de teste da Cakto)
5. Após o pagamento, você será redirecionado para `/payment/success`
6. A página processará e redirecionará para `http://localhost:3006/signup` com os parâmetros necessários

### Dados de Teste da Cakto

Consulte a documentação da Cakto para obter dados de teste (cartões de crédito, etc.) para simular pagamentos.

## 🔄 Integração com Sistema Principal

O sistema principal (`http://localhost:3006`) deve estar preparado para receber os seguintes parâmetros na rota `/signup`:

- `transaction_id`: ID da transação na Cakto
- `plan_id`: ID do plano selecionado (ex: `one-works`, `two-works`)
- `quantidade_obras`: Quantidade de obras do plano
- `email`: Email do cliente (se disponível)

### Exemplo de URL de redirecionamento (Pós):

```
http://localhost:3006/signup?transaction_id=abc123&plan_id=one-works&quantidade_obras=1&email=cliente@email.com
```

### Construtivo Obra

Após o pagamento, o usuário é redirecionado para **Construtivo Obra** em `NEXT_PUBLIC_SYSTEM_URL_OBRA` na rota `/cadastro`, com os mesmos parâmetros (`transaction_id`, `plan_id` no formato `obra-1` … `obra-15`, `quantidade_obras`, `email`). A página de sucesso identifica o produto pelo valor `cakto_product=obra` gravado no localStorage antes do checkout.

O sistema principal deve:
1. Validar os dados recebidos
2. Verificar se a transação foi realmente aprovada (via webhook ou API da Cakto)
3. Criar a conta do usuário
4. Ativar o plano correspondente

## 📝 Estrutura de Arquivos

```
construtivo-pos-landing/
├── app/
│   └── payment/
│       └── success/
│           └── page.tsx          # Página de callback de sucesso
├── components/
│   └── Pricing.tsx               # Componente de planos (modificado)
├── lib/
│   └── cakto.ts                  # Utilitários de integração com Cakto
└── .env.local                    # Configurações (criar manualmente)
```

## ⚠️ Importante

1. **Nunca commite o arquivo `.env.local`** no Git (ele já deve estar no `.gitignore`)
2. **Reinicie o servidor** após modificar o `.env.local`
3. **Teste em ambiente local** antes de fazer deploy em produção
4. **Configure as URLs de produção** antes de fazer deploy
5. **Use HTTPS em produção** para segurança dos dados

## 🐛 Troubleshooting

### Erro: "URL de checkout da Cakto não configurada"

- Verifique se o arquivo `.env.local` existe e está na raiz do projeto
- Verifique se a variável de ambiente correspondente ao plano está preenchida
- Reinicie o servidor após modificar o `.env.local`

### Erro: "Não foi possível confirmar o pagamento"

- Verifique os parâmetros que a Cakto está retornando na URL de callback
- Ajuste o código em `app/payment/success/page.tsx` se os nomes dos parâmetros forem diferentes
- Verifique se a URL de retorno está configurada corretamente na Cakto

### Redirecionamento não funciona

- Verifique se `NEXT_PUBLIC_SYSTEM_URL` está configurado corretamente
- Verifique se o sistema principal está rodando e acessível
- Verifique os logs do navegador para erros de CORS ou outros problemas

## 📚 Referências

- [Documentação da Cakto](https://ajuda.cakto.com.br)
- [Como cadastrar produto na Cakto](https://ajuda.cakto.com.br/pt/article/como-cadastrar-o-meu-produto-1vh4ro5/)
- [Como integrar SaaS com Cakto](https://ajuda.cakto.com.br/pt/article/como-integrar-meu-saas-com-a-cakto-1uemg49/)
- [Webhooks da Cakto](https://ajuda.cakto.com.br/pt/article/como-integrar-meu-saas-com-a-cakto-1uemg49/)
