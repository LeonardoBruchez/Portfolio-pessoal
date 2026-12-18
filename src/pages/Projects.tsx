import { soloProjects, aiProjects } from '../data/projects';
import { ProjectEntry } from '../components/ProjectEntry';
import './Projects.css';

export function Projects() {
  return (
    <section className="shell projects-page">
      <span className="eyebrow">projetos</span>
      <h1>O que eu já construí</h1>
      <p className="projects-intro">
        Separei em duas partes, pra ficar claro o que é o quê. Primeiro, os projetos que escrevi
        sozinho, linha por linha — são mais simples, mas é onde está o que eu realmente domino hoje.
        Depois, projetos maiores em que o código foi feito com IA: neles meu papel foi ter a ideia
        ou entrar no time, definir o que precisava ser feito, orientar e testar.
      </p>

      <h2 className="projects-group-title">Feitos por mim</h2>
      <p className="projects-group-note">HTML, CSS e JavaScript puro, escritos do zero.</p>
      <div className="project-list">
        {soloProjects.map((project, i) => (
          <ProjectEntry key={project.slug} project={project} index={i + 1} full />
        ))}
      </div>

      <h2 className="projects-group-title">Conduzidos com IA</h2>
      <p className="projects-group-note">
        O código não foi escrito por mim diretamente — eu defini, orientei e testei.
      </p>
      <div className="project-list">
        {aiProjects.map((project, i) => (
          <ProjectEntry
            key={project.slug}
            project={project}
            index={soloProjects.length + i + 1}
            full
          />
        ))}
      </div>

      <p className="see-all">
        <a href="https://github.com/LeonardoBruchez?tab=repositories" target="_blank" rel="noreferrer">
          resto dos repositórios no GitHub →
        </a>
      </p>
    </section>
  );
}
