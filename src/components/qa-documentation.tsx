import { isValidElement, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FileText, ClipboardList, Bug, Map, Calculator, ChartNoAxesCombined, Activity, ArrowUpRight, BookOpen, Github, Gauge } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { bugExamples, documents, testScenarios } from '@/data/documentation';

const icons = [ClipboardList, FileText, Map, Calculator, Bug, Gauge, ChartNoAxesCombined, Activity, Github];
function BugReportCards() {
  return <div className="bug-report-list">
    <p className="bug-report-intro"><strong>Contém spoilers.</strong> Cada reporte inclui uma captura da reprodução e seu log local. A simulação não possui backend nem logs de servidor.</p>
    {bugExamples.map(bug => {
      const severity = bug.severity === 'Crítica' ? 'critica' : bug.severity === 'Média' ? 'media' : bug.severity.toLowerCase();
      return <article className="bug-report-card" key={bug.id}>
        <header className="bug-report-card-heading">
          <div><span className="bug-report-id">{bug.id}</span><h3>{bug.title}</h3></div>
          <span className={'bug-report-severity bug-report-severity--' + severity}>{bug.severity}</span>
        </header>
        <p className="bug-report-mapping"><strong>Mapeamento:</strong> {bug.mapping}</p>
        <dl className="bug-report-meta">
          <div><dt>Aplicação</dt><dd>QA Bank / laboratório bancário 1.0</dd></div>
          <div><dt>Navegador</dt><dd>Chromium</dd></div>
          <div><dt>Sistema operacional</dt><dd>Windows</dd></div>
          <div><dt>Ambiente e tipo</dt><dd>Local / simulado</dd></div>
        </dl>
        <section className="bug-report-steps"><h4>Passos para reproduzir</h4><ol>{bug.steps.map((step, index) => <li key={bug.id + '-step-' + index}><span className="bug-step-number">{index + 1}.</span><span>{step}</span></li>)}</ol></section>
        <div className="bug-report-outcomes">
          <section><h4>Resultado esperado</h4><p>{bug.expected}</p></section>
          <section><h4>Resultado atual</h4><p>{bug.actual}</p></section>
        </div>
        <section className="bug-report-evidence" aria-label={`Evidências de ${bug.id}`}>
          <figure className="bug-report-screenshot">
            <figcaption><strong>Screenshot do bug</strong><span>01 / 01</span></figcaption>
            <img src={bug.screenshot} alt={`Screenshot da reprodução de ${bug.id}: ${bug.title}`} loading="lazy" />
          </figure>
          <div className="bug-report-log">
            <h4>Log correspondente <span>reprodução local</span></h4>
            <pre><code>{bug.log}</code></pre>
          </div>
        </section>
      </article>;
    })}
  </div>;
}

function TestCaseCards() {
  return <div className="documentation-card-list test-case-list">
    {testScenarios.map(testCase => <article className="documentation-card test-case-card" key={testCase.id}>
      <header className="test-case-card-heading">
        <span className="test-case-id">{testCase.id}</span>
        <h3>{testCase.title}</h3>
      </header>
      <div className="test-case-steps">
        <p><strong>Dado</strong><span>{testCase.given}</span></p>
        <p><strong>Quando</strong><span>{testCase.when}</span></p>
        <p><strong>Então</strong><span>{testCase.then}</span></p>
      </div>
    </article>)}
  </div>;
}

const performanceEndpoints = [
  { method: 'GET', path: '/', requests: '2.200', failures: 30, p95: 420 },
  { method: 'POST', path: '/loki/api/v1/push', requests: '1.000', failures: 41, p95: 650 },
  { method: 'GET', path: '/images/profile-campinas-innovation-week.jpeg', requests: '800', failures: 20, p95: 360 },
  { method: 'GET', path: '/images/istqb-ctfl-badge.png', requests: '800', failures: 10, p95: 180 },
];

function PerformanceDashboard() {
  const metrics = [
    { label: 'Requisições', value: '4.800', detail: '101 falhas' },
    { label: 'Taxa média', value: '40,0', detail: 'requisições por segundo' },
    { label: 'Falhas', value: '2,1%', detail: 'taxa de erro' },
    { label: 'Latência média', value: '207 ms', detail: 'todas as rotas' },
    { label: 'P95', value: '520 ms', detail: '95% até este tempo' },
    { label: 'P99', value: '890 ms', detail: '99% até este tempo' },
  ];

  return <div className="documentation-card-list performance-board">
    <article className="documentation-card performance-dashboard">
      <header className="performance-dashboard-heading">
        <div>
          <span className="performance-kicker">LOAD TEST · LOCUST + PYTHON</span>
          <p>Requisições à página, telemetria e arquivos estáticos do projeto.</p>
        </div>
      </header>

      <div className="performance-run-settings" aria-label="Configuração da simulação">
        <span><strong>50</strong> usuários virtuais</span>
        <span><strong>5/s</strong> inicialização</span>
        <span><strong>2 min</strong> duração</span>
        <span><strong>Python</strong> executor</span>
      </div>

      <div className="performance-kpis">
        {metrics.map(metric => <div className="performance-kpi" key={metric.label}>
          <span>{metric.label}</span>
          <strong>{metric.value}</strong>
          <small>{metric.detail}</small>
        </div>)}
      </div>

      <section className="performance-latency">
        <div className="performance-latency-heading">
          <h4>Requisições do projeto</h4>
          <span>percentil 95 · ms</span>
        </div>
        <div className="performance-endpoints">
          {performanceEndpoints.map(endpoint => <div className="performance-endpoint" key={endpoint.method + endpoint.path}>
            <div className="performance-endpoint-label">
              <div><span className={'performance-method performance-method--' + endpoint.method.toLowerCase()}>{endpoint.method}</span><code>{endpoint.path}</code></div>
              <strong>{endpoint.p95} ms</strong>
            </div>
            <div className="performance-bar-track" role="img" aria-label={`P95 de ${endpoint.p95} milissegundos em ${endpoint.path}`}>
              <span style={{ width: `${Math.round(endpoint.p95 / 700 * 100)}%` }} />
            </div>
            <small>{endpoint.requests} requisições · {endpoint.failures} falhas</small>
          </div>)}
        </div>
      </section>
    </article>
  </div>;
}

function markdownText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(markdownText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return markdownText(node.props.children);
  return '';
}

function FormulaText({ text }: { text: string }) {
  return <>{text.split(/([A-Za-z][A-Za-z0-9]*_[A-Za-z0-9]+)/g).map((part, index) => {
    const separator = part.indexOf('_');
    if (separator === -1) return part;
    return <span key={index}>{part.slice(0, separator)}<sub>{part.slice(separator + 1)}</sub></span>;
  })}</>;
}

function EstimateFormula({ expression }: { expression: string }) {
  const divisionIndex = expression.indexOf(' ÷ ');
  if (divisionIndex === -1) {
    return <div className="estimate-formula" role="math" aria-label={expression}><FormulaText text={expression} /></div>;
  }

  const leftSide = expression.slice(0, divisionIndex);
  const denominator = expression.slice(divisionIndex + 3);
  const equalsIndex = leftSide.indexOf(' = ');
  const prefix = equalsIndex === -1 ? '' : leftSide.slice(0, equalsIndex + 3);
  const numerator = equalsIndex === -1 ? leftSide : leftSide.slice(equalsIndex + 3);

  return <div className="estimate-formula estimate-formula--fraction" role="math" aria-label={expression}>
    {prefix && <span className="estimate-formula-prefix"><FormulaText text={prefix} /></span>}
    <span className="estimate-fraction">
      <span className="estimate-fraction-numerator"><FormulaText text={numerator} /></span>
      <span className="estimate-fraction-denominator"><FormulaText text={denominator} /></span>
    </span>
  </div>;
}

const estimateMarkdownComponents: Components = {
  pre: ({ children }) => <EstimateFormula expression={markdownText(children).trim()} />,
};

function MarkdownDocumentCard({ content, className = '' }: { content: string; className?: string }) {
  return <div className="documentation-card-list">
    <article className="documentation-card">
      <div className={`markdown-document ${className}`}><ReactMarkdown remarkPlugins={[remarkGfm]} components={className === 'estimate-document' ? estimateMarkdownComponents : undefined}>{content}</ReactMarkdown></div>
    </article>
  </div>;
}

function GrafanaCard() {
  return <div className="documentation-card-list">
    <article className="documentation-card grafana-document-card">
      <span className="grafana-document-label">OBSERVABILIDADE</span>
      <h3>Logs do laboratório</h3>
      <p>Acesse o Grafana Cloud para consultar os painéis e os registros enviados ao Loki.</p>
      <a className="button-primary doc-grafana-link" href="https://copperimpatiens984.grafana.net/a/grafana-kowalski-app/apps/1948/overview?from=now-6h&to=now&timezone=browser" target="_blank" rel="noreferrer">
        Abrir Grafana <ArrowUpRight size={16} />
      </a>
    </article>
  </div>;
}

function GitHubCard() {
  return <div className="documentation-card-list">
    <article className="documentation-card grafana-document-card">
      <span className="grafana-document-label">PERFIL E PROJETOS</span>
      <h3>Meu GitHub</h3>
      <p>Conheça meus projetos, repositórios e contribuições.</p>
      <a className="button-primary doc-grafana-link" href="https://github.com/brunohll03" target="_blank" rel="noreferrer">
        Abrir perfil <ArrowUpRight size={16} />
      </a>
    </article>
  </div>;
}

export function QADocumentation() {
  return <section id="documentacao" className="section documentation-section">
    <div className="section-heading">
      <div><span className="eyebrow"><span>04 /</span> QUALIDADE TAMBÉM SE DOCUMENTA</span><h2>Do cenário à evidência.</h2></div>
      <p>O raciocínio por trás de cada teste, organizado.<br className="desktop-break" /> Explore os documentos do laboratório.</p>
    </div>
    <div className="documentation-layout">
      <div className="doc-aside">
        <div className="doc-aside-icon"><BookOpen size={25} /></div>
        <h3>Um laboratório.<br />Toda a documentação.</h3>
        <div className="doc-aside-stats"><strong>09</strong><span>documentos e links</span></div>
        <a href="#laboratorio">Voltar ao laboratório <ArrowUpRight size={14} /></a>
      </div>
      <Accordion type="single" collapsible className="doc-accordion">
        {documents.map((doc, index) => {
          const Icon = icons[index] ?? FileText;
          return <AccordionItem value={doc.id} key={doc.id}>
            <AccordionTrigger className="doc-trigger">
              <span className="doc-item-icon"><Icon size={20} /></span>
              <span className="doc-item-copy"><strong>{doc.label}</strong><small>{doc.description}</small></span>
              <span className="doc-tag">{doc.tag}</span>
            </AccordionTrigger>
            <AccordionContent>{doc.id === 'bugs' ? <BugReportCards /> : doc.id === 'casos' ? <TestCaseCards /> : doc.id === 'performance' ? <PerformanceDashboard /> : doc.id === 'grafana' ? <GrafanaCard /> : doc.id === 'github' ? <GitHubCard /> : <MarkdownDocumentCard content={doc.content} className={doc.id === 'requisitos' ? 'requirements-document' : doc.id === 'estimativa' ? 'estimate-document' : doc.id === 'plano' ? 'plan-document' : doc.id === 'conclusao' ? 'completion-document' : ''} />}</AccordionContent>
          </AccordionItem>;
        })}
      </Accordion>
    </div>
  </section>;
}
