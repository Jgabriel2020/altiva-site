import Link from "next/link";
import { Button, Checklist, FeatureList, Photo, ProcessSteps, Section, SectionHeading, ServiceCard, Statement } from "@/components/ui";
import { FinalCta } from "@/components/FinalCta";
import { getPosts } from "@/lib/data";

export default async function Home() {
  const posts = await getPosts(3);
  return (
    <>
      {/* 1. Hero */}
      <Section className="hero" spacious>
        <div className="hero__grid">
          <div>
            <p className="eyebrow">Altiva · João Pessoa</p>
            <h1 className="display hero__title">Autonomia para viver, aprender e participar.</h1>
            <p className="lead hero__lead">Soluções individualizadas para ampliar a participação de pessoas neurodivergentes nos diferentes contextos da vida.</p>
            <p className="label hero__services"><span>Facilitador Escolar</span><span>Facilitador de Autonomia</span></p>
            <div className="btn-row">
              <Button href="/quem-somos">Conheça a Altiva</Button>
              <Button href="/contato" variant="secondary">Falar com a Altiva</Button>
            </div>
          </div>
          <Photo caption="Fotografia editorial · rotina cotidiana" />
        </div>
      </Section>

      {/* 2. Posicionamento */}
      <Section tone="sand" spacious>
        <Statement center sub={<>Na Altiva, acreditamos que oferecer suporte não significa fazer pelo outro. Significa criar condições para que cada pessoa desenvolva suas possibilidades, conquiste autonomia e participe da vida com mais segurança e confiança.</>}>
          Cada pessoa tem seu próprio caminho. Nosso papel é tornar esse caminho mais possível.
        </Statement>
      </Section>

      {/* 3. Serviços */}
      <Section>
        <SectionHeading eyebrow="Nossos serviços" title="Dois jeitos de ampliar possibilidades" />
        <div className="grid-2">
          <ServiceCard number="01" title="Facilitador Escolar" href="/facilitador-escolar"
            summary="Suporte individualizado para aprender, participar e desenvolver-se no ambiente escolar.">
            O Facilitador Escolar atua em parceria com o estudante, a família e a escola, favorecendo a participação nas atividades, a autonomia e a inclusão na rotina escolar.
          </ServiceCard>
          <ServiceCard number="02" title="Facilitador de Autonomia" href="/facilitador-autonomia"
            summary="Suporte para ampliar independência, participação e segurança na vida cotidiana.">
            Um acompanhamento individualizado para pessoas que necessitam de suporte em atividades, deslocamentos, compromissos, experiências sociais e diferentes contextos da vida.
          </ServiceCard>
        </div>
      </Section>

      {/* 4. Diferencial */}
      <Section tone="sand">
        <SectionHeading eyebrow="O diferencial Altiva" title="Um cuidado pensado nos detalhes"
          lead="Cada pessoa é única. Por isso, nosso trabalho começa antes da escolha do profissional." />
        <FeatureList columns={4} items={[
          { title: "Escuta", text: "Compreendemos a pessoa, sua rotina, seus desafios e suas potencialidades." },
          { title: "Compatibilidade", text: "Buscamos um profissional compatível com o perfil, as necessidades e o momento de vida de cada cliente." },
          { title: "Acompanhamento", text: "O trabalho é acompanhado de forma próxima, responsável e individualizada." },
          { title: "Confiança", text: "Família, escola e profissionais trabalham de maneira integrada, respeitando os limites e objetivos estabelecidos." },
        ]} />
      </Section>

      {/* 5. Como funciona */}
      <Section>
        <SectionHeading eyebrow="Como funciona" title="Da primeira conversa à autonomia" />
        <ProcessSteps steps={[
          { title: "Conversamos", text: "Conhecemos a pessoa, a família e suas necessidades." },
          { title: "Compreendemos", text: "Mapeamos rotina, contexto e objetivos." },
          { title: "Selecionamos", text: "Identificamos o profissional mais adequado." },
          { title: "Acompanhamos", text: "O trabalho é acompanhado e ajustado ao longo do processo." },
          { title: "Evoluímos", text: "O objetivo é ampliar progressivamente a autonomia e a participação." },
        ]} />
      </Section>

      {/* 6. Para quem */}
      <Section tone="slate">
        <div className="split split--5-7">
          <SectionHeading eyebrow="Para quem é a Altiva" title="Para pessoas que podem se beneficiar de um suporte individualizado" />
          <div className="stack">
            <p className="lead">Crianças, adolescentes e adultos neurodivergentes que necessitam de apoio para ampliar sua participação, autonomia e segurança em diferentes contextos.</p>
            <p className="body">A Altiva poderá atuar de forma personalizada, considerando as características e necessidades de cada pessoa.</p>
          </div>
        </div>
      </Section>

      {/* 7. Para os pais */}
      <Section spacious>
        <div className="split">
          <Photo shape="wide" tone="slate" caption="Fotografia editorial · família" />
          <div className="stack">
            <p className="eyebrow">Para as famílias</p>
            <h2 className="h2">Para quem cuida, confiança também é essencial.</h2>
            <p className="body muted">Sabemos que escolher alguém para acompanhar seu filho ou familiar exige muito mais do que encontrar um profissional disponível. É preciso sentir segurança.</p>
            <p className="body muted">Por isso, a Altiva cuida de todo o processo — da compreensão das necessidades à seleção, acompanhamento e relacionamento com a família.</p>
            <Statement>Você não precisa administrar sozinho cada detalhe do acompanhamento.</Statement>
          </div>
        </div>
      </Section>

      {/* 8. Escolas */}
      <Section tone="sand">
        <div className="split split--5-7">
          <SectionHeading eyebrow="Parcerias com escolas" title="Inclusão fortalecida junto com a escola"
            lead="A Altiva atua em parceria com instituições que desejam fortalecer suas práticas de inclusão e oferecer suporte individualizado aos seus estudantes." />
          <div className="stack">
            <Checklist items={["Facilitadores escolares", "Acompanhamento individualizado", "Orientação e integração com a equipe escolar", "Capacitação", "Acompanhamento do serviço", "Comunicação estruturada com a família"]} />
            <Button variant="link" href="/escolas">Quero conversar sobre uma parceria</Button>
          </div>
        </div>
      </Section>

      {/* 9. Confiança */}
      <Section>
        <SectionHeading eyebrow="Segurança e confiança" title="Confiança se constrói em cada etapa" />
        <Checklist columns={2} items={["Seleção criteriosa", "Documentação profissional", "Referências", "Formação", "Treinamento", "Acompanhamento", "Comunicação estruturada", "Respeito à privacidade", "Compromisso ético"]} />
      </Section>

      {/* 10. Blog */}
      <Section tone="sand">
        <SectionHeading eyebrow="Blog" title="Olhares sobre inclusão e autonomia" />
        <div className="post-grid post-grid--3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
              <span className="eyebrow">{p.category}</span>
              <h3 className="h4">{p.title}</h3>
              <p className="small muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 48 }}><Button variant="link" href="/blog">Ver todos os artigos</Button></div>
      </Section>

      <FinalCta />
    </>
  );
}
