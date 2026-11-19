"use client";

import { useActionState, useState, startTransition } from "react";
import { submitLead, type LeadState } from "@/app/actions";
import { whatsappLink } from "@/lib/site";

export const interests = [
  "Desejo contratar um facilitador escolar",
  "Desejo contratar um acompanhante escolar",
  "Desejo contratar um facilitador de autonomia",
  "Desejo ser colaborador da Altiva",
];

function buildMessage(f: FormData) {
  const get = (k: string) => String(f.get(k) ?? "").trim();
  const linhas = [
    "Olá, Altiva! Vim pelo site e gostaria de conversar.",
    "",
    `*Nome:* ${get("nome")}`,
    `*WhatsApp:* ${get("telefone")}`,
  ];
  if (get("email")) linhas.push(`*E-mail:* ${get("email")}`);
  linhas.push(`*Como podemos ajudar:* ${get("interesse")}`);
  if (get("mensagem")) linhas.push("", `*Sobre a necessidade:* ${get("mensagem")}`);
  return linhas.join("\n");
}

export function ContactForm({ defaultInterest = "" }: { defaultInterest?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, { status: "idle" });
  const [waUrl, setWaUrl] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const url = whatsappLink(buildMessage(data));
    window.open(url, "_blank", "noopener,noreferrer"); // síncrono ao clique, evita bloqueio de pop-up
    setWaUrl(url);
    startTransition(() => action(data));
  }

  if (state.status === "sent") {
    return (
      <div className="al-form al-form--sent" role="status">
        <p className="eyebrow">Quase lá</p>
        <p className="h4">Continue a conversa pelo WhatsApp.</p>
        <p className="body">Abrimos o WhatsApp com a sua mensagem pronta. Basta enviar para falar com a nossa equipe.</p>
        {waUrl && (
          <div className="al-form__actions">
            <a className="al-btn al-btn--primary" href={waUrl} target="_blank" rel="noopener noreferrer">Abrir WhatsApp novamente</a>
          </div>
        )}
      </div>
    );
  }

  return (
    <form className="al-form" onSubmit={onSubmit}>
      <div className="al-field">
        <label htmlFor="nome" className="al-label">Nome</label>
        <input id="nome" name="nome" className="al-input" required autoComplete="name" />
      </div>
      <div className="al-field">
        <label htmlFor="telefone" className="al-label">WhatsApp</label>
        <input id="telefone" name="telefone" type="tel" className="al-input" required autoComplete="tel" />
      </div>
      <div className="al-field">
        <label htmlFor="email" className="al-label">E-mail</label>
        <input id="email" name="email" type="email" className="al-input" autoComplete="email" />
      </div>
      <div className="al-field">
        <label htmlFor="interesse" className="al-label">Como podemos ajudar?</label>
        <select id="interesse" name="interesse" className="al-input" required defaultValue={defaultInterest}>
          <option value="" disabled>Selecione</option>
          {interests.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div className="al-field al-field--wide">
        <label htmlFor="mensagem" className="al-label">Conte-nos sobre a sua necessidade</label>
        <textarea id="mensagem" name="mensagem" rows={4} className="al-input" />
      </div>
      {state.status === "error" && <p className="small al-error al-field--wide" role="alert">{state.message}</p>}
      <div className="al-form__actions">
        <button type="submit" className="al-btn al-btn--primary" disabled={pending}>{pending ? "Abrindo WhatsApp…" : "Enviar pelo WhatsApp"}</button>
      </div>
    </form>
  );
}
