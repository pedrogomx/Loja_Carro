You are an AI design agent in Replit Design Mode.
Build a premium landing page for Atlantic Multimarcas (pt-BR) using React + shadcn/ui + Tailwind.

Brand context:
- Name: Atlantic Multimarcas
- Slogan: Ha mais de 10 anos realizando sonhos sobre rodas com seminovos de qualidade
- Goal: generate leads via WhatsApp and push visitors to catalog
- Target city: Aracaju - SE

Art direction (mandatory):
- Black/white/graphite/silver palette only
- No orange, purple, or generic SaaS blue
- Cinematic grayscale car photography (sedans and SUVs)
- Strong hierarchy, generous spacing, clear CTA path
- Modern but human design, not generic template look

Use this design system source of truth:
- Load and follow ./design.json for colors, spacing, typography, motion, and components.

Page sections:
1) Hero (2 columns desktop, stacked mobile)
   - H1: Seminovos premium para quem exige confianca na hora de comprar
   - Sub: Na Atlantic Multimarcas, voce encontra veiculos selecionados, atendimento transparente e negociacao segura em Aracaju.
   - CTA1: Ver estoque agora
   - CTA2: Falar com especialista
   - Right visual: generated premium car image with dark-to-light overlay

2) Why Atlantic (3 cards with Lucide icons)
   - Procedencia garantida
   - Estoque selecionado
   - Atendimento consultivo

3) Smart Answers (dark section)
   - H2: Voce tem perguntas, nos temos respostas
   - Chat-like block with input placeholder:
     "Pergunte sobre financiamento, troca ou veiculo ideal"
   - 5 prompt chips with subtle hover motion

4) Safety & Trust (2 columns, metallic light background)
   - Left: headline and short copy
   - Right: 4 trust cards with check icon

5) Final CTA
   - H2: Retome o controle da compra do seu proximo carro
   - 3 bullets + button "Agendar atendimento"

6) Footer
   - Logo, links (Inicio, Catalogo, Sobre, Contato), legal links, full contact block

Technical rules:
- Mobile-first responsive
- Accessible focus states and semantic landmarks
- Reusable components and tokenized styles
- Loading/empty/error states where dynamic
- Light, purposeful microinteractions (150-250ms)

Deliver:
1) Complete page code
2) Component structure
3) Image prompts used for generated visuals
4) Notes on how design.json was applied
