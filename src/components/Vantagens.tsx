import type { ReactNode } from "react";
import { Section, SectionHeading, Button } from "./ui";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" {...stroke}>{children}</svg>
);

const items: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Não fique descoberto",
    text: "Substituição de facilitadores e acompanhantes em casos de falta, licença, férias ou qualquer outro motivo.",
    icon: <Icon><path d="M24 5 8 11v11c0 10 6.5 17.5 16 21 9.5-3.5 16-11 16-21V11L24 5Z" /><path d="m17 24 5 5 9-10" /></Icon>,
  },
  {
    title: "Ausência de multa rescisória",
    text: "Em caso de quebra de contrato, se informado com 30 dias de antecedência.",
    icon: <Icon><path d="M13 5h17l7 7v31H13V5Z" /><path d="M30 5v7h7" /><path d="m19 24 10 10M29 24 19 34" /></Icon>,
  },
  {
    title: "Orientação para os familiares",
    text: "Contato frequente, orientando os familiares buscando a melhoria da qualidade de vida do assistido.",
    icon: <Icon><path d="M7 12a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H22l-9 8v-8h-2a4 4 0 0 1-4-4V12Z" /><path d="M16 17h16M16 23h10" /></Icon>,
  },
  {
    title: "Atendimento domiciliar",
    text: "O cliente pode ser atendido em casa para conhecer os nossos serviços e ser avaliado sem custo.",
    icon: <Icon><path d="m5 22 19-16 19 16" /><path d="M10 19v22h28V19" /><path d="M24 41V29" /><path d="M20 33h8" /></Icon>,
  },
  {
    title: "Supervisão periódica",
    text: "Supervisão periódica por uma coordenação técnica e/ou equipe especializada.",
    icon: <Icon><circle cx="21" cy="21" r="12" /><path d="m30 30 12 12" /><path d="m16 21 4 4 7-8" /></Icon>,
  },
];

export function Vantagens() {
  return (
    <Section tone="sand">
      <SectionHeading eyebrow="Vantagens" title="Conheça as vantagens de contratar a Altiva" />
      <div className="al-features al-features--3 vantagens">
        {items.map((it) => (
          <div className="al-feature" key={it.title}>
            <span className="vantagens__icon">{it.icon}</span>
            <h3 className="h4 al-feature__title">{it.title}</h3>
            <p className="body al-feature__text">{it.text}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 48 }}>
        <Button href="/contato">Solicite uma visita e faça uma avaliação gratuita</Button>
      </div>
    </Section>
  );
}
