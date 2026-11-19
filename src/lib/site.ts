// Configuração institucional. Quando o banco existir, estes valores podem vir da tabela `site_settings`.
export const site = {
  name: "Altiva",
  tagline: "Inclusão que amplia possibilidades.",
  city: "João Pessoa – PB",
  whatsappNumber: "5583999755005",
  whatsappDisplay: "(83) 99975-5005",
  // TODO: trocar pelos contatos reais
  instagram: "https://instagram.com/altiva",
  email: "contato@altiva.com.br",
};

/** Link direto para o WhatsApp da Altiva, com mensagem pré-preenchida (opcional). */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { href: "/facilitador-escolar", label: "Facilitador Escolar" },
  { href: "/facilitador-autonomia", label: "Facilitador de Autonomia" },
  { href: "/acompanhante-hospitalar", label: "Acompanhante Hospitalar" },
  { href: "/escolas", label: "Escolas" },
  { href: "/quem-somos", label: "Quem somos" },
];
