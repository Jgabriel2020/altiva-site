"use server";

import { createLead } from "@/lib/data";

export type LeadState = { status: "idle" | "sent" | "error"; message?: string };

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const nome = get("nome");
  const telefone = get("telefone");
  const interesse = get("interesse");
  if (!nome || !telefone || !interesse) {
    return { status: "error", message: "Preencha nome, WhatsApp e o assunto para continuarmos." };
  }
  await createLead({ nome, telefone, interesse, email: get("email") || undefined, mensagem: get("mensagem") || undefined });
  return { status: "sent" };
}
