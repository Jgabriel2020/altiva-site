import type { Metadata } from "next";
import { Button, Checklist, Photo, ProcessSteps, Section, SectionHeading } from "@/components/ui";
import { Vantagens } from "@/components/Vantagens";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = { title: "Facilitador Escolar", description: "Suporte individualizado para aprender, participar e desenvolver-se no ambiente escolar." };

export default function Page() {
  return (
    <>
      <Section className="page-hero">
        <div className="split">
          <div className="stack">
            <p className="eyebrow">01 · Facilitador Escolar</p>
            <h1 className="h1">Aprender também é pertencer.</h1>
            <p className="lead muted">Suporte individualizado para aprender, participar e desenvolver-se no ambiente escolar.</p>
            <div className="btn-row"><Button href="/contato">Falar com a Altiva</Button></div>
          </div>
          <Photo shape="wide" src="/images/escola.svg" caption="Escola" />
        </div>
      </Section>

      <Section tone="sand">
        <div className="split">
          <SectionHeading eyebrow="O ambiente escolar" title="Muito mais do que aprendizagem acadêmica"
            lead="É onde a criança ou o adolescente:" />
          <Checklist items={["constrói relações", "desenvolve habilidades", "aprende a lidar com desafios", "participa de atividades", "conquista autonomia", "constrói sua identidade"]} />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Como o facilitador pode apoiar" title="Apoio nos detalhes da rotina escolar" />
        <Checklist columns={2} items={["Participação na rotina escolar", "Organização e previsibilidade", "Comunicação", "Interação social", "Realização de atividades", "Desenvolvimento de autonomia", "Transições entre atividades", "Participação em diferentes espaços da escola"]} />
        <p className="body note" style={{ marginTop: 64 }}>
          O trabalho é individualizado e desenvolvido em articulação com a família e a equipe escolar, respeitando as atribuições e os limites profissionais de cada integrante da rede de apoio.
        </p>
      </Section>

      <Section tone="sand">
        <SectionHeading eyebrow="Como funciona" title="Um processo cuidadoso, do início ao acompanhamento" />
        <ProcessSteps steps={[
          { title: "Conversamos", text: "Conhecemos o estudante, a família e suas necessidades." },
          { title: "Compreendemos", text: "Mapeamos rotina escolar, contexto e objetivos." },
          { title: "Selecionamos", text: "Identificamos o profissional mais adequado." },
          { title: "Acompanhamos", text: "O trabalho é acompanhado e ajustado ao longo do ano letivo." },
          { title: "Evoluímos", text: "Ampliamos progressivamente a autonomia e a participação." },
        ]} />
      </Section>

      <Vantagens />
      <FinalCta />
    </>
  );
}
