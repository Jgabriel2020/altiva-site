import type { Metadata } from "next";
import { Button, Checklist, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Parcerias com escolas", description: "A Altiva atua em parceria com instituições que desejam fortalecer suas práticas de inclusão." };

export default function Page() {
  return (
    <>
      <Section className="page-hero">
        <SectionHeading as="h1" eyebrow="Para escolas" title="Parcerias com escolas"
          lead="A Altiva atua em parceria com instituições que desejam fortalecer suas práticas de inclusão e oferecer suporte individualizado aos seus estudantes." />
      </Section>
      <Section tone="sand">
        <SectionHeading eyebrow="Podemos contribuir com" title="Um suporte estruturado para a sua escola" />
        <Checklist columns={2} items={["Facilitadores escolares", "Acompanhamento individualizado", "Orientação e integração com a equipe escolar", "Capacitação", "Acompanhamento do serviço", "Comunicação estruturada com a família"]} />
        <p className="body note" style={{ marginTop: 64 }}>
          O trabalho respeita as atribuições e os limites profissionais de cada integrante da rede de apoio.
        </p>
        <div style={{ marginTop: 48 }}><Button href="/contato?assunto=escola">Quero conversar sobre uma parceria</Button></div>
      </Section>
    </>
  );
}
