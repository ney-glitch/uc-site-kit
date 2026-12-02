import Link from "next/link";
import { site } from "@/site.config";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";

// Página de exemplo: substitua pelas seções do projeto (direção visual definida no passo 2 do protocolo).
export default function Home() {
  const contato = site.contatos[0];
  return (
    <>
      <main>
        <section className="hero">
          <h1>{site.hero.titulo}</h1>
          <p>{site.hero.texto}</p>
          <span id="hero-acoes">
            <BotaoWhatsApp
              local="hero"
              unidade={contato.slug}
              numero={contato.whatsapp}
              mensagem={contato.mensagem}
              className="botao"
            >
              {site.hero.cta}
            </BotaoWhatsApp>
          </span>
        </section>
        <section id="contato" className="contato">
          {site.contatos.map((c) => (
            <BotaoWhatsApp key={c.slug} local="contato" unidade={c.slug} numero={c.whatsapp} mensagem={c.mensagem}>
              {c.nome}: {c.whatsappExibicao}
            </BotaoWhatsApp>
          ))}
        </section>
      </main>
      <footer>
        <Link href="/privacidade">{site.textos.privacidade}</Link>
      </footer>
      <BarraMobile alvo="hero-acoes" destino="contato">
        {site.hero.cta}
      </BarraMobile>
    </>
  );
}
