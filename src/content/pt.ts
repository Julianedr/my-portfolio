import type { Dictionary } from './types';

// Textos em PORTUGUÊS (Brasil). A estrutura é idêntica à de en.ts:
// se faltar algo aqui, o VS Code mostra um erro vermelho.

const pt: Dictionary = {
  meta: {
    title: 'Juliane Rodrigues — UX/UI Designer & Desenvolvedora Front-End',
    description:
      'Portfólio de Juliane Rodrigues, UX/UI designer e desenvolvedora front-end de Porto Alegre, RS.',
  },

  nav: {
    about: 'Sobre mim',
    whatIDo: 'O que eu faço',
    projects: 'Projetos',
    contact: 'Contato',
    cta: 'Fale comigo',
    language: 'Idioma',
    skipLink: 'Pular para o conteúdo',
    menu: 'Menu',
    close: 'Fechar',
    backToTop: 'Voltar ao topo',
  },

  hero: {
    greeting: ['Olá, eu sou a ', { text: 'Juliane Rodrigues', tone: 'violet' }],
    role: 'UX/UI Designer & Desenvolvedora Front-End',
    title: [
      'Transformando ideias complexas em ',
      { text: 'experiências digitais simples e de alto impacto.', tone: 'brand' },
    ],
    moreAboutMe: 'Mais sobre mim',
    photoAlt: 'Foto de Juliane Rodrigues',
  },

  marquee: {
    topics: [
      'Design',
      'Experiência do Usuário',
      'Desenvolvimento Front-End',
      'Estratégia de UI',
      'Design Systems',
      'Aplicações Web',
    ],
    tools: [
      'Figma',
      'GitHub Copilot',
      'Jira',
      'Canva',
      'PowerPoint',
      'Framer',
      'Claude',
      'VS Code',
    ],
  },

  about: {
    eyebrow: 'sobre mim',
    headline: [
      'Uma jornada construída com ',
      { text: 'curiosidade', tone: 'violet' },
      ' e ',
      { text: 'ofício', tone: 'cyan' },
      '.',
    ],
    summary: [
      [
        'Com um olhar centrado no usuário e curiosidade pelo que acontece por trás das telas, acredito no poder da ',
        { text: 'estratégia visual', tone: 'strong' },
        ' e da tecnologia para simplificar o dia a dia. Formada em Design Digital e estudante de ',
        { text: 'Análise e Desenvolvimento de Sistemas', tone: 'strong' },
        ', construo produtos digitais que unem estética, propósito e funcionalidade.',
      ],
      [
        'Atualmente, projeto interfaces para softwares de alta complexidade no setor de ',
        { text: 'aviônicos', tone: 'strong' },
        ' — um ambiente que exige raciocínio lógico rigoroso, estratégia profunda e colaboração próxima com as equipes de sistemas de software e de engenharia. Minha trajetória passa por projetos, culturas de equipe e metodologias diversas, com atuação prática na criação de interfaces e de design systems escaláveis.',
      ],
      [
        'Paralelamente ao design, estou expandindo minha jornada no ',
        { text: 'desenvolvimento front-end', tone: 'strong' },
        ', aplicando lógica de programação para dar vida às interfaces na prática. Meu objetivo é criar experiências memoráveis e confiáveis, seja desenhando a jornada ideal do usuário, seja construindo sua lógica com código.',
      ],
    ],
    education: {
      label: ['minha ', { text: 'formação', tone: 'violet' }, ' acadêmica'],
      items: [
        {
          period: '2022',
          title: 'Ensino Médio',
          subtitle: 'Nome da instituição · Concluído em 2022',
        },
        {
          period: '2023 – 2026',
          title: 'Design Digital',
          subtitle: 'ULBRA · Formada em 2026',
        },
        {
          period: '2024 – Atual',
          title: 'Análise e Desenvolvimento de Sistemas',
          subtitle: 'ULBRA · Em andamento',
        },
      ],
    },
    career: {
      label: ['minha ', { text: 'trajetória', tone: 'cyan' }, ' profissional'],
      items: [
        {
          period: '2025 – Atual',
          title: 'Estagiária de UX/UI',
          subtitle: 'Produtos digitais para a indústria aviônica',
          description: [
            'Design e prototipação de interfaces de usuário para produtos digitais da indústria aviônica.',
            'Desenvolvimento front-end de software',
          ],
        },
      ],
    },
    hobbies: {
      title: [
        'Além do ',
        { text: 'design', tone: 'violet' },
        ' e do ',
        { text: 'código', tone: 'cyan' },
      ],
      items: [
        {
          title: 'Games',
          description:
            'Sempre pronta para partidas de FPS e campanhas cooperativas. Ótimo para treinar decisões rápidas e comunicação em equipe.',
        },
        {
          title: 'Música',
          description:
            'Movida por playlists caóticas, que pulam de gênero em gênero, o que der o clima certo para focar ou desacelerar.',
        },
        {
          title: 'Praia e pôr do sol',
          description:
            'Recarregando as energias perto do mar. Nada supera um dia de praia ensolarado para se desconectar das telas e renovar a criatividade.',
        },
      ],
    },
  },

  whatIDo: {
    eyebrow: 'o que eu faço',
    headline: [
      { text: 'Estratégia', tone: 'violet' },
      ', ',
      { text: 'ofício', tone: 'pink' },
      ' e ',
      { text: 'código', tone: 'cyan' },
      ' em cada detalhe.',
    ],
    cards: [
      {
        title: 'Descoberta e Design Thinking',
        description:
          'Traduzo necessidades dos usuários e objetivos de negócio em estratégias de produto validadas, por meio de pesquisa estruturada',
        tags: [
          { label: 'Pesquisa com usuários', kind: 'violet' },
          { label: 'Mapa de empatia', kind: 'violet' },
          { label: 'Pensamento crítico', kind: 'violet' },
          { label: 'Ideação', kind: 'violet' },
          { label: 'FigJam', kind: 'cyan' },
          { label: 'Miro', kind: 'cyan' },
        ],
      },
      {
        title: 'UI Design e Prototipação',
        description:
          'Crio interfaces intuitivas de alta fidelidade e protótipos interativos para validar a usabilidade logo no início',
        tags: [
          { label: 'Figma', kind: 'cyan' },
          { label: 'Figma Make', kind: 'cyan' },
          // TODO: confirmar o que "IA" significa aqui (em português "IA" lembra Inteligência Artificial).
          { label: 'IA & Design', kind: 'violet' },
          { label: 'Testes de usabilidade', kind: 'violet' },
          { label: 'Microinterações', kind: 'violet' },
          { label: 'Arquitetura da informação', kind: 'violet' },
        ],
      },
      {
        title: 'Design Systems',
        description:
          'Construo bibliotecas de componentes escaláveis, baseadas em tokens, que garantem consistência visual e aceleram a entrega',
        tags: [
          { label: 'Identidade visual', kind: 'violet' },
          { label: 'Guias de estilo', kind: 'violet' },
          { label: 'Arquitetura de componentes', kind: 'violet' },
          { label: 'Acessibilidade', kind: 'violet' },
          { label: 'Documentação de UI', kind: 'violet' },
          { label: 'Variáveis do Figma', kind: 'violet' },
        ],
      },
      {
        title: 'Desenvolvimento Front-End',
        description:
          'Dou vida às interfaces com código limpo, responsivo e fiel ao design, com foco em desempenho e experiência do usuário',
        tags: [
          { label: 'HTML', kind: 'cyan' },
          { label: 'CSS', kind: 'cyan' },
          { label: 'React', kind: 'cyan' },
          { label: 'TypeScript', kind: 'cyan' },
          { label: 'Git', kind: 'cyan' },
          { label: 'GitHub', kind: 'cyan' },
          { label: 'Flutter', kind: 'cyan' },
          { label: 'Design responsivo', kind: 'violet' },
          { label: 'Implementação de UI', kind: 'violet' },
        ],
      },
      {
        title: 'Comunicação e Alinhamento de Produto',
        description:
          'Conecto stakeholders, designers e desenvolvedores por meio de documentação clara e alinhamento contínuo',
        tags: [
          { label: 'Apresentações', kind: 'violet' },
          { label: 'Alinhamento com stakeholders', kind: 'violet' },
          { label: 'Documentação', kind: 'violet' },
          { label: 'Colaboração multidisciplinar', kind: 'violet' },
          { label: 'Crítica de design', kind: 'violet' },
        ],
      },
      {
        title: 'Branding Visual e Redes Sociais',
        description:
          'Crio narrativas visuais coesas e materiais digitais que fortalecem a presença da marca e engajam o público',
        tags: [
          { label: 'Consistência de marca', kind: 'violet' },
          { label: 'Narrativa visual', kind: 'violet' },
          { label: 'Design para redes sociais', kind: 'violet' },
          { label: 'Canva', kind: 'cyan' },
          { label: 'Illustrator', kind: 'cyan' },
        ],
      },
    ],
  },

  projects: {
    eyebrow: 'meus projetos',
    headline: ['Veja ', { text: 'meu trabalho', tone: 'violet' }, ' em ação.'],
    viewCase: 'Ver case →',
    origin: { real: 'Projeto real', concept: 'Projeto conceitual' },
    platform: { mobile: 'App mobile', web: 'Website' },
  },

  contact: {
    headline: ['Vamos ', { text: 'conversar', tone: 'brand' }, '!'],
    intro: 'Sempre aberta a boas conversas e novos desafios. Me mande uma mensagem.',
    whatsapp: { label: 'WhatsApp', action: 'Abrir ↗' },
    email: { label: 'E-mail', action: 'Copiar' },
    linkedin: { label: 'LinkedIn', action: 'Abrir ↗' },
    resume: {
      label: 'Currículo',
      value: 'Baixar meu currículo (PDF)',
      action: 'Baixar',
    },
  },

  footer: { role: 'UX/UI Designer & Desenvolvedora Front-End' },

  projectPage: {
    back: 'Voltar para projetos',
    keyInsight: 'Insight principal',
    problem: { title: 'O problema' },
    process: {
      title: 'O processo',
      intro:
        'Uma visão rápida de como isso foi planejado e estruturado. Abra apenas o que quiser ver.',
      skip: 'Ir para o protótipo ↓',
      ideation: 'Ideação',
      wireframes: 'Wireframes',
      planning: {
        title: 'Planejamento',
        summary: 'Público, objetivos e restrições',
      },
      mappedFeatures: {
        title: 'Funcionalidades mapeadas',
        summary: 'O que o produto precisa fazer',
      },
      designSystem: {
        title: 'Design system',
        summary: 'Cores e tipografia, e por quê',
      },
      informationArchitecture: {
        title: 'Arquitetura da informação',
        summary: 'Como o conteúdo está organizado',
      },
      userFlow: {
        title: 'Fluxo do usuário',
        summary: 'O caminho principal pelo produto',
      },
    },
    solution: {
      title: 'A solução',
      intro:
        'O design final, tela por tela. Use as setas ou as miniaturas para navegar e “Ver detalhes” para conhecer o raciocínio por trás de cada imagem.',
      showDetails: 'Ver detalhes',
      hideDetails: 'Ocultar detalhes',
    },
    prototype: {
      title: 'Protótipo interativo',
      subtitle: 'Navegue pelo fluxo principal, como um usuário real faria.',
      open: 'Abrir protótipo',
    },
    next: { eyebrow: 'Próximo projeto', cta: 'Ver case' },
  },
};

export default pt;
