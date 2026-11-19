import { Pattern, Button } from "./ui";
import { site, whatsappLink } from "@/lib/site";

export function FinalCta() {
  return (
    <Pattern tone="dark">
      <div className="al-section al-section--spacious" data-theme="dark" style={{ background: "transparent" }}>
        <div className="al-container al-container--narrow cta-band">
          <p className="eyebrow">Fale com a Altiva</p>
          <h2 className="h2" style={{ margin: "16px 0 24px" }}>Vamos conversar sobre o que é importante para você?</h2>
          <p className="lead muted" style={{ marginBottom: 32 }}>
            Conte-nos sobre sua necessidade. Nossa equipe entrará em contato para compreender o contexto e apresentar as possibilidades de acompanhamento.
          </p>
          <div className="btn-row"><Button href="/contato">Falar com a Altiva</Button></div>
          <div className="contact-links small">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${site.email}`}>E-mail</a>
          </div>
        </div>
      </div>
    </Pattern>
  );
}
