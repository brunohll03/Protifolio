// Replace these explicit placeholders with the owner's real career information.
// Photos are optional; supply an image URL in photo when available.
export const portfolioName = 'Bruno Lima';
type CareerMilestone = { year: string; label: string; title: string; subtitle?: string; description: string; photo: string; photoAlt?: string; photoFit?: 'cover' | 'contain'; photoBackground?: string; tags: string[] };

export const careerMilestones: CareerMilestone[] = [
  { year: '2016', label: '', title: 'Técnico de testes em hardware e produtos', subtitle: 'Instituto de Pesquisas Eldorado', description: '', photo: '/images/eldorado-logo.svg', photoAlt: 'Logotipo do Instituto de Pesquisas Eldorado', photoFit: 'contain', photoBackground: '#827e7f', tags: [] },
  { year: '2016', label: '', title: 'Técnico em Eletroeletrônica', subtitle: 'COTUCA', description: '', photo: '/images/cotuca-8051.png', tags: [] },
  { year: '2023', label: '', title: 'Experiência internacional', subtitle: 'Morei em Portugal', description: '', photo: '/images/portugal-2023.png', photoAlt: 'Foto em Portugal', tags: [] },
  { year: '2024', label: '', title: 'Estagiário QA/QC (aplicação Windows)', subtitle: 'SiDi', description: '', photo: '/images/sidi-2024.png', photoAlt: 'Símbolo do SiDi', photoFit: 'contain', photoBackground: '#000000', tags: [] },
  { year: '2024', label: '', title: 'Graduação em Análise e Desenvolvimento de Sistemas', subtitle: 'Unimetrocamp Wyden', description: '', photo: '/images/unimetrocamp-wyden.png', photoAlt: 'Logotipo da UniMetrocamp Wyden', photoFit: 'contain', photoBackground: '#88185D', tags: [] },
  { year: '2025', label: '', title: 'Analista de QA/QC (aplicação web)', subtitle: 'CPqD', description: '', photo: '/images/cpqd-2026.jpg', photoAlt: 'Logotipo do CPqD com o slogan Conecte-se ao novo', photoFit: 'cover', tags: [] },
  { year: '2026', label: '', title: 'Residência tecnológica em IA', subtitle: 'PUC Campinas', description: '', photo: '/images/puc-campinas.jpg', photoAlt: 'Logotipo da PUC Campinas', photoFit: 'cover', tags: [] },
  { year: '2027', label: '', title: 'MBA em Cibersegurança', subtitle: 'USP/Esalq', description: '', photo: '/images/mba-usp-esalq.jpg', photoAlt: 'Logotipo do MBA USP/Esalq', photoFit: 'cover', tags: [] },
];
