import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: { default: "Altiva — Soluções individualizadas para inclusão e autonomia", template: "%s · Altiva" },
  description: "Facilitador Escolar e Facilitador de Autonomia em João Pessoa. Suporte individualizado para ampliar a participação de pessoas neurodivergentes.",
  icons: { icon: "/logos/simbolo-navy.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="skip">Ir para o conteúdo</a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
