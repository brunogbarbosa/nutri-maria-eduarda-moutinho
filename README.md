# Maria Eduarda Moutinho — Nutricionista em Recife

Site institucional de Maria Eduarda Moutinho
(@nutrimariaeduardamoutinho), nutricionista em Recife (PE), CRN6
39978, com consultório no Rio Mar Trade Center. Focos do perfil:
saúde digestiva e recomposição corporal, com compreensão, critério e
individualidade.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta cacau profundo, marrom couro, caramelo, areia e marfim (das
fotos dela) e monograma MM. Nav sem sombra/gradiente escuro no hero.

## Contato e pendências

- **WhatsApp confirmado:** +55 81 99209-7142, no link da bio do
  Instagram (wa.me/5581992097142). Os CTAs usam
  `api.whatsapp.com/send?phone=5581992097142` com mensagens
  pré-preenchidas (ver `lib/site.ts`).
- Pendências antes de divulgar: confirmar com a profissional
  endereço detalhado/horários, modalidades de atendimento (o perfil
  não informa atendimento online, por isso o site não o anuncia) e
  detalhes do acompanhamento. Nenhum desses dados foi inventado.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
