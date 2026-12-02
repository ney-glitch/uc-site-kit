@AGENTS.md

# UC Site Kit (protocolo v5)

Base dos sites da Universo Criativo. Cada site novo nasce de uma cópia deste repositório.
O passo a passo completo está em `docs/PROTOCOLO.md`.

## Regras fixas
- Conteúdo, contatos, fotos e IDs públicos: só em `site.config.ts`. Componentes não têm texto fixo de cliente.
- Rastreamento: `lib/tracking.ts`. Toda conversão chama `registrarConversao(evento, extra)`, que empurra no dataLayer
  (o GTM distribui para GA4, Google Ads e Meta) e grava em `public.site_leads` via RPC `registrar_lead_site`.
  Eventos: whatsapp_click, form_submit, call_click. Parâmetros: local, unidade. Nunca disparar fbq/gtag direto no código.
- Dados pessoais (nome, telefone, e-mail) nunca vão para o dataLayer: só para o Supabase.
- Segredos (token CAPI etc.) nunca entram no código nem no Supabase de briefing: só variáveis da Vercel.
- Fontes servidas pelo próprio site em `app/fonts` (o ambiente do Claude não alcança o Google Fonts).
- Copy em português do Brasil, sem travessão, sem rótulos em caixa alta.
- A identidade visual é criada para cada cliente. Nunca copiar o CSS ou a composição de outro cliente.
- Antes de publicar: `npm run build` e `npm run lint` sem erro, capturas em 1440 e 390 revisadas,
  Lighthouse mobile 90+, clique de cada WhatsApp testado (dataLayer + linha em site_leads, depois apagar o teste).

## Este projeto
- Cliente: (preencher)
- Briefing: `public.site_briefings` id (preencher)
- Site em `public.sites`: slug (preencher)
- GTM: (preencher) · GA4: (preencher)
