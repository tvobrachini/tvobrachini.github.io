export interface NavLink {
  href: string;
  label: string;
}

export interface Role {
  title: string;
  startDate: Date;
  endDate?: Date; // undefined means "Present"
  bullets?: string[];
}

// One entry per employer; roles are listed newest first.
export interface ExperienceItem {
  company: string;
  companyUrl: string;
  badge: string;
  dotColor: string;
  roles: Role[];
  // Shown after the roles when one scope covers all of them.
  bullets?: string[];
}

export interface FoundationalRole {
  title: string;
  company: string;
  period: string;
  details?: string;
}

export interface StrategicProject {
  title: string;
  repoUrl: string;
  caseStudyUrl: string;
  stack: string;
  summary: string;
  details: string[];
  status: string;
  sample?: SampleOutput;
}

// Values copied from a file committed in the project repo, never written by hand.
export interface SampleOutput {
  caption: string;
  sourceUrl: string;
  rows: [label: string, value: string][];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  institutionUrl: string;
  period: string;
  description: string;
}

export interface TrainingItem {
  title: string;
  issuer: string;
}

export interface Publication {
  title: string;
  url: string;
  source: string;
}

export function formatDuration(startDate: Date, endDate: Date = new Date()): string {
  let years = endDate.getUTCFullYear() - startDate.getUTCFullYear();
  let months = endDate.getUTCMonth() - startDate.getUTCMonth();
  if (months < 0) {
    years--;
    months += 12;
  }
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} YR${years > 1 ? 'S' : ''}`);
  if (months > 0) parts.push(`${months} MO${months > 1 ? 'S' : ''}`);
  return parts.join(' ') || '0 MOS';
}

export const navLinks: NavLink[] = [
  { href: '#executive-summary', label: 'Summary' },
  { href: '#capabilities', label: 'Expertise' },
  { href: '#strategic-projects', label: 'Projects' },
  { href: '#professional-experience', label: 'Experience' },
  { href: '#credentials', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export const personalInfo = {
  name: 'Tiago Vinícius de Oliveira Brachini',
  displayName: 'Tiago Brachini',
  eyebrow: 'Global IT Audit Specialist · Agentic Auditor · Brazil (UTC-3)',
  tagline: 'Global IT Audit Specialist',
  headline: 'IT internal audit for cloud, SDLC and SOX — with AI tooling a human still signs off.',
  lead:
    '10+ years across PwC and three publicly listed fintechs (Nubank, Mercado Livre, Stone). ITGC/ITAC, SOX/ICFR, technology risk and cybersecurity audit on AWS and GCP — including Pix and Open Finance controls in Brazil. I also build the automation: Python, SQL and Scala analytics, and open-source audit tools that run deterministic checks on AI drafts and leave the decision to a human reviewer.',
  availability:
    'Selective about next steps. Open to conversations about fully remote IT audit, technology risk and GRC roles, with working-hours overlap across the Americas and Europe (UTC-3).',
  location: 'Bragança Paulista, São Paulo, Brazil (UTC-3)',
  languages: 'Portuguese (native) · English (fluent) · Spanish (basic)',
  proofStrip: [
    '10+ years in IT audit (since 2015)',
    'PwC → Stone → Mercado Livre → Nubank',
    'ITGC/ITAC · SOX/ICFR · AWS/GCP · Pix & Open Finance',
    '2 open-source audit tools, built for human review',
  ],
  linkedinUrl: 'https://www.linkedin.com/in/tvobrachini',
  githubUrl: 'https://github.com/tvobrachini',
  siteUrl: 'https://tvobrachini.github.io',
  profileImage: '/profile.webp',
  cvEnUrl: '/Tiago_Brachini_CV_EN_2026.pdf',
  cvPtUrl: '/Tiago_Brachini_CV_PT_2026.pdf',
};

export const experiences: ExperienceItem[] = [
  {
    company: 'Nubank (NYSE: NU)',
    companyUrl: 'https://international.nubank.com.br/about/',
    badge: 'Regulated fintech | Multinational scope',
    dotColor: '#a889b0',
    roles: [
      {
        title: 'Global IT Audit Specialist',
        startDate: new Date('2025-09-01'),
      },
      {
        title: 'IT Internal Auditor',
        startDate: new Date('2023-03-01'),
        endDate: new Date('2025-09-01'),
      },
    ],
    bullets: [
      'Plan and lead risk-based IT and cybersecurity audits from risk assessment and scoping to reporting, including SDLC governance, security governance, cloud environments (AWS, GCP) and vulnerability management.',
      'Evaluate ITGCs and ITACs in a SOX/ICFR context, including identity and access management, change management, program development, IT operations and risk and control matrices (RCMs).',
      'Audit IT and security controls over Pix (Brazil’s instant-payment system) and Open Finance (open-banking data sharing), both regulated by the Banco Central do Brasil.',
      'Audit third-party risk (TPRM), review SOC 2 Type II and ISAE reports, and test controls against ISO 27001, PCI DSS and NIST CSF, mapping controls and scoping with the Secure Controls Framework (SCF).',
      'Automate audit testing and data analytics with Python, SQL, Scala and Databricks; apply AI tools to audit documentation and control testing with human review.',
      'Rate IT risks by likelihood and impact, challenge proposed risk treatment, track exceptions and corrective action plans to closure, and report to engineering leads and general managers.',
    ],
  },
  {
    company: 'Mercado Livre (NASDAQ: MELI)',
    companyUrl: 'https://investor.mercadolibre.com/',
    badge: 'LATAM e-commerce and fintech',
    dotColor: '#C4B160',
    roles: [
      {
        title: 'IT Internal Auditor',
        startDate: new Date('2021-11-01'),
        endDate: new Date('2023-03-01'),
        bullets: [
          'Planned and executed risk-based technical and operational SOX audits across Latin America, including ITGC testing and cloud security reviews.',
          'Ran walkthroughs and interviews with process and control owners and coordinated with external auditors.',
          'Led regional IT audit projects with multinational teams.',
          'Built automated audit data analytics in Python (Pandas) and BigQuery SQL for high-volume environments.',
          'Covered third-party risk (TPRM), SOC 2 and ISAE report review, and SAP and Oracle audit programs in an SEC-registered group (Form 10-K, SOX).',
        ],
      },
    ],
  },
  {
    company: 'StoneCo / Stone (NASDAQ: STNE)',
    companyUrl: 'https://www.stoneco.com.br/en/',
    badge: 'Payments fintech',
    dotColor: '#5A8F70',
    roles: [
      {
        title: 'IT Internal Auditor',
        startDate: new Date('2021-02-01'),
        endDate: new Date('2021-11-01'),
        bullets: [
          'Ran risk-based SOX IT (ITGC and ITAC) and operational audits of payment, antifraud and core financial applications, including environments in PCI DSS scope.',
          'Automated control testing and audit data analytics with ACL, Python and BigQuery.',
          'Covered third-party risk (TPRM), SOC 2 and ISAE report review, and SAP and Oracle audit programs in an SEC-registered group (Form 20-F, SOX).',
        ],
      },
    ],
  },
  {
    company: 'PwC Brazil',
    companyUrl: 'https://www.pwc.com/gx/en/about.html',
    badge: 'Big 4 accounting | Risk Assurance',
    dotColor: '#B86B49',
    roles: [
      { title: 'Senior Associate', startDate: new Date('2018-07-01'), endDate: new Date('2021-02-01') },
      { title: 'Experienced Associate', startDate: new Date('2017-07-01'), endDate: new Date('2018-07-01') },
      { title: 'Associate', startDate: new Date('2016-07-01'), endDate: new Date('2017-07-01') },
      { title: 'Trainee', startDate: new Date('2015-07-01'), endDate: new Date('2016-07-01') },
    ],
    bullets: [
      'Planned and executed IT and business process audits (ITGC, SOX/ICFR) for major financial institutions and other clients, applying COSO and COBIT.',
      'Led a multinational SOX 404 engagement for a Brazil-headquartered global consumer-goods group with NYSE-listed securities, coordinating internal-controls testing across international component teams.',
      'Covered the Brazil component of a global client’s SOX 404 audit, including a system implementation with controls tested before, during and after go-live.',
      'Prepared and reviewed SOC 1 and SOC 2 attestation engagements.',
      'Built process flowcharts and risk and control matrices (RCMs); tested control design and operating effectiveness (TOD/TOE), including system-generated reports (IPE) and segregation of duties.',
      'Coordinated audit teams, reviewed working papers, evaluated deficiencies and followed up remediation with management.',
    ],
  },
];

export const foundationalRoles: FoundationalRole[] = [
  {
    title: 'PHP Developer',
    company: 'Tmax Technology',
    period: 'Jul 2014 – Jul 2015',
  },
  {
    title: 'Software Development Intern',
    company: 'OSG Sulamericana',
    period: 'Jul 2012 – Jul 2013',
    details: 'Exposure to J-SOX requirements.',
  },
  {
    title: 'Research Intern',
    company: 'IFSP',
    period: 'Jun 2012 – Dec 2012',
    details: 'Research internship on the semantic web.',
  },
  {
    title: 'Software Developer',
    company: '3Wise Tecnologia',
    period: 'Jun 2011 – May 2012',
  },
];

export const projectDisclaimer =
  'Personal open-source projects, built on my own time. Not affiliated with, sponsored by or endorsed by any employer.';

export const strategicProjects: StrategicProject[] = [
  {
    title: 'GRC Audit Swarm',
    repoUrl: 'https://github.com/tvobrachini/grc-audit-swarm',
    caseStudyUrl: 'https://github.com/tvobrachini/grc-audit-swarm/blob/master/CASE_STUDY.md',
    stack: 'Python, FastAPI, React, OSCAL 1.2.1',
    summary:
      'Research prototype that drafts an IT audit across Planning, Fieldwork and Reporting, with human approval gates between phases.',
    details: [
      '13 deterministic audit-methodology checks and a QA review, optionally on a separate model family, before human sign-off.',
      'Read-only AWS evidence collection, a SHA-256 evidence vault and OSCAL 1.2.1 Assessment Results export.',
      'Named human approver at each phase. Reviewer decisions are recorded beside the AI draft in a hash-chained trail.',
      'The workflow sends evidence from a real AWS account to a model only if a setting allows it. A sole practitioner can opt in to a disclosed self-review mode.',
    ],
    status:
      'Status: research prototype. The evidence layer is measured in CI; no real-model result is published yet.',
    // From docs/sample-run/oscal.json and report.md on master.
    sample: {
      caption: 'One finding from the committed sample run. Demo mode: synthetic evidence, no AWS account, no language model.',
      sourceUrl: 'https://github.com/tvobrachini/grc-audit-swarm/tree/master/docs/sample-run',
      rows: [
        ['control', 'CTRL-02 | Exception | 3 items tested, 1 exception'],
        ['quote', 'Bucket demo-analytics-exports: Verdict=PUBLIC, Reasons=ACL grants AllUsers READ'],
        ['vault', '3a38e557-cbd3-4c30-9485-d57539e9f9c4 | quote verified in vault'],
        ['review', 'Signed off at the Fieldwork gate by Ivan In-Charge (demo)'],
        ['trail', 'Chain intact (sha256), checked at export'],
        ['export', 'OSCAL 1.2.1 Assessment Results'],
      ],
    },
  },
  {
    title: 'SCF Auto-Crosswalker',
    repoUrl: 'https://github.com/tvobrachini/scf-auto-crosswalker',
    caseStudyUrl: 'https://github.com/tvobrachini/scf-auto-crosswalker/blob/main/CASE_STUDY.md',
    stack: 'Python, Streamlit, sentence-transformers, LLM, OSCAL 1.2',
    summary:
      'Suggests Secure Controls Framework control IDs for IT policies, AWS Security Hub findings and audit scopes, for human review.',
    details: [
      'Policy and finding mappings carry a NIST IR 8477 relationship, and code checks any quotes against the source text.',
      'Retrieval shortlist contains a published-mapping control in 62% of 221 definitions, against 46% by keyword and 23% by chance.',
      'That figure is a retrieval ceiling, not an accuracy claim.',
      'Deterministic gap analysis against frameworks such as SOC 2, with CSV and OSCAL export.',
    ],
    status: 'Status: personal open-source tool, v0.2.0. CI runs tests, type checks and security scans. Every suggestion needs human review.',
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'ITGC, ITAC and SOX/ICFR',
    description:
      'Access, change, development and IT operations controls; RCMs, walkthroughs, TOD/TOE, IPE and deficiency evaluation.',
    skills: ['IT audit', 'Internal audit', 'ITGC', 'ITAC', 'SOX/ICFR', 'Technology risk', 'Risk assessment'],
  },
  {
    title: 'Cloud and cybersecurity audit',
    description:
      'AWS and GCP control audit, IAM audit, SDLC and DevSecOps governance, and vulnerability management audit. ISO 27001, PCI DSS and NIST CSF are frameworks I test against.',
    skills: ['AWS', 'GCP', 'Cloud security audit', 'IAM audit', 'SDLC governance', 'DevSecOps controls', 'ISO 27001', 'PCI DSS', 'NIST CSF'],
  },
  {
    title: 'Technology and third-party risk',
    description:
      'TPRM audit, SOC 1 and SOC 2 and ISAE report review, and Secure Controls Framework mapping for scoping and gap analysis.',
    skills: ['TPRM', 'SOC 1', 'SOC 2', 'ISAE review', 'SCF', 'OSCAL', 'Pix', 'Open Finance'],
  },
  {
    title: 'Data and AI for audit',
    description:
      'Audit analytics and automation with deterministic checks, traceable evidence and human-in-the-loop review of every AI draft.',
    skills: ['Python', 'SQL', 'Scala', 'Databricks', 'BigQuery', 'Audit automation', 'LLM agents', 'Human-in-the-loop'],
  },
  {
    title: 'Languages',
    description: 'Working languages across multinational audit teams.',
    skills: ['Portuguese (native)', 'English (fluent)', 'Spanish (basic)'],
  },
];

export const education: EducationItem[] = [
  {
    title: 'Undergraduate degree (Tecnólogo) in IT Management',
    institution: 'FATEC Bragança Paulista',
    institutionUrl: 'https://www.cps.sp.gov.br/fatec/',
    period: '2012',
    description: 'Brazilian higher-education technology degree (Tecnólogo).',
  },
  {
    title: 'Computer Science exchange',
    institution: 'Trinity College Dublin',
    institutionUrl: 'https://www.tcd.ie/about/',
    period: '2013–2014',
    description: 'Computer Science coursework in Dublin, Ireland, through the Science Without Borders exchange program.',
  },
];

export const training: TrainingItem[] = [
  {
    title: 'AWS Cloud Audit Academy (Cloud Agnostic)',
    issuer: 'AWS training, 2021',
  },
];

export const publication: Publication = {
  title: 'Impact of systemic management on project development: A study in a software house',
  url: 'https://www.researchgate.net/publication/319282476_Impacto_da_gestao_sistemica_no_desenvolvimento_de_projetos_um_estudo_em_uma_Software_House',
  source: 'ResearchGate',
};
