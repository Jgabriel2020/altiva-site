"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/app/actions";

const interests = ["Facilitador Escolar", "Facilitador de Autonomia", "Parceria com escola", "Outro assunto"];

export function ContactForm({ defaultInterest = "" }: { defaultInterest?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, { status: "idle" });

  if (state.status === "sent") {
    return (
      <div className="al-form al-form--sent" role="status">
        <p className="eyebrow">Mensagem recebida</p>
        <p className="h4">Obrigado pela confiança.</p>
        <p className="body">Nossa equipe entrará em contato para compreender o contexto e apresentar as possibilidades de acompanhamento.</p>
      </div>
    );
  }

  return (
    <form className="al-form" action={action}>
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
        <button type="submit" className="al-btn al-btn--primary" disabled={pending}>{pending ? "Enviando…" : "Falar com a Altiva"}</button>
      </div>
    </form>
  );
}
