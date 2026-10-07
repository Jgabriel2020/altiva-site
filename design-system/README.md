Altiva é uma empresa de soluções individualizadas de apoio, inclusão e autonomia para pessoas neurodivergentes, em João Pessoa – PB. Este sistema traduz o **Manual de Marca da Altiva** (paleta, tipografia, logotipos, normas de uso e padrão) para o site. A estrutura de páginas segue a referência de site institucional de cuidado (quem somos, serviços, equipe, contato); o visual segue apenas este sistema.

Quatro palavras orientam tudo:

| | |
| --- | --- |
| **Sofisticada** | sem ser fria |
| **Humana** | sem ser infantilizada |
| **Técnica** | sem parecer hospitalar |
| **Discreta** | sem parecer distante |

## Conteúdo e tom de voz

- **Acolhedor, mas nunca infantilizado.** Fale com famílias, escolas e profissionais de saúde como adultos. Nada de diminutivos, exclamações em série ou emojis.
- **Técnico, mas nunca impessoal.** Mostre método ("Conversamos → Compreendemos → Selecionamos → Acompanhamos → Evoluímos") em linguagem simples.
- **Seguro e firme.** Frases curtas e afirmativas: "Confiança se constrói em cada etapa."
- Trate o leitor por **você**; a empresa fala como **nós** ("Na Altiva, acreditamos…").
- Fale de **pessoas**, não de diagnósticos: "pessoas neurodivergentes", "cada pessoa". Evite listas clínicas.
- Prefira convites a ordens nos CTAs: "Vamos conversar sobre o que é importante para você?", "Conheça o serviço →", "Falar com a Altiva". Evite "Entre em contato conosco!".
- **Não use** quebra-cabeças, fita do autismo, desenhos infantis, azul hospitalar ou lilás — a Altiva se posiciona como empresa premium e contemporânea.
- Caixa: títulos sempre em CAIXA-ALTA (como no manual); texto corrido em caixa normal; frases-manifesto (`statement`) em caixa normal e itálico.

Exemplos reais de copy:

> Autonomia não significa fazer tudo sozinho. Significa ter o suporte necessário para fazer cada vez mais por si.

> Você não precisa administrar sozinho cada detalhe do acompanhamento.

## Cor

A paleta do manual tem quatro cores. Use-as por estes tokens:

- Fundo predominante creme: `surface` (`altiva-cream`). Alterne seções com `surface-sand` e, para peso institucional, com seções em marinho (envolva a seção em `data-theme="dark"`, ou use o componente `Section tone="dark"`).
- Texto: `ink` para títulos e corpo; `ink-muted` para texto secundário. Nunca texto cinza claro sobre creme.
- Dourado é **detalhe pontual**: `accent` em fios, losangos e ornamentos; `accent-ink` para eyebrows e numerais. Nunca pinte grandes áreas de dourado no site — o bloco dourado do manual é reservado a peças impressas e capas.
- `altiva-slate` aparece em faixas de destaque com texto `altiva-cream`, nunca com dourado por cima.
- Botão principal: `action` com texto `on-action` (marinho/creme no claro, dourado/marinho no escuro).
- Proporção aproximada por página: 70% creme/areia, 20% marinho, 8% ardósia, 2% dourado.

O seu documento de direcionamento sugeria sálvia e grafite; o manual não tem essas cores, então elas **não** fazem parte do sistema. Se forem desejadas, entram como tokens novos.

## Tipografia

- **Bodoni Moda** (`display`, `h1`–`h4`, `numeral`, `statement`) para títulos, sempre em CAIXA-ALTA, peso 400, levemente espaçada — exatamente como no manual.
- **Poppins Light** (`lead`, `body`, `small`) para textos; Poppins Regular 400 só em `eyebrow` e `label` (caixa-alta, espaçamento largo).
- Um único `display` por página (hero). Limite o texto corrido a `measure` (640px).
- Numerais "01", "02" de serviços e etapas em `numeral` + `accent-ink`.

## Logotipo

Arquivos no grupo **Logos** (PNG transparente, recortado do pacote oficial):

- `altiva-horizontal-*` — padrão para o cabeçalho do site.
- `altiva-horizontal-autonomia-*` — com o subtexto "AUTONOMIA E CUIDADO"; use no rodapé e em peças institucionais.
- `altiva-vertical-*` — aberturas centradas, redes sociais.
- `altiva-wordmark-*` — quando o símbolo já aparece por perto.
- `altiva-simbolo-*` — símbolo (Abraço + Flor), favicon, selos, padrão.

Escolha a cor pelo fundo: **navy** sobre creme/areia/branco; **cream** ou **gold** sobre marinho; **white** sobre ardósia ou fotografia escura. Normas do manual — nunca: distorcer, rotacionar, alterar a proporção ou o espaçamento do texto, mudar as cores fora destas quatro, ou trocar a hierarquia (subtexto acima do nome). Respeite a área de proteção: pelo menos a altura do "A" de ALTIVA em volta do logo. Altura mínima do horizontal no site: 28px.

## O símbolo e o padrão

O símbolo nasce de quatro **abraços** (braços abertos que amparam sem aprisionar) que, juntos, formam uma **flor** que se abre. Use-o como padrão (componente `Pattern`): repetido em grade diagonal, como no manual, em marinho sobre creme ou creme/dourado sobre marinho, com opacidade baixa (8–14%) atrás de conteúdo. No máximo um bloco com padrão por página.

## Fotografia

Fotografia editorial, natural e luminosa: crianças, adolescentes e jovens em contextos cotidianos (escola, rua, casa, cultura), nunca clínicos. Tons quentes de madeira, linho, pedra clara — a mesma atmosfera dos mockups do manual. Sem imagens genéricas de banco, sem mãos dadas em close, sem jaleco hospitalar. Fotos em cantos retos (`radius-0`); fotos de equipe podem ser circulares (`radius-full`).

## Espaço, forma e movimento

- Muito espaço em branco: seções com `space-9` vertical (desktop) / `space-8` (celular); hero e manifestos com `space-10`.
- Cantos retos (`radius-0`) em tudo; `radius-sm` só em campos. Sem sombras: separe com cor de fundo e com `line`.
- Grid de 12 colunas até `container` (1200px), gutter `space-6`; margem lateral `space-4` no celular.
- Movimento discreto: fades de 200–300ms, nada que salte ou balance.
- Foco: contorno sólido de 2px em `focus`, afastado 3px. Nunca remova o foco.

## Ícones

O manual não define família de ícones. Use o mínimo: setas tipográficas (→) nos links, o losango hairline em `accent` como marcador de lista, e ícones de traço fino (1–1.5px) apenas para WhatsApp, Instagram e e-mail no rodapé. Nada de emojis.

## Componentes

Feitos para as seções do site: `Section`, `SiteHeader`, `SectionHeading`, `Button`, `Statement`, `ServiceCard`, `FeatureList`, `ProcessSteps`, `Checklist`, `Pattern`, `ContactForm`, `SiteFooter`, `Logo`. Cada um tem guia e preview próprios. O `Logo` aponta para os arquivos deste sistema; no site final, baixe os PNGs do grupo Logos, hospede-os e passe a URL em `src`.
