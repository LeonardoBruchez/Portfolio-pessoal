export type ProjectLink = { label: string; url: string };

export type Project = {
  slug: string;
  name: string;
  /** solo: escrito por mim, do zero. ia: código feito com IA, eu conduzindo. */
  group: "solo" | "ia";
  status: string;
  summary: string;
  detail: string[];
  stack: string[];
  repoUrl: string | null;
  repoNote?: string;
  links?: ProjectLink[];
};

const gh = (repo: string) => `https://github.com/LeonardoBruchez/${repo}`;
const pages = (repo: string) => `https://leonardobruchez.github.io/${repo}/`;

export const projects: Project[] = [
  // ── Feitos por mim ────────────────────────────────────────────
  {
    slug: "validador-de-senhas",
    name: "Validador de Senhas",
    group: "solo",
    status: "feito por mim",
    summary:
      "Valida a senha enquanto você digita, checando quatro requisitos com expressões regulares e mostrando na hora quais foram atendidos.",
    detail: [
      "A cada tecla digitada, o JavaScript testa a senha contra quatro regras — mínimo de 8 caracteres, pelo menos um número, uma letra maiúscula e um caractere especial — usando uma regex pra cada uma. Cada requisito tem um indicador que muda de cor quando é atendido, e um botão permite mostrar ou ocultar a senha.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Regex"],
    repoUrl: gh("Validador-de-senhas"),
    links: [{ label: "ver online", url: pages("Validador-de-senhas") }],
  },
  {
    slug: "lista-de-compras",
    name: "Lista de Compras",
    group: "solo",
    status: "feito por mim",
    summary:
      "Lista de compras em JavaScript puro: adicionar, marcar como comprado e remover itens, com validação do texto digitado.",
    detail: [
      "Sem framework nenhum: os itens são criados e removidos manipulando o DOM direto. A remoção usa delegação de eventos (um único listener na lista em vez de um por item), e uma regex limpa números e símbolos do texto antes de adicionar. Quando um item é removido, aparece um aviso que pode ser fechado. Layout responsivo, com versão mobile e desktop.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "DOM"],
    repoUrl: gh("Lista-de-compras-js"),
  },
  {
    slug: "refund",
    name: "Refund",
    group: "solo",
    status: "feito por mim",
    summary:
      "Solicitação de reembolso de despesas: cadastra gastos por categoria, formata o valor em reais enquanto você digita e soma o total automaticamente.",
    detail: [
      "Cada despesa tem nome, categoria e valor. O campo de valor ganha máscara de moeda em reais (R$) durante a digitação, e a lista mostra um ícone por categoria. Ao adicionar ou remover uma despesa, o contador (com singular e plural certinho) e o valor total são recalculados, e o formulário é limpo depois de cada envio.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    repoUrl: gh("refund"),
  },
  {
    slug: "conversores-de-moeda",
    name: "Conversores de Moeda",
    group: "solo",
    status: "feito por mim",
    summary:
      "Dois conversores de moeda: de real pra dólar e euro, e entre moedas selecionáveis — ambos aceitando só valores numéricos.",
    detail: [
      "O primeiro converte um valor em reais pra dólar e euro, com taxas fixas e resultado formatado no padrão de cada moeda. O segundo deixa escolher a moeda e valida a entrada pra aceitar apenas números. Foram dos meus primeiros projetos com lógica e manipulação do DOM.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    repoUrl: null,
    links: [
      { label: "BRL → USD/EUR", url: gh("ConversaoDeMoeda-toBRL") },
      { label: "Dólar e Euro", url: gh("conversorDeMoeda-DolarAndEur") },
    ],
  },
  {
    slug: "exercicios-de-logica",
    name: "Exercícios de lógica em JavaScript",
    group: "solo",
    status: "feito por mim",
    summary:
      "Projetos pequenos dos meus primeiros meses de JavaScript, cada um praticando uma coisa: laços, condicionais, datas e eventos.",
    detail: [
      "Tabuada e contador (laços de repetição), verificador de idade e sistema de multas (condicionais), relógio digital sincronizado com o horário do sistema (datas e intervalos), sorteador de números e calculadora de IMC. São simples, mas foram escritos inteiramente por mim e foi com eles que a lógica de programação começou a fazer sentido.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    repoUrl: null,
    links: [
      { label: "tabuada", url: pages("TabuadaEmJavaScript") },
      { label: "contador", url: pages("contadorEmJavaScript") },
      { label: "verificador de idade", url: pages("Verificador-de-idade") },
      { label: "sistema de multas", url: pages("Sistema-de-multas") },
      { label: "relógio", url: pages("projetoHoraDoDia") },
      { label: "sorteador", url: pages("Sorteador-de-n-meros") },
      { label: "calculadora de IMC", url: pages("calcudora-de-IMC") },
    ],
  },

  // ── Conduzidos com IA ─────────────────────────────────────────
  {
    slug: "sondaweb",
    name: "SondaWeb",
    group: "ia",
    status: "em desenvolvimento",
    summary:
      "Ideia minha, ainda em desenvolvimento: aponta, por área de atuação e cidade, quais empresas locais valem uma abordagem comercial.",
    detail: [
      "A ideia é minha: dado o serviço que alguém oferece (ex: fotografia, social media) e uma cidade, a ferramenta busca negócios locais e sugere quais representam uma boa oportunidade, com uma mensagem de abordagem pronta. O código está sendo escrito com IA — meu papel é definir o que o produto precisa fazer, orientar as mudanças e testar o resultado.",
      "Ainda não está terminado; os próximos passos são contas de usuário, banco de dados e hospedagem em nuvem.",
    ],
    stack: ["Node.js", "React", "PostgreSQL"],
    repoUrl: null,
    repoNote: "repositório privado por enquanto",
  },
  {
    slug: "global-innovators",
    name: "Global Innovators",
    group: "ia",
    status: "startup experience",
    summary:
      "Feito em equipe no programa Startup Experience: recebe um PDF e gera resumo ou questões de múltipla escolha usando a API do Gemini.",
    detail: [
      "Projeto em equipe durante o programa Startup Experience, com o código feito em grande parte com IA. A pessoa envia um PDF, o texto é extraído e a API do Gemini gera um resumo ou questões de múltipla escolha, com nível de dificuldade configurável. Como o plano gratuito da API estourava a cota com frequência, o projeto tem um modo de simulação pra continuar funcionando nos testes.",
    ],
    stack: ["React", "Vite", "Express", "Gemini API"],
    repoUrl: gh("StartupProject"),
  },
  {
    slug: "handflow-ai",
    name: "HandFlow AI",
    group: "ia",
    status: "projeto de imersão",
    summary:
      "Projeto feito durante a imersão de visão computacional da Rocketseat: reconhecimento de gestos manuais em tempo real pela webcam, com Python e MediaPipe.",
    detail: [
      "Foi desenvolvido durante uma imersão da Rocketseat. A primeira parte acompanhei pelas aulas; da metade pra frente segui sozinho, mas sem escrever o código diretamente — montei e conduzi o trabalho com IA, definindo o que o projeto precisava fazer, orientando as mudanças e testando o resultado.",
      "O que o projeto faz: o navegador captura a webcam e envia as imagens pro servidor em Python, onde o MediaPipe identifica os pontos da mão e um classificador decide qual gesto está sendo feito. Foi meu primeiro contato com Python aplicado a visão computacional — não é uma área que eu domine, mas foi uma boa experiência de conduzir um projeto com IA do começo ao fim.",
    ],
    stack: ["Python", "MediaPipe", "WebSocket"],
    repoUrl: gh("computer_vision_app"),
  },
];

export const soloProjects = projects.filter((p) => p.group === "solo");
export const aiProjects = projects.filter((p) => p.group === "ia");
