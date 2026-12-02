# Protocolo de sites UC v5

Ordem fixa. Cada etapa tem um responsável e um "pronto quando".

## 1. Briefing
- O cliente preenche o formulário do briefing v5 (link com token). Os dados ficam em `public.site_briefings`.
- Tipos: `lp_campanha` (página de campanha), `institucional`, `revitalizacao` (site existente, mantém domínio).
- Pronto quando: oferta, público, contatos (WhatsApp por unidade), fotos, logo e domínio estão preenchidos.

## 2. Direção visual
- Partir da identidade do cliente (logo, cores, fontes, site atual) e do assunto do negócio.
- Definir: paleta (4 a 6 cores), duas fontes no máximo, o elemento memorável da página e a ordem das seções.
- Para LP de campanha: o título repete a promessa do anúncio.
- Pronto quando: Ney aprova a direção (prévia ou rascunho).

## 3. Texto
- Escrever a copy no `site.config.ts`: título curto, prova, como funciona, contato, dúvidas.
- Português do Brasil, sem travessão, sem rótulos em caixa alta, sem promessa que o cliente não confirmou.

## 4. Construção
- Copiar este kit para um repositório novo (o Ney cria o repositório vazio no GitHub; o Claude não consegue criar).
- Trocar fontes em `app/fonts`, escrever `globals.css` e as seções em `app/page.tsx`.
- Fotos: só reais do cliente. Sem foto ainda, usar um espaço com a marca, nunca foto de banco que finja ser o lugar.
- Otimizar fotos (máx. 1600 px no lado maior, JPG 78) e gerar `og.jpg` 1200x630.

## 5. Rastreamento
- GTM próprio do site, com GA4 (tag do Google + eventos), vinculador de conversões do Google Ads e, se houver, pixel da Meta.
- Variáveis de dataLayer: event_id, local, unidade, pagina.
- Cadastrar o site em `public.sites` (slug, gtm_id, ga4, repositório, projeto Vercel) para os leads gravarem.
- Google Ads: criar as conversões no Ads e as tags no GTM. Trocar o domínio depois não exige refazer as tags.

## 6. Revisão
- `npm run build` e `npm run lint` sem erro.
- Capturas em 1440 e 390 px (Playwright + Chrome no ambiente), página inteira, revisadas antes de mostrar.
- Lighthouse mobile 90+.
- Testar cada botão de WhatsApp: evento no dataLayer com unidade certa e linha em `site_leads`. Apagar a linha de teste.

## 7. Publicação
- Importar o repositório no Vercel pelo navegador (a integração do Vercel não tem permissão de criar projeto).
- Link provisório `*.vercel.app` para o Ney revisar.
- Domínio: adicionar no Vercel pelo navegador, ler os valores com `get_domain_config` e passar ao Ney os registros
  A (nome em branco) e CNAME (www). Nunca mexer em MX de domínio com e-mail.
- Atualizar `url` no `site.config.ts` e `dominio`/`url_producao` em `public.sites`.
