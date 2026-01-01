# 📸 Guia: Como Adicionar Imagens e Vídeos

## ✅ Opção Recomendada: Assets Estáticos (Pasta `public/`)

**Não é necessário banco de dados!** Basta colocar os arquivos na pasta `public/`.

---

## 📁 Estrutura de Pastas Recomendada

```
public/
├── images/
│   ├── hero/
│   │   └── hero-dashboard.jpg (ou .png)
│   ├── features/
│   │   ├── vistorias.jpg
│   │   ├── manutencoes.jpg
│   │   ├── multiplas-obras.jpg
│   │   ├── entregas-chaves.jpg
│   │   ├── checklist.jpg
│   │   ├── laudos-pdf.jpg
│   │   ├── assinatura-digital.jpg
│   │   ├── gestao-clientes.jpg
│   │   ├── links-moradores.jpg
│   │   └── mobile.jpg
│   ├── screenshots/
│   │   ├── dashboard.jpg
│   │   ├── vistoria-detalhe.jpg
│   │   ├── manutencao-lista.jpg
│   │   ├── multiplas-obras.jpg
│   │   └── ...
│   ├── problems/
│   │   ├── desorganizacao.jpg
│   │   ├── manutencoes-sem-controle.jpg
│   │   └── ...
│   └── logos/
│       ├── logo-construtivo-pos.svg (ou .png)
│       ├── favicon.ico
│       └── apple-touch-icon.png
└── videos/
    ├── demo-principal.mp4
    └── demo-features/
        ├── multiplas-obras.mp4
        ├── manutencoes.mp4
        └── ...
```

---

## 🖼️ Como Adicionar Imagens

### 1. Coloque o arquivo na pasta `public/images/`

### 2. Use no componente com Next.js Image (otimizado):

```tsx
import Image from 'next/image';

// Exemplo no componente Hero
<Image
  src="/images/hero/hero-dashboard.jpg"
  alt="Dashboard do Construtivo Pós"
  width={1920}
  height={1080}
  priority // Para imagens acima do fold
  className="rounded-2xl"
/>
```

### 3. Ou use img tradicional (menos otimizado):

```tsx
<img 
  src="/images/features/vistorias.jpg" 
  alt="Gestão de Vistorias"
  className="rounded-lg"
/>
```

---

## 🎥 Como Adicionar Vídeos

### Opção 1: Vídeo Local (arquivo MP4)

```tsx
// No componente VideoDemo.tsx
<video
  src="/videos/demo-principal.mp4"
  controls
  className="w-full rounded-lg"
  poster="/images/videos/poster-demo.jpg" // Thumbnail
>
  Seu navegador não suporta vídeos HTML5.
</video>
```

### Opção 2: YouTube/Vimeo (Recomendado para vídeos grandes)

```tsx
// Use react-player (já está instalado)
import ReactPlayer from 'react-player/youtube';

<ReactPlayer
  url="https://www.youtube.com/watch?v=SEU_VIDEO_ID"
  controls
  width="100%"
  height="100%"
/>
```

**Vantagens do YouTube/Vimeo:**
- ✅ Não aumenta o tamanho do build
- ✅ Streaming otimizado
- ✅ CDN automático
- ✅ Analytics integrado

---

## 📋 Checklist de Imagens Necessárias

### Prioridade Alta (Essenciais):
- [ ] **Hero Image**: `/images/hero/hero-dashboard.jpg` (1920x1080px)
- [ ] **Logo**: `/images/logos/logo-construtivo-pos.svg` (alta resolução)
- [ ] **Favicon**: `/public/favicon.ico` (32x32px ou 64x64px)

### Prioridade Média (Importantes):
- [ ] **Screenshots de Features**:
  - [ ] Vistorias (`/images/features/vistorias.jpg`)
  - [ ] Manutenções (`/images/features/manutencoes.jpg`)
  - [ ] Múltiplas Obras (`/images/features/multiplas-obras.jpg`)
  - [ ] Entregas de Chaves (`/images/features/entregas-chaves.jpg`)
  - [ ] Links para Moradores (`/images/features/links-moradores.jpg`)

### Prioridade Baixa (Opcionais):
- [ ] Ilustrações de problemas
- [ ] Screenshots detalhados
- [ ] Mockups de dispositivos

---

## 🎬 Checklist de Vídeos Necessários

### Prioridade Alta:
- [ ] **Vídeo Demo Principal**: `/videos/demo-principal.mp4` (3-4 min)
  - Ou URL do YouTube/Vimeo

### Prioridade Média (Opcionais):
- [ ] Demo de Manutenções
- [ ] Demo de Múltiplas Obras
- [ ] Demo de Links para Moradores

---

## 💡 Dicas de Otimização

### Imagens:
1. **Formato**: Use JPEG para fotos, PNG para logos/ícones, WebP quando possível
2. **Tamanho**: Comprima antes de adicionar (use TinyPNG, Squoosh, etc.)
3. **Dimensões**: 
   - Hero: 1920x1080px (máx)
   - Features: 1200x800px
   - Thumbnails: 400x300px
4. **Peso**: Tente manter abaixo de 500KB por imagem (200KB ideal)

### Vídeos:
1. **Formato**: MP4 (H.264) é mais compatível
2. **Resolução**: 1920x1080 (Full HD) é suficiente
3. **Peso**: Se local, tente manter abaixo de 50MB
4. **Recomendação**: Use YouTube/Vimeo para vídeos maiores que 10MB

---

## 🚀 Deploy

### Vercel (Recomendado):
- ✅ Suporta até 100MB de assets estáticos
- ✅ Otimização automática de imagens Next.js
- ✅ CDN global incluído
- ✅ Gratuito para projetos pessoais

### Outros Hostings:
- **Netlify**: Similar ao Vercel
- **AWS Amplify**: Mais configuração, mas escalável
- **Cloudflare Pages**: CDN excelente

---

## 🔄 Alternativa: CDN/Cloud Storage (Futuro)

Se precisar de mais performance ou otimização automática, considere:

### Cloudinary (Recomendado):
```tsx
// Instalar: npm install next-cloudinary
import { CldImage } from 'next-cloudinary';

<CldImage
  src="construtivo-pos/hero-dashboard"
  width={1920}
  height={1080}
  alt="Dashboard"
/>
```

**Vantagens:**
- ✅ Otimização automática
- ✅ Transformações on-the-fly
- ✅ CDN global
- ✅ Plano gratuito generoso

### Vercel Blob:
```tsx
// Integrado com Vercel
// Upload via interface ou API
```

---

## ❓ FAQ

**P: Preciso de banco de dados?**  
R: Não! Use a pasta `public/` para assets estáticos.

**P: Qual o tamanho máximo?**  
R: Vercel permite ~100MB. Para vídeos grandes, use YouTube/Vimeo.

**P: Como otimizar imagens?**  
R: Use Next.js Image component (já otimiza automaticamente).

**P: Posso atualizar imagens sem redeploy?**  
R: Não com assets estáticos. Para isso, use CMS ou CDN.

**P: Vídeos no YouTube são melhores?**  
R: Sim, para vídeos maiores que 10MB. YouTube oferece CDN e streaming otimizado.

---

## 📝 Próximos Passos

1. ✅ Organize suas imagens na pasta `public/images/`
2. ✅ Adicione os vídeos em `public/videos/` ou use YouTube/Vimeo
3. ✅ Atualize os componentes para usar os caminhos corretos
4. ✅ Teste localmente com `npm run dev`
5. ✅ Faça deploy e teste em produção

---

**Dica Final**: Comece simples com assets estáticos. Você sempre pode migrar para CDN depois se necessário! 🚀

