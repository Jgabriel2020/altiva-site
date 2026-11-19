import type { Metadata } from "next";
import { Checklist, Section, SectionHeading, Statement } from "@/components/ui";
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
            <p className="lead">A Altiva é uma empresa dedicada a promover inclusão, autonomia e bem-estar por meio de soluções individualizadas de acompanhamento e apoio.</p>
            <p className="body muted">Atuamos com sensibilidade, responsabilidade e excelência, respeitando a singularidade de cada pessoa e as necessidades de cada família. Nosso propósito é oferecer suporte humanizado e de alto padrão, atuando como facilitadores da rotina de nossos clientes, seja na vida social, na escola ou no ambiente hospitalar.</p>
            <p className="body muted">Não fazemos pelo outro aquilo que ele pode aprender a fazer. Criamos condições para que possa participar, experimentar, aprender e conquistar cada vez mais autonomia.</p>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <div className="split split--5-7">
          <SectionHeading eyebrow="Como nasceu a Altiva" title="Do encontro entre experiências profissionais e vivências pessoais" />
          <div className="stack">
            <p className="body">A Altiva nasceu do encontro entre experiências profissionais e vivências pessoais que nos ensinaram a olhar com mais atenção para as necessidades do outro.</p>
            <p className="body muted">Ao longo de nossas trajetórias, percebemos que, em diferentes momentos da vida, algumas pessoas precisam de um apoio que vai além da assistência: precisam de presença, compreensão, segurança e oportunidades para viver com mais autonomia e dignidade.</p>
            <p className="body muted">Essa percepção também nasce dentro de nossas próprias famílias, no desejo de cuidar de quem amamos, mesmo quando a distância impõe desafios, e na compreensão de que acolher é, muitas vezes, estar presente quando mais se precisa.</p>
            <p className="body muted">Foi desse olhar sensível para a vida, para as relações e para as necessidades humanas que surgiu a Altiva com o propósito de transformar cuidado em presença, inclusão em possibilidades e autonomia em caminhos para uma vida com mais liberdade e dignidade.</p>
            <Statement>Altiva. Porque cuidar é reconhecer o valor de cada pessoa e criar condições para que ela viva plenamente a sua própria história.</Statement>
            <p className="small muted">Ana Patrícia Gama e Francisca Vieira · Fundadoras</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Segurança e confiança" title="Confiança se constrói em cada etapa" />
        <Checklist columns={2} items={["Seleção criteriosa", "Documentação profissional", "Referências", "Formação", "Treinamento", "Acompanhamento", "Comunicação estruturada", "Respeito à privacidade", "Compromisso ético"]} />
      </Section>

      <FinalCta />
    </>
  );
}
