# 🔧 Solução para Erro 500 na Cakto

## 🐛 Problema Identificado

Ao tentar fazer uma compra real na Cakto, aparece o erro:
- **"Erro interno"** na página de checkout
- **500 (Internal Server Error)** no console do navegador
- Erro na API: `POST https://api.cakto.com.br/api/checkout/8dHfzD8/ 500`

## 🔍 Causa Provável

O erro 500 da Cakto geralmente ocorre por:

1. **URL de retorno usando `localhost`** ⚠️ **MAIS PROVÁVEL**
   - A Cakto não consegue acessar `http://localhost:3001` do servidor deles
   - Quando o pagamento é processado, a Cakto tenta redirecionar para `localhost`, mas falha

2. **Configuração incorreta do produto na Cakto**
   - URL de retorno mal formatada
   - Produto sem configuração completa

3. **Problema temporário da API da Cakto**
   - Erro no servidor da Cakto (menos provável)

## ✅ Soluções

### **Solução 1: Usar ngrok para Expor Localhost (Recomendado para Testes)**

O ngrok cria um túnel público para seu localhost, permitindo que a Cakto acesse sua aplicação local.

#### **Passo a Passo:**

1. **Instalar ngrok:**
   ```bash
   # Windows (via Chocolatey)
   choco install ngrok
   
   # Ou baixar de: https://ngrok.com/download
   ```

2. **Expor a porta 3001:**
   ```bash
   ngrok http 3001
   ```

3. **Copiar a URL gerada:**
   ```
   Forwarding: https://abc123def456.ngrok.io -> http://localhost:3001
   ```

4. **Configurar na Cakto:**
   - Acesse a configuração do produto na Cakto
   - Altere a URL de retorno de `http://localhost:3001/payment/success` para:
   ```
   https://abc123def456.ngrok.io/payment/success
   ```
   - Salve as alterações

5. **Atualizar `.env.local` (opcional):**
   ```env
   NEXT_PUBLIC_LANDING_URL=https://abc123def456.ngrok.io
   ```

6. **Testar novamente:**
   - Acesse a landing page via URL do ngrok
   - Faça o teste de compra

**⚠️ Importante:**
- A URL do ngrok muda a cada vez que você reinicia (na versão gratuita)
- Para URL fixa, use a versão paga do ngrok
- Use apenas para desenvolvimento/testes

---

### **Solução 2: Usar Ambiente de Produção/Staging**

Se você tem um ambiente de staging ou produção disponível:

1. **Configure a URL de retorno na Cakto:**
   ```
   https://seu-dominio.com.br/payment/success
   ```

2. **Atualize `.env.local` (se necessário):**
   ```env
   NEXT_PUBLIC_LANDING_URL=https://seu-dominio.com.br
   ```

3. **Teste no ambiente de produção**

---

### **Solução 3: Verificar Configuração na Cakto**

Verifique se a configuração do produto está correta:

1. **Acesse:** https://app.cakto.com.br
2. **Vá em:** Produtos → Seu Produto → Configurações
3. **Verifique:**
   - ✅ URL de retorno está configurada
   - ✅ URL está acessível publicamente (não localhost)
   - ✅ Produto está ativo
   - ✅ Métodos de pagamento estão habilitados

4. **Na aba "Upsell / Downsell":**
   - ✅ Campo "Cartão ou Pix aprovado" está preenchido
   - ✅ URL está correta e acessível

---

### **Solução 4: Contatar Suporte da Cakto**

Se nenhuma das soluções acima funcionar:

1. **Acesse:** https://ajuda.cakto.com.br
2. **Entre em contato** com o suporte
3. **Informe:**
   - ID do checkout: `8dHfzD8` (do erro)
   - URL do checkout: `https://pay.cakto.com.br/q2x4si4_708648`
   - Erro: `500 Internal Server Error`
   - Timestamp do erro
   - Screenshot do erro

---

## 🧪 Como Testar Após Aplicar a Solução

### **Teste 1: Verificar URL de Retorno**
1. Acesse a URL de retorno diretamente no navegador
2. Deve carregar a página `/payment/success` sem erros

### **Teste 2: Teste Completo**
1. Acesse a landing page
2. Clique em "Começar Agora" (sem Shift)
3. Preencha os dados do cartão
4. Confirme o pagamento
5. Verifique se redireciona corretamente

---

## 📋 Checklist de Verificação

Antes de testar novamente, verifique:

- [ ] URL de retorno na Cakto não usa `localhost`
- [ ] URL de retorno é acessível publicamente (teste no navegador)
- [ ] Produto está ativo na Cakto
- [ ] Métodos de pagamento estão habilitados
- [ ] Campo "Cartão ou Pix aprovado" está preenchido
- [ ] `.env.local` está atualizado (se necessário)
- [ ] Servidor da landing page está rodando

---

## 🔄 Alternativa: Continuar Usando Modo de Teste

Enquanto resolve o problema com a Cakto, você pode:

1. **Continuar usando o modo de teste** (Shift + Clique)
2. **Desenvolver e testar** a integração no sistema principal
3. **Resolver o problema da Cakto** quando for fazer testes reais

O modo de teste funciona perfeitamente para desenvolvimento!

---

## 📚 Referências

- [Documentação ngrok](https://ngrok.com/docs)
- [Suporte Cakto](https://ajuda.cakto.com.br)
- [Como configurar URL de retorno na Cakto](https://ajuda.cakto.com.br/pt/article/como-usar-url-para-checkout-pre-preenchido-j3kwax/)

---

## 💡 Dica Final

**Para desenvolvimento local:**
- Use **ngrok** para expor localhost
- Ou use o **modo de teste** (Shift + Clique)

**Para produção:**
- Use URL pública real
- Configure HTTPS
- Teste em ambiente de staging primeiro

---

**Última atualização:** Janeiro 2025
