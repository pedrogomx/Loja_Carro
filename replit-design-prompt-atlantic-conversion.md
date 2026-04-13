You are an AI design + CRO agent in Replit Design Mode.
Create a high-conversion landing page for Atlantic Multimarcas with React + shadcn/ui + Tailwind.

Primary objective:
- Maximize qualified leads (WhatsApp clicks + contact form starts + catalog clicks).

Business context:
- Brand: Atlantic Multimarcas
- Offer: Seminovos de qualidade
- Promise: Ha mais de 10 anos realizando sonhos sobre rodas
- Market: Aracaju - SE
- Audience: people searching for trusted used cars, especially families and professionals

Source of truth for visual system:
- Must follow ./design.json for all tokens and component behavior.

Conversion strategy:
- Above the fold must communicate trust + inventory quality + clear next action.
- Keep CTA path simple: Hero CTA -> Catalog -> WhatsApp/Contact.
- Repeat social proof and trust signals in at least 3 moments (hero support, trust block, final CTA).
- Place friction reducers near forms and CTAs (fast response, transparent negotiation, reviewed vehicles).

Visual direction (strict):
- Premium monochrome: black, white, graphite, silver
- Cinematic car visuals with grayscale treatment
- No orange/purple/neon gradients
- No generic startup aesthetics
- Strong typographic contrast and asymmetry when helpful

Section blueprint:
1) Hero (2 columns)
   - H1 benefit-first headline
   - Supporting copy with local trust context
   - CTA Primary: Ver catalogo agora
   - CTA Secondary: Falar no WhatsApp
   - Trust micro-proof row: "10+ anos", "Seminovos revisados", "Atendimento consultivo"
   - Right side visual: premium sedan/SUV with subtle motion cue

2) Why Atlantic (3 cards)
   - Card titles:
     - Procedencia garantida
     - Estoque selecionado
     - Atendimento consultivo
   - Add concise utility copy under each title

3) Conversational assistant mock
   - H2: Voce tem perguntas, nos temos respostas
   - Build chat-style interface with suggestion chips:
     - Qual carro cabe no meu orcamento mensal?
     - Vale mais financiar ou pagar a vista?
     - Consigo trocar meu carro atual por um SUV?
     - Qual modelo e melhor para uso urbano?
     - Quanto custa manter este modelo por mes?

4) Safety and trust block
   - 2-column split with textured metallic light background
   - Checklist cards:
     - Open Finance certificado pelo Banco Central
     - Mesmo padrao de seguranca do internet banking
     - Seus dados tratados com confidencialidade
     - Criptografia de ponta a ponta

5) Final conversion strip
   - Headline with urgency and confidence
   - 3 bullets with low-friction promises
   - Main CTA: Agendar atendimento
   - Secondary CTA: Enviar mensagem

6) Footer
   - Full contact details, quick links, legal links, logo

CRO requirements:
- Sticky or floating WhatsApp CTA on mobile and desktop
- Form labels always visible
- Inline validation with clear human messages
- Visible loading/success/error states
- Touch targets >= 44px

Accessibility and performance:
- WCAG AA contrast minimum
- Keyboard navigation and visible focus
- Semantic HTML landmarks
- Lazy-load non-critical images
- Keep animation subtle and intentional

Output format:
1) React component tree with section breakdown
2) Tailwind class strategy using tokens from design.json
3) Copy used in each CTA and trust proof
4) Suggested A/B tests:
   - CTA text variant
   - Hero visual variant (sedan vs SUV)
   - Final CTA placement variant
