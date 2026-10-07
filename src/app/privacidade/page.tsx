import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Política de Privacidade" };

export default function Page() {
  return (
    <Section narrow className="page-hero">
      <SectionHeading as="h1" eyebrow="Legal" title="Política de Privacidade" />
      <p className="body muted">Texto provisório. A política definitiva deve ser redigida e revisada juridicamente antes da publicação, em conformidade com a LGPD — especialmente por tratar de dados de crianças, adolescentes e informações de saúde.</p>
    </Section>
  );
}
