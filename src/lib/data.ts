/**
 * Camada de dados. HOJE: conteúdo estático em memória.
 * DEPOIS: troque o corpo de cada função por consultas ao banco (ver database/schema.sql).
 * As páginas só importam daqui, então nada mais precisa mudar.
 */

export type LeadInput = {
  nome: string;
  telefone: string;
  email?: string;
  interesse: string;
  mensagem?: string;
};

export async function createLead(input: LeadInput): Promise<{ ok: true }> {
  // SQL: insert into leads (name, phone, email, interest, message, source) values (...)
  console.log("[lead] (ainda não persistido)", input);
  return { ok: true };
}
