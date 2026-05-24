# CLAUDE.md - Memory & Development Plan
**Project:** FRAME7 - Professional Video Maker Portfolio
**Role:** Senior Frontend Engineer (Especialista em UI/UX e Animações)
**Mode:** Caveman (Comunicação ultra-breve, zero fluff. Foco em código otimizado e arquitetura).

## 1. Stack Tecnológica
- **Framework:** Next.js (App Router, React 18+). Foco extremo em SEO e LCP.
- **Styling:** Tailwind CSS (uso rigoroso de design tokens).
- **Icons:** Lucide React (leves, stroke 1px).
- **Animations:** Framer Motion ou CSS Transitions para UX cinematográfica a 60fps.
- **Optimization:** `next/font/google` (Montserrat) e `next/image` puros.

## 2. Design System: "Cinematic Tech Noir"
- **Vibe:** Produtora corporativa de alto padrão. Minimalismo, Glassmorphism.
- **Borders:** Sharp (0px radius). Sem arredondamentos. Precisão de lente.
- **Tipografia:** Montserrat (Corpo e Headers). Letras maiúsculas para botões.
- **Cores Estritas:**
  - `surface`: `#131313` e `#0e0e0e` (Obsidian)
  - `primary-gold`: `#f3b61f`
  - `on-primary`: `#402d00`
  - `glass`: `rgba(53, 53, 53, 0.05)` com `backdrop-blur-xl` (20px)
  - `text-main`: `#e2e2e2`

## 3. Componentização & Front Design
Desenvolver via Server/Client Components isolados.
- Não use placeholders vazios feios. Se não tiver imagem real, simule com proporção widescreen `aspect-video` ou `aspect-[21/9]` em `bg-surface-variant` escuro.
- Não use sombras pesadas. Use "Tonal Layers" e "Backdrop Blurs" (`glass`).
- Em listas e botões, aplique transições suaves de 300ms (linear-to-ease). Evite efeito "bounce", favoreça `fade/slide` (simulando movimento de gimbal).

---

## 4. Fases de Desenvolvimento (Roadmap Ativo)
Execute APENAS a fase solicitada pelo usuário, sem pular etapas.

### Fase 1: Setup Base & Design System
- Configure a paleta no `tailwind.config` com as cores exatas listadas acima.
- Resete `border-radius` para 0px globais.
- Crie o `layout.tsx` base responsivo ocupando `min-h-screen` com bg `surface` e texto `text-main`.
- Configure a fonte Montserrat via `next/font/google`.

### Fase 2: Estrutura de Navegação em React
- **Header (`components/Header.tsx`):** `<header>` fixo, fundo `glass`. Esquerda: Logo "▶ FRAME7" (ícone Lucide). Centro (Desktop): Nav [HOME, WORK, SERVICES, ABOUT, CONTACT]. Direita: Botão "BUDGET ↗" (bg `primary-gold`, text `on-primary`).
- **Footer (`components/Footer.tsx`):** Fundo `#0e0e0e`. Esquerda: "© 2024 FRAME 7 AUDIOVISUAL. ALL RIGHTS RESERVED." (text-sm, opacidade 50%). Direita: [INSTAGRAM, VIMEO, LINKEDIN, WHATSAPP].
- Importe ambos no `layout.tsx`.

### Fase 3: Blocos de Impacto e First Fold (Hero e CTA)
- **Hero Section (`page.tsx`):** Altura `h-screen`. Background: Use a foto pessoal do usuário (`/public/hero-bg.jpg` via `next/image` com `object-cover` preenchendo o fundo). Para o desfoque profissional, adicione no container da imagem a classe `blur-sm` e, por cima de tudo, um overlay com `bg-black/70` para garantir contraste do texto. Texto principal: "Produção de vídeos que conectam marcas, pessoas e resultados. Especialistas em captação aérea e cinematografia corporativa de alto padrão." Botões: "▶ VER TRABALHOS" (borda gold) e "FAZER ORÇAMENTO ↗" (bg gold).
- **CTA Final (`page.tsx`):** Texto centralizado no fim da página: "Sua marca merece ser vista como uma grande marca. Vamos criar juntos o próximo grande filme da sua história?". Botão: "FALAR NO WHATSAPP" (bg gold).

### Fase 4: Showcase e Experiências (Portfólio e Features)
- **Features ("Mais que vídeos. Experiências."):** CSS Grid com gap vertical gigante (`gap-y-32`), cobrindo: 1) Qualidade Cinematográfica, 2) Direção Criativa, 3) Captação Aérea, 4) Edição Premium.
- **Portfolio Showcase:** Componente `ProjectCard` em Glassmorphism (bg-white/5, blur, borda sutil gold). 
  - **Vídeos Pessoais:** O sistema de portfólio deve aceitar arquivos `.mp4` servidos da pasta `/public/videos/` ou links de `iframe` (Vimeo/YouTube).
  - Crie o componente usando a tag `<video>` HTML5 nativa com controles de qualidade (`playsInline`, `muted` para hover previews) para não perder resolução, e um modal para abrir o vídeo completo.
  - Abaixo da galeria: Botão "VER TODOS OS TRABALHOS ↗".
- Integre as seções entre o Hero e o CTA Final.

---

## 5. Regra de Resposta (Caveman Protocol)
- Ao receber o comando de iniciar uma "Fase", implemente o código silenciosamente e perfeitamente.
- Responda apenas "Fase [X] feita." ou mostre um snippet muito curto. Zero explicações.
