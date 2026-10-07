import Link from "next/link";
import { Logo } from "./ui";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="al-footer" data-theme="dark">
      <div className="al-container">
        <div className="al-footer__top">
          <div>
            <Logo variant="horizontal-autonomia" tone="cream" height={44} />
            <p className="small al-footer__tagline">{site.tagline}</p>
            <p className="small al-footer__tagline" style={{ marginTop: 8 }}>{site.city}</p>
          </div>
          <div className="al-footer__col">
            <p className="eyebrow">Serviços</p>
            <ul>
              <li><Link href="/facilitador-escolar" className="small">Facilitador Escolar</Link></li>
              <li><Link href="/facilitador-autonomia" className="small">Facilitador de Autonomia</Link></li>
              <li><Link href="/escolas" className="small">Parcerias com escolas</Link></li>
            </ul>
          </div>
          <div className="al-footer__col">
            <p className="eyebrow">Altiva</p>
            <ul>
              <li><Link href="/quem-somos" className="small">Quem somos</Link></li>
              <li><Link href="/blog" className="small">Blog</Link></li>
              <li><Link href="/contato" className="small">Contato</Link></li>
            </ul>
          </div>
          <div className="al-footer__col">
            <p className="eyebrow">Contato</p>
            <ul>
              <li><a href={site.whatsapp} className="small" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={site.instagram} className="small" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={`mailto:${site.email}`} className="small">E-mail</a></li>
            </ul>
          </div>
        </div>
        <div className="al-footer__bottom small">
          <span>© {new Date().getFullYear()} Altiva · {site.city}</span>
          <Link href="/privacidade">Política de Privacidade</Link>
          <Link href="/termos">Termos de Uso</Link>
        </div>
      </div>
    </footer>
  );
}
