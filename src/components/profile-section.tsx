import { ArrowRight, ArrowUpRight, Linkedin } from 'lucide-react';

const skillGroups = [
  {
    title: 'QA e estratégia',
    description: 'Da análise de requisitos ao acompanhamento dos resultados em times ágeis.',
    skills: ['Requisitos', 'Planejamento', 'Cenários e casos de teste', 'Evidências', 'Defeitos', 'Estimativas', 'Relatórios', 'QA / QC ágil'],
  },
  {
    title: 'Automação e ferramentas',
    description: 'Testes web e aplicações desktop Windows, além de APIs e colaboração.',
    skills: ['Python', 'Playwright', 'pytest', 'Postman', 'Insomnia', 'Swagger', 'Locust', 'Power BI', 'Jira', 'Zephyr', 'DBeaver', 'Git', 'GitHub', 'Bitbucket', 'Docker', 'Jenkins', 'VS Code'],
  },
  {
    title: 'Inteligência artificial',
    description: 'Conhecimentos em IA aplicada, modelos de linguagem e operação de modelos.',
    skills: ['Machine Learning', 'Redes neurais', 'Agentes de IA', 'RAG', 'LLMs', 'Engenharia de prompt', 'MLOps'],
  },
];

const skillTagColors = ['blue', 'violet', 'mint', 'amber', 'rose', 'cyan', 'orange', 'indigo'] as const;

function getSkillTagColor(skill: string) {
  const hash = [...skill].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);
  return skillTagColors[hash % skillTagColors.length];
}

export function ProfileSection() {
  return <section id="perfil" className="section hero profile-section" aria-labelledby="profile-title">
    <div className="hero-copy">
      <span className="hero-kicker"><span /> 01 / PERFIL PROFISSIONAL · QUALIDADE DE SOFTWARE</span>
      <h1 id="profile-title">Olá, sou<br />Bruno <span>Lima</span><span className="hero-period">.</span></h1>
      <p>Analista de QA com foco em qualidade de software e automação de testes, com interesse em Inteligência Artificial, Agentes de IA, Machine Learning e Cibersegurança. Busco integrar essas tecnologias aos processos de garantia da qualidade, explorando soluções inteligentes para automação, segurança e melhoria contínua de software.</p>
      <div className="hero-actions">
        <a className="button-primary" href="https://www.linkedin.com/in/bruno-lima-420154112/" target="_blank" rel="noreferrer noopener">
          <Linkedin size={16} /> Meu LinkedIn <ArrowUpRight size={16} />
        </a>
        <a className="button-secondary" href="#trajetoria">Conheça minha trajetória <ArrowRight size={16} /></a>
      </div>
      <div className="profile-credentials">
        <div className="profile-certification">
          <img className="profile-certification-seal" src="/images/istqb-ctfl-badge.png" alt="Selo ISTQB Certified Tester Foundation Level" loading="lazy" />
          <div className="profile-certification-copy">
            <span>CERTIFICAÇÃO</span>
            <strong>ISTQB® CTFL</strong>
            <small>Certified Tester Foundation Level</small>
          </div>
        </div>
      </div>
    </div>

    <div className="hero-art profile-photo-art">
      <div className="art-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <figure className="profile-photo-frame">
        <img src="/images/profile-campinas-innovation-week.jpeg" alt="Bruno Lima no Campinas Innovation Week 2026" loading="eager" />
      </figure>
    </div>

    <div className="profile-skills" aria-label="Competências e ferramentas">
      {skillGroups.map((group) => <article className="profile-skill-card" key={group.title}>
        <span className="profile-skill-label">COMPETÊNCIAS</span>
        <h2>{group.title}</h2>
        <p>{group.description}</p>
        <div className="profile-skill-tags">{group.skills.map((skill) => <span className={`profile-skill-tag--${getSkillTagColor(skill)}`} key={skill}>{skill}</span>)}</div>
      </article>)}
    </div>
  </section>;
}
