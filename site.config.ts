// Configuração única do site (padrão UC Site Kit, protocolo v5).
// Tudo que muda de um cliente para outro mora aqui. Componentes não têm texto fixo de cliente.
// Valores públicos apenas: segredos (token CAPI etc.) ficam só nas variáveis da Vercel.
// Preencha a partir do briefing em public.site_briefings (Supabase uc-dashboard).

export type Contato = {
  slug: string; // vira o parâmetro "unidade" do evento (use "principal" se houver um só WhatsApp)
  nome: string;
  whatsapp: string; // só números, com 55 e DDD
  whatsappExibicao: string;
  mensagem: string;
};

export const site = {
  slug: "cliente-exemplo", // igual ao slug em public.sites
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.exemplo.com.br",
  nome: "Cliente Exemplo",
  nomeCompleto: "Cliente Exemplo Ltda",
  cidade: "Porto Velho",
  uf: "RO",
  instagram: "",
  instagramHandle: "",

  seo: {
    titulo: "Serviço principal em Cidade | Cliente Exemplo",
    descricao: "Uma frase com o serviço, a cidade e a ação (até 155 caracteres).",
    imagem: "/fotos/og.jpg", // 1200x630
  },

  contatos: [
    {
      slug: "principal",
      nome: "Cliente Exemplo",
      whatsapp: "5569900000000",
      whatsappExibicao: "(69) 90000-0000",
      mensagem: "Olá! Vim pelo site e gostaria de mais informações.",
    },
  ] satisfies Contato[],

  hero: {
    titulo: "A promessa do anúncio, em uma frase.",
    texto: "O que o cliente recebe, para quem e onde. Duas linhas no máximo.",
    cta: "Chamar no WhatsApp",
  },

  textos: {
    privacidade: "Política de privacidade",
    voltar: "Voltar ao site",
  },

  rastreamento: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "", // GA4, Google Ads e Meta Pixel entram como tags dentro do GTM
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;
