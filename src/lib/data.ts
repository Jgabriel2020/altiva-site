/**
 * Camada de dados. HOJE: conteúdo estático em memória.
 * DEPOIS: troque o corpo de cada função por consultas ao banco (ver database/schema.sql).
 * As páginas só importam daqui, então nada mais precisa mudar.
 */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  publishedAt: string; // ISO
  body: { heading?: string; text: string }[];
};

export type LeadInput = {
  nome: string;
  telefone: string;
  email?: string;
  interesse: string;
  mensagem?: string;
};

const posts: Post[] = [
  {
    slug: "o-que-faz-um-facilitador-escolar",
    title: "O que faz um Facilitador Escolar?",
    excerpt: "Entenda como esse profissional apoia a participação do estudante na rotina da escola, sem fazer pelo outro o que ele pode aprender a fazer.",
    category: "Facilitador Escolar",
    readMinutes: 5,
    publishedAt: "2026-09-01",
    body: [
      { text: "O Facilitador Escolar é o profissional que atua de forma individualizada ao lado do estudante, em articulação com a família e com a equipe da escola, para ampliar sua participação nas atividades e na convivência escolar." },
      { heading: "Apoiar não é fazer pelo outro", text: "O objetivo não é substituir o estudante nem o professor. É criar condições — de organização, comunicação e previsibilidade — para que o estudante participe com mais segurança e autonomia." },
      { heading: "Um trabalho em rede", text: "O trabalho acontece em parceria: a família compartilha o que conhece da pessoa, a escola define o currículo e as atribuições pedagógicas, e o facilitador atua dentro desses limites, com acompanhamento próximo." },
    ],
  },
  {
    slug: "quando-uma-crianca-pode-se-beneficiar-de-um-facilitador",
    title: "Quando uma criança pode se beneficiar de um facilitador?",
    excerpt: "Sinais e situações em que um suporte individualizado pode ampliar a participação e a segurança de crianças e adolescentes.",
    category: "Famílias",
    readMinutes: 4,
    publishedAt: "2026-09-08",
    body: [
      { text: "Não existe uma regra única. Cada pessoa tem seu ritmo e seu contexto, e a decisão costuma nascer de uma conversa entre família, escola e profissionais que acompanham a criança." },
      { heading: "Perguntas que ajudam", text: "A criança consegue participar das atividades coletivas? Lida bem com transições e mudanças de rotina? Tem formas de comunicar o que precisa? Quando essas respostas indicam que um apoio pode ajudar, vale conversar." },
    ],
  },
  {
    slug: "mediador-escolar-qual-e-o-papel-desse-profissional",
    title: "Mediador escolar: qual é o papel desse profissional?",
    excerpt: "Mediador, facilitador, acompanhante: como os termos se relacionam e o que realmente importa na prática.",
    category: "Facilitador Escolar",
    readMinutes: 4,
    publishedAt: "2026-09-15",
    body: [
      { text: "Os nomes variam entre redes e regiões, mas a ideia central é a mesma: um apoio individualizado que favorece a participação do estudante na rotina escolar." },
      { heading: "Limites profissionais", text: "O trabalho respeita as atribuições de cada integrante da rede de apoio. O professor conduz o ensino; o facilitador favorece o acesso do estudante a ele." },
    ],
  },
  {
    slug: "como-escolher-um-profissional-para-acompanhar-seu-filho",
    title: "Como escolher um profissional para acompanhar seu filho?",
    excerpt: "Mais do que disponibilidade: compatibilidade, formação, referências e acompanhamento próximo.",
    category: "Famílias",
    readMinutes: 6,
    publishedAt: "2026-09-22",
    body: [
      { text: "Escolher quem vai acompanhar seu filho exige muito mais do que encontrar um profissional disponível. É preciso sentir segurança." },
      { heading: "O que observar", text: "Formação, referências, documentação, compatibilidade com o perfil da criança e, principalmente, como o trabalho será acompanhado depois que começar." },
    ],
  },
  {
    slug: "autonomia-por-que-fazer-sozinho-nem-sempre-e-o-objetivo",
    title: "Autonomia: por que fazer sozinho nem sempre é o objetivo?",
    excerpt: "Autonomia é ter o suporte necessário para fazer cada vez mais por si — e não, necessariamente, fazer tudo sozinho.",
    category: "Autonomia",
    readMinutes: 5,
    publishedAt: "2026-09-29",
    body: [
      { text: "Muitas vezes confundimos autonomia com independência total. Na prática, todos nós dependemos de apoios — pessoas, ferramentas, rotinas." },
      { heading: "Suporte que amplia", text: "Um bom suporte é aquele que diminui conforme a pessoa conquista novas possibilidades, sempre respeitando seu ritmo e seus objetivos." },
    ],
  },
  {
    slug: "inclusao-escolar-alem-da-sala-de-aula",
    title: "Inclusão escolar além da sala de aula",
    excerpt: "Recreio, passeios, eventos e transições: onde também se constrói o pertencimento.",
    category: "Escolas",
    readMinutes: 4,
    publishedAt: "2026-10-03",
    body: [
      { text: "A escola é mais do que aula. É no pátio, na fila, no passeio e na festa que se constroem relações e identidade." },
    ],
  },
  {
    slug: "como-familia-e-escola-podem-trabalhar-juntas",
    title: "Como família e escola podem trabalhar juntas?",
    excerpt: "Comunicação estruturada, objetivos compartilhados e respeito aos papéis de cada um.",
    category: "Escolas",
    readMinutes: 5,
    publishedAt: "2026-10-05",
    body: [
      { text: "Quando família e escola dialogam com clareza, o estudante percebe coerência entre os ambientes — e isso traz segurança." },
    ],
  },
  {
    slug: "neurodiversidade-e-vida-adulta",
    title: "Neurodiversidade e vida adulta",
    excerpt: "Trabalho, deslocamentos, vida social e cultural: como o suporte individualizado continua fazendo sentido depois da escola.",
    category: "Autonomia",
    readMinutes: 6,
    publishedAt: "2026-10-06",
    body: [
      { text: "A vida adulta traz novos contextos e novas demandas. O suporte individualizado pode acompanhar essa transição, ampliando a participação e a segurança." },
    ],
  },
];

export async function getPosts(limit?: number): Promise<Post[]> {
  // SQL: select * from posts where status = 'published' order by published_at desc limit $1
  const sorted = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return limit ? sorted.slice(0, limit) : sorted;
}

export async function getPost(slug: string): Promise<Post | undefined> {
  // SQL: select * from posts where slug = $1 and status = 'published'
  return posts.find((p) => p.slug === slug);
}

export async function createLead(input: LeadInput): Promise<{ ok: true }> {
  // SQL: insert into leads (name, phone, email, interest, message, source) values (...)
  console.log("[lead] (ainda não persistido)", input);
  return { ok: true };
}
