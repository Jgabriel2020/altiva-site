import type { Metadata } from "next";
import { Button, FeatureList, Photo, Section, SectionHeading, Statement } from "@/components/ui";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = { title: "Facilitador de Autonomia", description: "Suporte para ampliar independência, participação e segurança na vida cotidiana." };

export default function Page() {
  return (
    <>
      <Section className="page-hero">
        <div className="split">
          <div className="stack">
            <p className="eyebrow">02 · Facilitador de Autonomia</p>
            <h1 className="h1">Autonomia não significa fazer tudo sozinho.</h1>
            <p className="lead muted">Significa ter o suporte necessário para fazer cada vez mais por si.</p>
            <div className="btn-row"><Button href="/contato">Falar com a Altiva</Button></div>
          </div>
          <Photo shape="wide" caption="Fotografia editorial · vida cotidiana" />
        </div>
      </Section>

      <Section tone="sand">
        <Statement center sub="O Facilitador de Autonomia oferece suporte individualizado em diferentes situações da vida cotidiana — dentro e fora da escola.">
          Um acompanhamento que amplia possibilidades, sem limitar pessoas.
        </Statement>
      </Section>

      <Section>
        <SectionHeading eyebrow="O que pode envolver" title="Suporte em diferentes contextos da vida" />
        <FeatureList columns={3} items={[
          { title: "Rotina", text: "Organização e realização de atividades do cotidiano." },
          { title: "Deslocamentos", text: "Acompanhamento em diferentes ambientes e compromissos." },
          { title: "Vida social", text: "Suporte para participação em experiências sociais e culturais." },
          { title: "Atividades externas", text: "Passeios, cursos, eventos e outras experiências." },
          { title: "Desenvolvimento de independência", text: "Estímulo à participação ativa e progressiva autonomia." },
        ]} />
      </Section>

      <FinalCta />
    </>
  );
}
