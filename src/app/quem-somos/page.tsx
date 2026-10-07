import type { Metadata } from "next";
import { Checklist, Photo, Section, SectionHeading, Statement } from "@/components/ui";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = { title: "Quem somos", description: "Suporte deve ampliar possibilidades, não limitar pessoas." };

export default function Page() {
  return (
    <>
      <Section className="page-hero">
        <div className="split">
          <div className="stack">
            <p className="eyebrow">Quem somos</p>
            <h1 className="h1">Altiva nasceu de uma ideia simples.</h1>
            <Statement>Suporte deve ampliar possibilidades, não limitar pessoas.</Statement>
          </div>
          <div className="stack">
            <p className="lead">A Altiva é uma empresa especializada em soluções individualizadas de apoio, inclusão e autonomia para pessoas neurodivergentes.</p>
            <p className="body muted">Nosso trabalho parte de uma visão centrada na pessoa, respeitando sua singularidade, seus objetivos, seu ritmo e suas potencialidades.</p>
            <p className="body muted">Não fazemos pelo outro aquilo que ele pode aprender a fazer. Criamos condições para que possa participar, experimentar, aprender e conquistar cada vez mais autonomia.</p>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <div className="tone-grid">
          <div><p className="h4">Sofisticada</p><p className="small muted">sem ser fria.</p></div>
          <div><p className="h4">Humana</p><p className="small muted">sem ser infantilizada.</p></div>
          <div><p className="h4">Técnica</p><p className="small muted">sem parecer hospitalar.</p></div>
          <div><p className="h4">Discreta</p><p className="small muted">sem parecer distante.</p></div>
        </div>
      </Section>

      <Section>
        <div className="split">
          <div>
            <SectionHeading eyebrow="Nossa equipe" title="Profissionais selecionados com critério"
              lead="A Altiva estabelece critérios para seleção, formação, compatibilidade e acompanhamento dos profissionais que integram sua rede." />
          </div>
          <Photo shape="wide" tone="slate" caption="Fotografia editorial · equipe" />
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading eyebrow="Segurança e confiança" title="Confiança se constrói em cada etapa" />
        <Checklist columns={2} items={["Seleção criteriosa", "Documentação profissional", "Referências", "Formação", "Treinamento", "Acompanhamento", "Comunicação estruturada", "Respeito à privacidade", "Compromisso ético"]} />
      </Section>

      <FinalCta />
    </>
  );
}
