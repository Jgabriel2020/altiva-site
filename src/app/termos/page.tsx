import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Termos de Uso" };

export default function Page() {
  return (
    <Section narrow className="page-hero">
      <SectionHeading as="h1" eyebrow="Legal" title="Termos de Uso" />
      <p className="body muted">Texto provisório. Os termos definitivos devem ser redigidos e revisados juridicamente antes da publicação.</p>
    </Section>
  );
}
