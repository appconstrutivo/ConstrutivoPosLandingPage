# ⚙️ Configuração para Produção - Landing Page + Cakto

Este documento descreve os passos necessários para configurar a landing page e a Cakto para produção.

## 🌐 URLs de Produção

### **Sistema Principal (Construtivo Pós)**
```
https://construtivopos.vercel.app/
```

### **Landing Page**
```
https://serconstrutivo.vercel.app/
```

---

## 🔧 Configuração na Vercel (Landing Page)

### **Variáveis de Ambiente**

Acesse: https://vercel.com/dashboard → Seu Projeto → Settings → Environment Variables

Configure as seguintes variáveis para **Production**:

```env
# URL do sistema principal
NEXT_PUBLIC_SYSTEM_URL=https://construtivopos.vercel.app

# URL da landing page
NEXT_PUBLIC_LANDING_URL=https://serconstrutivo.vercel.app

# URLs de Checkout da Cakto
NEXT_PUBLIC_CAKTO_CHECKOUT_1_OBRA=https://pay.cakto.com.br/q2x4si4_708648
NEXT_PUBLIC_CAKTO_CHECKOUT_2_OBRAS=https://pay.cakto.com.br/zxhvhpx
NEXT_PUBLIC_CAKTO_CHECKOUT_3_OBRAS=https://pay.cakto.com.br/3m9pb5b
NEXT_PUBLIC_CAKTO_CHECKOUT_4_OBRAS=https://pay.cakto.com.br/cjad9om
NEXT_PUBLIC_CAKTO_CHECKOUT_5_OBRAS=https://pay.cakto.com.br/34fprra
NEXT_PUBLIC_CAKTO_CHECKOUT_6_OBRAS=https://pay.cakto.com.br/gosdsae
```

### **Passo a Passo na Vercel:**

1. Acesse o dashboard: https://vercel.com/dashboard
2. Selecione o projeto da landing page
3. Vá em **Settings** → **Environment Variables**
4. Clique em **Add New**
5. Adicione cada variável acima
6. Marque como **Production**
7. Clique em **Save**
8. **Faça um novo deploy** para aplicar as mudanças

---

## 🔄 Configuração na Cakto

### **Atualizar URL de Retorno**

⚠️ **CRÍTICO:** Alterar de `localhost` para URL pública!

#### **Passo a Passo:**

1. **Acesse:** https://app.cakto.com.br
2. **Login** na sua conta
3. **Vá em:** Produtos → Seu Produto (ex: "Construtivo Pós-Obra")
4. **Clique na aba:** "Upsell / Downsell"
5. **Localize o campo:** "Cartão ou Pix aprovado"
6. **Altere de:**
   ```
   http://localhost:3001/payment/success
   ```
   **Para:**
   ```
   https://serconstrutivo.vercel.app/payment/success
   ```

7. **Certifique-se:**
   - ✅ Usar **HTTPS** (não HTTP)
   - ✅ URL completa com domínio público
   - ✅ Não usar `localhost`
   - ✅ URL está acessível publicamente

8. **Clique em:** "Salvar Produto" (botão verde no topo direito)

9. **Repita para TODOS os produtos/planos** se necessário

---

## ✅ Checklist de Configuração

### **Antes do Deploy:**
- [ ] URL pública da landing page definida
- [ ] Variáveis de ambiente preparadas
- [ ] URLs de checkout da Cakto verificadas

### **Na Vercel:**
- [ ] Projeto da landing page criado/conectado
- [ ] Variáveis de ambiente configuradas (Production)
- [ ] Deploy realizado
- [ ] Landing page acessível publicamente
- [ ] Página `/payment/success` acessível

### **Na Cakto:**
- [ ] URL de retorno atualizada para URL pública (HTTPS)
- [ ] URL testada no navegador (deve carregar sem erros)
- [ ] Configuração salva
- [ ] Verificado em todos os produtos se necessário

### **Testes:**
- [ ] Acessar landing page pública
- [ ] Testar clique em "Começar Agora"
- [ ] Verificar redirecionamento para Cakto
- [ ] Testar URL de retorno diretamente no navegador
- [ ] Verificar se redireciona corretamente após pagamento (se possível)

---

## 🔍 Verificações Pós-Configuração

### **1. Testar URL de Retorno**

Acesse diretamente no navegador:
```
https://[URL-LANDING]/payment/success
```

**Resultado esperado:**
- ✅ Página carrega sem erros
- ✅ Mostra "Processando pagamento..." ou similar
- ✅ Não mostra erros 404 ou 500

### **2. Verificar Variáveis de Ambiente**

Após o deploy, verifique se as variáveis estão carregando:

Adicione temporariamente no código (remover depois):
```typescript
console.log('Config:', {
  systemUrl: process.env.NEXT_PUBLIC_SYSTEM_URL,
  landingUrl: process.env.NEXT_PUBLIC_LANDING_URL,
});
```

Ou inspecione no navegador (Network tab) para ver as requisições.

### **3. Testar Fluxo Completo**

1. Acesse landing page pública
2. Clique em "Começar Agora" (qualquer plano)
3. Verifique se redireciona para Cakto
4. (Opcional) Complete pagamento de teste
5. Verifique se retorna para `/payment/success`
6. Verifique se redireciona para sistema principal

---

## 🐛 Troubleshooting

### **Erro: Página não encontrada (404)**
- Verifique se a URL da landing page está correta
- Verifique se o deploy foi realizado
- Verifique se a rota `/payment/success` existe

### **Erro: Variáveis de ambiente não funcionam**
- Verifique se estão configuradas na Vercel
- Verifique se estão marcadas como **Production**
- Faça um novo deploy após configurar
- Reinicie o deploy manualmente

### **Erro: CORS ou bloqueio**
- Verifique se está usando HTTPS
- Verifique configurações de CORS na Vercel (se necessário)
- Verifique se a URL está acessível publicamente

### **Erro: Cakto não redireciona**
- Verifique se a URL de retorno está correta na Cakto
- Verifique se está usando HTTPS
- Verifique se a URL está acessível publicamente
- Teste a URL diretamente no navegador

---

## 📝 Notas Importantes

### **URLs Públicas vs Localhost**

**❌ NÃO usar em produção:**
- `http://localhost:3001`
- `http://127.0.0.1:3001`
- URLs com IP local

**✅ USAR em produção:**
- `https://construtivo-pos-landing.vercel.app`
- `https://www.construtivopos.com.br`
- Qualquer URL pública com HTTPS

### **HTTPS Obrigatório**

- A Cakto **exige HTTPS** em produção
- URLs `http://` podem não funcionar
- Certifique-se de que o certificado SSL está válido

### **Ambiente de Desenvolvimento**

Para desenvolvimento local, continue usando:
- `http://localhost:3001` (landing page)
- `http://localhost:3006` (sistema principal)

Use o **modo de teste** (Shift + Clique) para desenvolvimento.

---

## 🔗 Links Úteis

- **Vercel Dashboard:** https://vercel.com/dashboard
- **Cakto Dashboard:** https://app.cakto.com.br
- **Documentação Cakto:** https://ajuda.cakto.com.br

---

**Última atualização:** Janeiro 2025  
**Status:** Pronto para configuração
