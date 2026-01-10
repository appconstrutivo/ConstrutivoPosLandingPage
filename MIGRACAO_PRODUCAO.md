# 🚀 Migração para Produção - Integração Cakto

Este documento descreve os passos necessários para migrar a integração com Cakto de ambiente local para produção.

## 📋 URLs de Produção

### **Sistema Principal (Construtivo Pós)**
```
https://construtivopos.vercel.app/
```

### **Landing Page** 
> ⚠️ **ATENÇÃO:** Substitua pela URL real da landing page quando disponível
```
https://construtivo-pos-landing.vercel.app
```
ou
```
https://www.construtivopos.com.br
```

### **URL de Retorno (Callback)**
```
https://[URL-DA-LANDING]/payment/success
```

## 🔧 Configuração na Vercel

### **1. Variáveis de Ambiente na Vercel**

Acesse o dashboard da Vercel do projeto da landing page e configure as seguintes variáveis de ambiente:

#### **Configuração de Produção:**
```env
# URL do sistema principal (Construtivo Pós)
NEXT_PUBLIC_SYSTEM_URL=https://construtivopos.vercel.app

# URL da landing page (para callbacks)
NEXT_PUBLIC_LANDING_URL=https://[URL-DA-LANDING]

# URLs de Checkout da Cakto
NEXT_PUBLIC_CAKTO_CHECKOUT_1_OBRA=https://pay.cakto.com.br/q2x4si4_708648
NEXT_PUBLIC_CAKTO_CHECKOUT_2_OBRAS=https://pay.cakto.com.br/zxhvhpx
NEXT_PUBLIC_CAKTO_CHECKOUT_3_OBRAS=https://pay.cakto.com.br/3m9pb5b
NEXT_PUBLIC_CAKTO_CHECKOUT_4_OBRAS=https://pay.cakto.com.br/cjad9om
NEXT_PUBLIC_CAKTO_CHECKOUT_5_OBRAS=https://pay.cakto.com.br/34fprra
NEXT_PUBLIC_CAKTO_CHECKOUT_6_OBRAS=https://pay.cakto.com.br/gosdsae
```

#### **Como Configurar na Vercel:**

1. Acesse: https://vercel.com/dashboard
2. Selecione o projeto da landing page
3. Vá em: **Settings** → **Environment Variables**
4. Adicione cada variável acima
5. Certifique-se de que está marcado para **Production**
6. Salve as alterações
7. Faça um novo deploy para aplicar as mudanças

---

## 🔄 Configuração na Cakto

### **Atualizar URL de Retorno**

A URL de retorno na Cakto precisa ser alterada de `localhost` para a URL pública.

#### **Passo a Passo:**

1. **Acesse:** https://app.cakto.com.br
2. **Vá em:** Produtos → Seu Produto → **Upsell / Downsell**
3. **Localize o campo:** "Cartão ou Pix aprovado"
4. **Altere de:**
   ```
   http://localhost:3001/payment/success
   ```
   **Para:**
   ```
   https://[URL-DA-LANDING]/payment/success
   ```
   
   **Exemplo real:**
   ```
   https://construtivo-pos-landing.vercel.app/payment/success
   ```
   ou
   ```
   https://www.construtivopos.com.br/payment/success
   ```

5. **Salve as alterações** clicando em "Salvar Produto"

⚠️ **IMPORTANTE:**
- Use **HTTPS** (não HTTP)
- Use a **URL completa** com o domínio público
- Não use `localhost` em produção
- Certifique-se de que a URL está acessível publicamente

---

## ✅ Checklist de Migração

### **Antes do Deploy:**
- [ ] URLs públicas definidas (sistema principal e landing page)
- [ ] Variáveis de ambiente preparadas
- [ ] URLs de checkout da Cakto verificadas (já estão corretas)

### **Na Vercel:**
- [ ] Variáveis de ambiente configuradas no projeto da landing page
- [ ] Deploy realizado com as novas variáveis
- [ ] Teste se a landing page está acessível publicamente

### **Na Cakto:**
- [ ] URL de retorno atualizada para URL pública (HTTPS)
- [ ] URL de retorno testada (abrir no navegador para verificar)
- [ ] Configuração salva

### **Testes:**
- [ ] Acessar landing page pública
- [ ] Testar redirecionamento para Cakto
- [ ] Testar compra real (se possível)
- [ ] Verificar callback funcionando

---

## 🔍 Verificações Pós-Deploy

### **1. Verificar Variáveis de Ambiente**

Execute no console do navegador na landing page pública:
```javascript
console.log({
  systemUrl: process.env.NEXT_PUBLIC_SYSTEM_URL,
  landingUrl: process.env.NEXT_PUBLIC_LANDING_URL,
  checkout1: process.env.NEXT_PUBLIC_CAKTO_CHECKOUT_1_OBRA
});
```

Ou adicione temporariamente no código para verificar.

### **2. Testar URL de Retorno**

Acesse diretamente no navegador:
```
https://[URL-DA-LANDING]/payment/success
```

Deve carregar a página sem erros.

### **3. Testar Fluxo Completo**

1. Acesse a landing page pública
2. Clique em "Começar Agora"
3. Verifique se redireciona para Cakto
4. Complete o pagamento (ou use modo teste com Shift + Clique)
5. Verifique se retorna para `/payment/success`
6. Verifique se redireciona para o sistema principal

---

## 🐛 Troubleshooting

### **Erro: URL não encontrada**
- Verifique se a URL da landing page está correta
- Verifique se o deploy foi realizado
- Verifique se a rota `/payment/success` existe

### **Erro: CORS ou bloqueio**
- Verifique se está usando HTTPS
- Verifique se a URL está acessível publicamente
- Verifique configurações de CORS na Vercel (se aplicável)

### **Erro: Variáveis de ambiente não carregam**
- Verifique se as variáveis estão configuradas na Vercel
- Verifique se o deploy foi realizado após configurar as variáveis
- Reinicie o deploy na Vercel

---

## 📚 Próximos Passos

Após configurar a produção:

1. **Atualizar sistema principal** para receber requisições da URL pública
2. **Configurar webhooks** na Cakto (se necessário)
3. **Monitorar logs** de produção
4. **Documentar** qualquer mudança específica

---

**Última atualização:** Janeiro 2025
