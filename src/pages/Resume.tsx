import "./Resume.css";

const courses = [
  { name: "Java", provider: "Rocketseat", status: "em andamento" },
  {
    name: "Banco de Dados com PostgreSQL",
    provider: "Rocketseat",
    status: "em andamento",
  },
  {
    name: "Introduction to Cybersecurity",
    provider: "Cisco",
    status: "concluído",
  },
  { name: "Trilha Fullstack", provider: "Rocketseat", status: "concluído" },
  {
    name: "Introdução ao Node.js",
    provider: "Rocketseat",
    status: "concluído",
  },
  { name: "JavaScript", provider: "Rocketseat", status: "concluído" },
  {
    name: "JavaScript e ECMAScript",
    provider: "Curso em Vídeo",
    status: "concluído",
  },
  {
    name: "Fundamentos de HTML e CSS",
    provider: "Rocketseat",
    status: "concluído",
  },
  { name: "Git e GitHub", provider: "Rocketseat", status: "concluído" },
  {
    name: "Lógica de Programação com JavaScript",
    provider: "Alura",
    status: "concluído",
  },
];

export function Resume() {
  return (
    <section className="shell resume-page">
      <span className="eyebrow">currículo</span>
      <div className="resume-heading-row">
        <h1>Leonardo Cassiano B. Pereira</h1>
        <a
          className="resume-download-btn"
          href="/Curriculo-Leonardo-Bruchez.pdf"
          target="_blank"
          rel="noreferrer"
        >
          baixar currículo em PDF ↓
        </a>
      </div>

      <p className="resume-intro">
        Estudo programação desde janeiro de 2025 — o primeiro contato foi numa
        imersão de back-end no fim de 2024. Ainda no início da faculdade, mas já
        com uma boa base em HTML, CSS e JavaScript, vários projetos pequenos
        feitos sozinho e sites publicados pra clientes. Hoje lidero o AWS Student Builder Group da Estácio São José.
        Busco estágio em desenvolvimento (back-end/full stack) ou
        infraestrutura de TI, com interesse em Cloud/AWS e DevOps, pra aprender
        com gente mais experiente e trocar o "aprendi sozinho" por "aprendi em
        produção".
      </p>

      <div className="resume-grid">
        <div>
          <h2>Formação</h2>
          <dl className="resume-list">
            <div>
              <dt>Análise e Desenvolvimento de Sistemas</dt>
              <dd>
                Centro Universitário Estácio de Santa Catarina, Campus São José
                (Barreiros) — 3º semestre, noturno, em andamento
              </dd>
            </div>
            <div>
              <dt>Técnico em Manutenção de Aeronaves (Aviônicos)</dt>
              <dd>
                SENAI Palhoça, com prática no Aeroclube Costa Esmeralda.
                Vivência em diagnóstico de falhas, leitura de
                documentação técnica em inglês e rotinas de qualidade — reforçou
                atenção aos detalhes e trabalho em equipe.
              </dd>
            </div>
          </dl>

          <h2>Experiência em TI</h2>
          <dl className="resume-list">
            <div>
              <dt>Líder — AWS Student Builder Group</dt>
              <dd>
                Estácio São José (Barreiros), nov/2026 – atual. Fundador e líder
                do primeiro AWS Student Builder Group da Estácio; organização de
                meetups e parcerias com a comunidade AWS da Grande
                Florianópolis.
              </dd>
            </div>
            <div>
              <dt>Desenvolvedor Web Freelancer</dt>
              <dd>
                Set/2025 – mar/2026. Criação e publicação de sites para clientes
                (HTML/CSS/JS e React), deploy na Vercel e configuração de
                domínios.
              </dd>
            </div>
            <div>
              <dt>Projeto Inclusão Digital — Monitoria</dt>
              <dd>
                Abril a julho de 2026. Orientação e acompanhamento de
                participantes em atividades de inclusão digital, com comunicação
                clara e suporte ao uso de tecnologia.
              </dd>
            </div>
          </dl>

          <h2>Como trabalho</h2>
          <p>
            O que eu domino hoje é HTML5, CSS3 e JavaScript — é com eles que fiz
            meus projetos sozinho, do zero. React e Node.js eu estudei nos
            cursos da Rocketseat e tenho uma base, mas ainda não domino. Na
            parte de publicar, já fiz deploy na Vercel e
            configurei domínios no Registro.br pros sites de clientes.
          </p>
          <p>
            Em estudo agora: Java pra back-end (curso da Rocketseat), PostgreSQL
            e SQL (faculdade e Rocketseat), e na infraestrutura, noções de redes
            e Linux (Debian),
            além de fundamentos de segurança da informação. Python eu tive como
            matéria na faculdade e usei numa imersão da Rocketseat — sei o
            básico, mas ainda não domino. Back-end, infra e cloud (AWS) são onde
            quero focar daqui pra frente.
          </p>
          <p>
            IA generativa entrou de vez na minha rotina, não só como
            curiosidade: o Claude Code é ferramenta de trabalho pra escrever e
            revisar código no dia a dia, e ChatGPT/Gemini resolvem pesquisa
            rápida e automação de tarefa chata. Sei separar o que é atalho de
            produtividade do que precisa de mim entendendo de verdade o que o
            código faz.
          </p>
        </div>

        <div>
          <h2>Cursos e certificados</h2>
          <ul className="course-list">
            {courses.map((course) => (
              <li key={course.name}>
                <div>
                  <span className="course-name">{course.name}</span>
                  <span className="course-provider">{course.provider}</span>
                </div>
                <span
                  className={`eyebrow course-status${course.status === "em andamento" ? " course-status-active" : ""}`}
                >
                  {course.status}
                </span>
              </li>
            ))}
          </ul>

          <h2>Informações adicionais</h2>
          <ul className="course-list resume-extra-list">
            <li>
              Inglês intermediário, suficiente pra ler documentação técnica.
            </li>
            <li>
              Interesse em back-end, infraestrutura, redes e cloud computing
              (AWS).
            </li>
            <li>
              Perfil autodidata, com aprendizado contínuo, organização e
              comunicação pra suporte e orientação de usuários.
            </li>
            <li>Entusiasta de hardware e otimização de sistemas.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
