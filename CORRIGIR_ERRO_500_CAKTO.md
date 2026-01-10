# 🔧 Como Corrigir o Erro 500 na Cakto

## 🐛 Problema

Ao tentar fazer uma compra real na Cakto, aparece:
- **"Erro interno"** na página de checkout
- **500 (Internal Server Error)** no console
- Erro: `POST https://api.cakto.com.br/api/checkout/8dHfzD8/ 500`

## ✅ Solução: Atualizar URL de Retorno na Cakto

O erro ocorre porque a **URL de retorno** na Cakto ainda está configurada como `localhost`, mas a landing page agora está em produção.

### **Passo a Passo:**

1. **Acesse:** https://app.cakto.com.br
2. **Faça login** na sua conta
3. **Vá em:** Produtos → "Construtivo Pós-Obra" (ou o produto correspondente)
4. **Clique na aba:** **"Upsell / Downsell"** (terceira aba)
5. **Localize o campo:** **"Cartão ou Pix aprovado"**
6. **Atualmente está:** 
   ```
   http://localhost:3001/payment/success
   ```
7. **Altere para:**
   ```
   https://serconstrutivo.vercel.app/payment/success
   ```
8. **Certifique-se:**
   - ✅ Usar **HTTPS** (não HTTP)
   - ✅ URL completa: `https://serconstrutivo.vercel.app/payment/success`
   - ✅ Não usar `localhost`
   - ✅ Campo "Esse produto tem uma página de obrigado personalizada ou upsell" está **ATIVADO** (verde)

9. **Clique em:** "Salvar Produto" (botão verde no topo direito)

10. **Aguarde alguns segundos** para a alteração ser processada

11. **Teste novamente:**
    - Acesse: https://serconstrutivo.vercel.app
    - Clique em "Começar Agora"
    - Preencha os dados do cartão
    - Verifique se o pagamento é processado sem erro

---

## ✅ Verificação Rápida

Teste se a URL de retorno está acessível:
1. Abra o navegador
2. Acesse: `https://serconstrutivo.vercel.app/payment/success`
3. **Resultado esperado:** Página deve carregar (mostra "Processando pagamento..." ou similar)
4. **Se der erro 404:** A rota não existe ainda ou o deploy não foi feito

---

## 🔍 Outras Possíveis Causas

Se após atualizar a URL o erro persistir:

### **1. Variáveis de Ambiente na Vercel**

Verifique se estão configuradas:
- Acesse: https://vercel.com/dashboard
- Projeto: **construtivo-pos-landing** (ou nome do projeto)
- Settings → Environment Variables
- Verifique se tem:
  ```
  NEXT_PUBLIC_SYSTEM_URL=https://construtivopos.vercel.app
  NEXT_PUBLIC_LANDING_URL=https://serconstrutivo.vercel.app
  ```
- Se não tiver, adicione e faça **Redeploy**

### **2. Deploy na Vercel**

- Verifique se o último deploy foi bem-sucedido
- Verifique se o deploy inclui a rota `/payment/success`
- Tente fazer um novo deploy se necessário

### **3. Problema Temporário da Cakto**

- Aguarde alguns minutos e tente novamente
- Verifique o status da API da Cakto
- Entre em contato com suporte da Cakto se persistir

---

## 📝 Checklist de Correção

- [ ] Acessou a Cakto e foi na aba "Upsell / Downsell"
- [ ] Localizou o campo "Cartão ou Pix aprovado"
- [ ] Alterou de `http://localhost:3001/payment/success` para `https://serconstrutivo.vercel.app/payment/success`
- [ ] Verificou que está usando HTTPS (não HTTP)
- [ ] Verificou que não tem `localhost` na URL
- [ ] Clicou em "Salvar Produto"
- [ ] Aguardou alguns segundos
- [ ] Testou a URL diretamente no navegador
- [ ] Testou o fluxo completo novamente

---

## 🆘 Se Ainda Não Funcionar

1. **Verifique logs da Cakto:**
   - Dashboard → Minhas Vendas
   - Ver se há mais informações sobre o erro

2. **Contate suporte da Cakto:**
   - Site: https://ajuda.cakto.com.br
   - Informe: ID do checkout `8dHfzD8`
   - Informe: Erro 500 na API
   - Informe: URL de retorno configurada

3. **Teste com outro método de pagamento:**
   - Tente PIX ao invés de cartão
   - Verifique se o erro é específico do cartão

---

**Última atualização:** Janeiro 2025
