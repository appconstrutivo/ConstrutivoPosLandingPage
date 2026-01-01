# 🏗️ Construtivo Pós - Landing Page

Landing page moderna e profissional para o **Construtivo Pós** - Sistema SaaS multitenante de gestão de pós-obra para construção civil.

## 🚀 Características

- ✅ **100% Responsivo** - Funciona perfeitamente em smartphones, tablets e desktops
- ✅ **Internacionalizado** - Suporte a Português (pt-BR), Inglês (en-US) e Espanhol (es-ES)
- ✅ **Moderno** - Next.js 14, TypeScript, TailwindCSS
- ✅ **Performance Otimizada** - Animações suaves com Framer Motion
- ✅ **SEO Otimizado** - Meta tags, Open Graph, Twitter Cards
- ✅ **Acessibilidade** - WCAG AA compliant
- ✅ **Type-Safe** - TypeScript em todo o projeto

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd construtivo-pos-landing
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
construtivo-pos-landing/
├── app/
│   ├── layout.tsx          # Layout principal com SEO
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globais
├── components/
│   ├── Header.tsx          # Cabeçalho com navegação
│   ├── Hero.tsx            # Seção hero
│   ├── Problems.tsx        # Seção de problemas
│   ├── Solution.tsx        # Seção de solução
│   ├── Features.tsx        # Grid de funcionalidades
│   ├── VideoDemo.tsx       # Vídeo demonstrativo
│   ├── Benefits.tsx        # Seção de benefícios
│   ├── DetailedFeatures.tsx # Funcionalidades em detalhe
│   ├── Testimonials.tsx    # Depoimentos
│   ├── Comparison.tsx      # Tabela comparativa
│   ├── Pricing.tsx         # Seção de preços
│   ├── FAQ.tsx             # Perguntas frequentes
│   ├── FinalCTA.tsx        # Call-to-action final
│   └── Footer.tsx          # Rodapé
├── locales/
│   ├── pt-BR.json          # Traduções em português
│   ├── en-US.json          # Traduções em inglês
│   └── es-ES.json          # Traduções em espanhol
├── lib/
│   └── i18n.ts             # Utilitários de internacionalização
├── hooks/
│   └── useLanguage.ts      # Hook para gerenciar idioma
└── types/
    └── index.ts            # Tipos TypeScript
```

## 🌐 Internacionalização

O projeto suporta três idiomas:
- **Português (pt-BR)** - Idioma padrão
- **English (en-US)** - Inglês americano
- **Español (es-ES)** - Espanhol

O idioma é gerenciado através de cookies e pode ser alterado no header através do seletor de idioma.

## 🎨 Personalização

### Cores

As cores podem ser personalizadas no arquivo `tailwind.config.ts`:

```typescript
colors: {
  primary: '#2563eb',      // Azul principal
  secondary: '#10b981',    // Verde
  accent: '#f59e0b',       // Laranja/Amarelo
}
```

### Conteúdo

O conteúdo da landing page está nos arquivos JSON em `locales/`. Edite os arquivos correspondentes para alterar textos.

### Imagens e Vídeos

Substitua os placeholders por imagens e vídeos reais:
- Screenshots do sistema em `public/images/screenshots/`
- Vídeo demo em `components/VideoDemo.tsx` (linha com `videoUrl`)

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run start` - Inicia servidor de produção
- `npm run lint` - Executa o linter

## 🔗 Links Importantes

- **App Principal**: https://app.construtivopos.com.br
- **Criar Conta**: https://app.construtivopos.com.br/criar-conta

## 📸 Imagens e Vídeos Necessários

Para completar a landing page, você precisa adicionar:

### Imagens
- [ ] Hero image/screenshot do dashboard (1920x1080px)
- [ ] Screenshots das funcionalidades principais
- [ ] Logo da empresa (alta resolução)
- [ ] Favicon
- [ ] Open Graph image (1200x630px)

### Vídeos
- [ ] Vídeo demonstrativo principal (2-3 minutos)
- [ ] Thumbnail do vídeo

## 🚢 Deploy

### Vercel (Recomendado)

1. Faça push do código para o GitHub
2. Importe o projeto no Vercel
3. Configure as variáveis de ambiente (se necessário)
4. Deploy automático a cada push

### Outros Plataformas

O projeto é compatível com qualquer plataforma que suporte Next.js:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Entre outros

## 🔍 SEO

O projeto inclui:
- Meta tags otimizadas
- Open Graph tags
- Twitter Card tags
- Sitemap.xml (gerado automaticamente)
- Structured data (JSON-LD) - pode ser adicionado

## 📊 Analytics

Para adicionar Google Analytics, edite `app/layout.tsx` e adicione o script do GA4 no `<head>`.

## 🤝 Contribuindo

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto é proprietário e confidencial.

## 📞 Suporte

Para suporte, entre em contato através do email ou site oficial.

---

**Desenvolvido com ❤️ para Construtivo Pós**

