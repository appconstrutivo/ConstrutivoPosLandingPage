# 🧪 Guia de Testes - Integração Cakto

Este guia explica como testar a integração com a Cakto **sem precisar fazer compras reais**.

## 🎯 Modo de Teste

Criamos uma página de teste que simula o fluxo completo de pagamento sem passar pela Cakto.

### Como Usar o Modo de Teste

#### Opção 1: Shift + Clique (Recomendado)
1. Na landing page, **pressione e segure a tecla Shift**
2. **Clique em "Começar Agora"** no plano desejado
3. Você será redirecionado para a página de teste que simula o pagamento
4. Após alguns segundos, será redirecionado para `/criar-conta` com os parâmetros

#### Opção 2: Acessar Diretamente
Acesse diretamente a URL de teste com os parâmetros:

```
http://localhost:3001/payment/test?plan_id=one-works&quantidade_obras=1
```

**Parâmetros disponíveis:**
- `plan_id`: `one-works`, `two-works`, `three-works`, `four-works`, `five-works`, `six-works`
- `quantidade_obras`: `1`, `2`, `3`, `4`, `5`, `6`
- `email`: (opcional) Email para teste
- `transaction_id`: (opcional) ID de transação para teste

**Exemplos:**
```
# Plano 1 Obra
http://localhost:3001/payment/test?plan_id=one-works&quantidade_obras=1

# Plano 4 Obras
http://localhost:3001/payment/test?plan_id=four-works&quantidade_obras=4&email=teste@exemplo.com
```

#### Opção 3: Ativar Modo de Teste Permanente

Adicione no arquivo `.env.local`:
```env
NEXT_PUBLIC_TEST_MODE=true
```

Ou no console do navegador:
```javascript
localStorage.setItem('cakto_test_mode', 'true');
```

Para desativar:
```javascript
localStorage.removeItem('cakto_test_mode');
```

## 🔄 Fluxo de Teste Completo

1. **Acesse a landing page**: `http://localhost:3001`
2. **Pressione Shift + Clique** em "Começar Agora" (ou use a URL direta)
3. **Aguarde o redirecionamento** para a página de teste
4. **Aguarde o redirecionamento** para `/criar-conta` no sistema principal
5. **Verifique os parâmetros** na URL:
   ```
   http://localhost:3006/criar-conta?transaction_id=TEST_XXXXX&plan_id=one-works&quantidade_obras=1&email=teste@exemplo.com&test_mode=true
   ```

## 📋 Parâmetros Enviados ao Sistema Principal

Quando usar o modo de teste, os seguintes parâmetros serão enviados:

- `transaction_id`: `TEST_` + timestamp (ex: `TEST_1704892800000`)
- `plan_id`: ID do plano selecionado
- `quantidade_obras`: Quantidade de obras do plano
- `email`: `teste@exemplo.com` (ou o email fornecido na URL)
- `test_mode`: `true` (flag para indicar que é teste)

## ⚠️ Importante

- **O modo de teste não processa pagamentos reais**
- **Nenhuma transação é criada na Cakto**
- **Use apenas para desenvolvimento e testes**
- **Remova ou desative o modo de teste em produção**

## 🔍 Verificar se Está em Modo de Teste

No sistema principal, você pode verificar se a requisição veio do modo de teste:

```javascript
// No sistema principal (Construtivo Pós)
const isTestMode = searchParams.get('test_mode') === 'true';

if (isTestMode) {
  // Lógica para modo de teste (não validar transação real)
  console.log('Modo de teste ativado');
} else {
  // Lógica normal (validar transação na Cakto)
  console.log('Modo de produção - validar transação');
}
```

## 🎨 Diferenças Visuais

A página de teste mostra:
- "Simulando pagamento..." em vez de "Processando pagamento..."
- "Pagamento simulado com sucesso!" em vez de "Pagamento confirmado!"
- Mensagem indicando que é modo de teste

## 🚀 Testes com Cakto Real (Quando Necessário)

Se precisar testar com a Cakto real:

1. **Use valores baixos** nos produtos de teste na Cakto (ex: R$ 0,01)
2. **Configure reembolso automático** se possível
3. **Use cartões de teste** se a Cakto fornecer (consulte a documentação)
4. **Teste apenas quando necessário** para validar a integração real

## 📚 Referências

- [Documentação da Cakto](https://ajuda.cakto.com.br)
- [Webhooks da Cakto](https://ajuda.cakto.com.br/pt/article/como-funcionam-os-webhooks-1l9m78k/)
