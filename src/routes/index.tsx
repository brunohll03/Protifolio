import { createFileRoute } from '@tanstack/react-router';
import { ProfileSection } from '@/components/profile-section';
import { CareerTimeline } from '@/components/career-timeline';
import { BankLab } from '@/components/bank-lab';
import { QADocumentation } from '@/components/qa-documentation';
import { portfolioName } from '@/data/career';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Bruno Lima — Portfólio de QA & Laboratório de Bugs' },
    { name: 'description', content: 'Uma trajetória em qualidade de software, um laboratório bancário simulado e documentação completa de QA para praticar testes.' },
    { property: 'og:title', content: 'Bruno Lima — Qualidade além do óbvio' },
    { property: 'og:description', content: 'Explore minha trajetória, encontre bugs em um banco simulado e conheça o raciocínio por trás dos testes.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function Index() {
  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <header id="inicio" className="site-header">
      <a href="#inicio" className="brand" aria-label="Bruno Lima, início">
        <span>{portfolioName}<small>QUALITY ASSURANCE</small></span>
      </a>
      <nav aria-label="Navegação principal">
        <a href="#perfil">Perfil</a>
        <a href="#trajetoria">Trajetória</a>
        <a href="#laboratorio">Laboratório</a>
        <a href="#documentacao">Documentação</a>
      </nav>
    </header>
    <main id="conteudo">
      <ProfileSection />
      <CareerTimeline />
      <BankLab />
      <QADocumentation />
    </main>
  </>;
}
