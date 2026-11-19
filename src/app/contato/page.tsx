import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Section, SectionHeading } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contato", description: "Conte-nos sobre sua necessidade." };

export default async function Page({ searchParams }: { searchParams: Promise<{ assunto?: string }> }) {
  const { assunto } = await searchParams;
  const defaultInterest = assunto === "escola" ? "Desejo contratar um facilitador escolar" : "";
  return (
    <Section className="page-hero" tone="sand">
      <div className="split split--5-7">
        <div className="stack">
          <SectionHeading as="h1" size="h2" eyebrow="Contato" title="Vamos conversar sobre o que é importante para você?"
            lead="Conte-nos sobre sua necessidade. Nossa equipe entrará em contato para compreender o contexto e apresentar as possibilidades de acompanhamento." />
          <ul className="small stack" style={{ listStyle: "none", padding: 0 }}>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsappDisplay}</a></li>
            <li><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="muted">{site.city}</li>
          </ul>
        </div>
        <ContactForm defaultInterest={defaultInterest} />
      </div>
    </Section>
  );
}
