# 🔧 Variáveis de Ambiente para Vercel

Configure estas variáveis no painel da Vercel para produção:

## 📋 Variáveis Obrigatórias

### URLs do Sistema
```
NEXT_PUBLIC_SYSTEM_URL=https://construtivopos.vercel.app
NEXT_PUBLIC_LANDING_URL=https://serconstrutivo.vercel.app
```

### URLs de Checkout da Cakto
```
NEXT_PUBLIC_CAKTO_CHECKOUT_1_OBRA=https://pay.cakto.com.br/q2x4si4_708648
NEXT_PUBLIC_CAKTO_CHECKOUT_2_OBRAS=https://pay.cakto.com.br/zxhvhpx
NEXT_PUBLIC_CAKTO_CHECKOUT_3_OBRAS=https://pay.cakto.com.br/3m9pb5b
NEXT_PUBLIC_CAKTO_CHECKOUT_4_OBRAS=https://pay.cakto.com.br/cjad9om
NEXT_PUBLIC_CAKTO_CHECKOUT_5_OBRAS=https://pay.cakto.com.br/34fprra
NEXT_PUBLIC_CAKTO_CHECKOUT_6_OBRAS=https://pay.cakto.com.br/gosdsae
```

## 📝 Passo a Passo na Vercel

1. Acesse: https://vercel.com/dashboard
2. Selecione o projeto: **construtivo-pos-landing** (ou nome do projeto)
3. Vá em: **Settings** → **Environment Variables**
4. Para cada variável acima:
   - Clique em **Add New**
   - Cole o nome da variável (ex: `NEXT_PUBLIC_CAKTO_CHECKOUT_1_OBRA`)
   - Cole o valor (ex: `https://pay.cakto.com.br/zxhvhpx`)
   - Selecione **Production** (e **Preview** se necessário)
   - Clique em **Save**

5. **IMPORTANTE:** Após adicionar todas as variáveis:
   - Vá em **Deployments**
   - Clique nos **3 pontos** no último deployment
   - Selecione **Redeploy** para aplicar as novas variáveis

## ✅ Verificação

Após configurar e fazer redeploy:
- Acesse: https://serconstrutivo.vercel.app
- Clique em "Começar Agora" em qualquer plano
- Deve redirecionar para o checkout da Cakto (sem erro)

## 🔍 Se o erro persistir

1. Verifique se todas as variáveis foram adicionadas
2. Verifique se estão marcadas como **Production**
3. Verifique se o redeploy foi realizado
4. Aguarde alguns minutos para o deploy completar
5. Limpe o cache do navegador (Ctrl+Shift+R)
