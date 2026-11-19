import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(" ");

/* ---------- Logo ---------- */
const LOGOS = {
  horizontal: { navy: "horizontal-navy", cream: "horizontal-cream", ratio: 1200 / 308 },
  "horizontal-autonomia": { navy: "horizontal-autonomia-cream", cream: "horizontal-autonomia-cream", ratio: 1200 / 308 },
  vertical: { navy: "vertical-cream", cream: "vertical-cream", ratio: 800 / 735 },
  simbolo: { navy: "simbolo-navy", cream: "simbolo-cream", gold: "simbolo-gold", ratio: 1 },
} as const;

export function Logo({ variant = "horizontal", tone = "navy", height = 36, alt = "Altiva" }: {
  variant?: keyof typeof LOGOS; tone?: "navy" | "cream" | "gold"; height?: number; alt?: string;
}) {
  const v = LOGOS[variant] as Record<string, string | number>;
  const file = (v[tone] ?? v.navy) as string;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/logos/${file}.png`} alt={alt} height={height} width={Math.round(height * (v.ratio as number))} style={{ height, width: "auto", display: "block" }} />
  );
}

/* ---------- Section ---------- */
export function Section({ tone = "light", spacious, narrow, id, className, children }: {
  tone?: "light" | "sand" | "dark" | "slate"; spacious?: boolean; narrow?: boolean; id?: string; className?: string; children: ReactNode;
}) {
  return (
    <section id={id} className={cx("al-section", `al-section--${tone}`, spacious && "al-section--spacious", className)}
      data-theme={tone === "dark" || tone === "slate" ? "dark" : undefined}>
      <div className={cx("al-container", narrow && "al-container--narrow")}>{children}</div>
    </section>
  );
}

/* ---------- Button ---------- */
export function Button({ href, variant = "primary", children, arrow, external }: {
  href: string; variant?: "primary" | "secondary" | "link"; children: ReactNode; arrow?: boolean; external?: boolean;
}) {
  const showArrow = arrow ?? variant === "link";
  const inner = <>{children}{showArrow && <span className="al-btn__arrow" aria-hidden="true">→</span>}</>;
  const cls = cx("al-btn", `al-btn--${variant}`);
  return external
    ? <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>
    : <Link href={href} className={cls}>{inner}</Link>;
}

/* ---------- SectionHeading ---------- */
export function SectionHeading({ eyebrow, title, lead, align, as: Tag = "h2", size }: {
  eyebrow?: string; title: ReactNode; lead?: ReactNode; align?: "center"; as?: "h1" | "h2" | "h3"; size?: string;
}) {
  return (
    <header className={cx("al-heading", align === "center" && "al-heading--center")}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className={size ?? Tag}>{title}</Tag>
      {lead && <p className="lead al-heading__lead">{lead}</p>}
    </header>
  );
}

/* ---------- Statement ---------- */
export function Statement({ children, sub, center }: { children: ReactNode; sub?: ReactNode; center?: boolean }) {
  return (
    <figure className={cx("al-statement", center && "al-statement--center")}>
      <span className="al-statement__mark" aria-hidden="true" />
      <blockquote className="al-statement__text">{children}</blockquote>
      {sub && <p className="body al-statement__sub">{sub}</p>}
    </figure>
  );
}

/* ---------- ServiceCard ---------- */
export function ServiceCard({ number, title, summary, href, children }: {
  number: string; title: string; summary: string; href: string; children?: ReactNode;
}) {
  return (
    <article className="al-service">
      <span className="numeral al-service__num">{number}</span>
      <h3 className="h3 al-service__title">{title}</h3>
      <p className="lead">{summary}</p>
      {children && <p className="body al-service__body">{children}</p>}
      <Button variant="link" href={href}>Conheça o serviço</Button>
    </article>
  );
}

/* ---------- FeatureList / ProcessSteps / Checklist ---------- */
export function FeatureList({ items, columns = 2 }: { items: { title: string; text: string }[]; columns?: 2 | 3 | 4 }) {
  return (
    <div className={cx("al-features", `al-features--${columns}`)}>
      {items.map((it) => (
        <div className="al-feature" key={it.title}>
          <h3 className="h4 al-feature__title">{it.title}</h3>
          <p className="body al-feature__text">{it.text}</p>
        </div>
      ))}
    </div>
  );
}

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="al-steps">
      {steps.map((s, i) => (
        <li className="al-step" key={s.title}>
          <span className="numeral al-step__num">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="h4 al-step__title">{s.title}</h3>
          <p className="small al-step__text">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Checklist({ items, columns }: { items: string[]; columns?: 2 }) {
  return (
    <ul className={cx("al-checklist", columns === 2 && "al-checklist--2")}>
      {items.map((t) => <li key={t} className="body">{t}</li>)}
    </ul>
  );
}

/* ---------- Pattern (símbolo repetido em grade diagonal) ---------- */
export function Pattern({ tone = "light", size = 120, opacity, children, className }: {
  tone?: "light" | "dark"; size?: number; opacity?: number; children: ReactNode; className?: string;
}) {
  const mark = tone === "dark" ? "/logos/simbolo-cream.png" : "/logos/simbolo-navy.png";
  const style = {
    "--al-pattern-img": `url(${mark})`,
    "--al-pattern-size": `${size}px`,
    "--al-pattern-opacity": opacity ?? (tone === "dark" ? 0.14 : 0.08),
    background: "var(--surface)",
    color: "var(--ink)",
  } as CSSProperties;
  return <div className={cx("al-pattern", className)} style={style} data-theme={tone === "dark" ? "dark" : undefined}>{children}</div>;
}

/* ---------- Foto editorial (espaço reservado até as fotos reais) ---------- */
export function Photo({ caption, shape = "tall", tone, src }: { caption: string; shape?: "tall" | "wide"; tone?: "slate"; src?: string }) {
  return (
    <figure className={cx("photo", `photo--${shape}`, tone === "slate" && "photo--slate")} role="img" aria-label={caption}>
      {src && /* eslint-disable-next-line @next/next/no-img-element */ <img src={src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: -1 }} />}
      {!src && (
        <div className="photo__mark" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tone === "slate" ? "/logos/simbolo-cream.png" : "/logos/simbolo-navy.png"} alt="" />
        </div>
      )}
      {!src && <figcaption className="photo__cap">{caption}</figcaption>}
    </figure>
  );
}
