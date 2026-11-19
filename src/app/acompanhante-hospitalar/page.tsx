import type { Metadata } from "next";
import { Button, Checklist, Photo, Section, SectionHeading, Statement } from "@/components/ui";
import { FinalCta } from "@/components/FinalCta";
import { Vantagens } from "@/components/Vantagens";

export const metadata: Metadata = {
  title: "Acompanhante Hospitalar",
  description: "Acompanhamento individualizado durante a permanência hospitalar, com bem-estar, segurança e acolhimento.",
};

export default function Page() {
  return (
    <>
      <Section className="page-hero">
        <div className="split">
          <div className="stack">
            <p className="eyebrow">03 · Acompanhante Hospitalar</p>
            <h1 className="h1">Presença e acolhimento em cada momento da internação.</h1>
            <p className="lead muted">Acompanhamento individualizado durante a permanência hospitalar, contribuindo para o bem-estar, a segurança e o acolhimento do paciente.</p>
            <div className="btn-row"><Button href="/contato">Falar com a Altiva</Button></div>
          </div>
          <Photo shape="wide" src="/images/hospitalar.svg" caption="Acolhimento hospitalar" />
        </div>
      </Section>

      <Section tone="sand">
        <Statement center sub="Crianças, adolescentes, adultos e idosos que necessitam de acompanhamento durante a hospitalização.">
          Quem está internado merece alguém por perto.
        </Statement>
      </Section>

      <Section>
        <SectionHeading eyebrow="O que envolve" title="Acompanhamento em ambientes hospitalares" />
        <Checklist items={["Acompanhamento individualizado em caso de internação", "Bem-estar, segurança e acolhimento do paciente"]} />
      </Section>

      <Vantagens />
      <FinalCta />
    </>
  );
}
