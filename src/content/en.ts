import type { Dictionary } from './types';

// Textos em INGLÊS (idioma base, igual ao Figma).
// Para trocar um texto, edite só o que está entre aspas.

const en: Dictionary = {
  meta: {
    title: 'Juliane Rodrigues — UX/UI Designer & Front-End Developer',
    description:
      'Portfolio of Juliane Rodrigues, UX/UI designer and front-end developer based in Porto Alegre, Brazil.',
  },

  nav: { 
    about: 'About me',
    whatIDo: 'What I Do',
    projects: 'Projects',
    contact: 'Contact',
    cta: 'Contact me',
    language: 'Language',
    skipLink: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    backToTop: 'Back to top',
  },

  hero: {
    greeting: ['Hi, I’m ', { text: 'Juliane Rodrigues', tone: 'violet' }],
    role: 'UX/UI Designer & Front-End Developer',
    title: [
      'Turning complex ideas into ',
      { text: 'simple, high-impact digital experiences.', tone: 'brand' },
    ],
    moreAboutMe: 'More about me',
    photoAlt: 'Photo of Juliane Rodrigues',
  },

  marquee: {
    topics: [
      'Design',
      'User Experience',
      'Front-End Development',
      'UI Strategy',
      'Design Systems',
      'Web Applications',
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
    eyebrow: 'about me',
    headline: [
      'A journey built through ',
      { text: 'curiosity', tone: 'violet' },
      ' and ',
      { text: 'craft', tone: 'cyan' },
      '.',
    ],
    summary: [
      [
        'Balancing a user-centric eye with curiosity for what happens behind the screens, I believe in the power of ',
        { text: 'visual strategy', tone: 'strong' },
        ' and technology to simplify everyday life. A Digital Design graduate and ',
        { text: 'Systems Analysis & Development', tone: 'strong' },
        ' student, I build digital products that merge aesthetics, purpose, and functionality.',
      ],
      [
        'Currently, I design interfaces for highly complex software in the ',
        { text: 'avionics', tone: 'strong' },
        ' sector — an environment that demands rigorous logical reasoning, deep strategy, and close collaboration with software systems and engineering teams. My background spans navigating diverse projects, team cultures, and methodologies, contributing hands-on to interface creation and scalable design systems.',
      ],
      [
        'Alongside my design work, I am expanding my journey in ',
        { text: 'Front-End Development', tone: 'strong' },
        ', applying programming logic to bring interfaces to life in practice. My goal is to craft memorable and reliable experiences, whether by designing the ideal user journey or building its logic through code.',
      ],
    ],
    education: {
      label: ['my ', { text: 'educational', tone: 'violet' }, ' background'],
      items: [
        {
          period: '2022',
          title: 'High school',
          // TODO: trocar pelo nome da instituição (no Figma ainda é "Institution name").
          subtitle: 'Institution name · Graduated in 2022',
        },
        {
          period: '2023 – 2026',
          title: 'Digital Design',
          subtitle: 'ULBRA · Graduated in 2026',
        },
        {
          period: '2024 – Present',
          title: 'Systems Analysis and Development',
          subtitle: 'ULBRA · In progress',
        },
      ],
    },
    career: {
      label: ['my ', { text: 'professional', tone: 'cyan' }, ' path'],
      items: [
        {
          period: '2025 – Present',
          title: 'UX/UI Intern',
          subtitle: 'Digital products for the avionics industry',
          description: [
            'Designing and prototyping user interfaces for digital products in the avionics industry.',
            'Software front-end development',
          ],
        },
      ],
    },
    hobbies: {
      title: [
        'Beyond ',
        { text: 'design', tone: 'violet' },
        ' & ',
        { text: 'code', tone: 'cyan' },
      ],
      items: [
        {
          title: 'Gaming',
          description:
            'Always down for FPS matches and co-op campaigns. Great for sharpening quick decisions and team callouts.',
        },
        {
          title: 'Music',
          description:
            'Powered by chaotic, genre-hopping playlists, whatever sets the right mood for deep focus or winding down.',
        },
        {
          title: 'Beach & Sunsets',
          description:
            'Recharging by the ocean. Nothing beats a sunny beach day to disconnect from screens and reset creativity.',
        },
      ],
    },
  },

  whatIDo: {
    eyebrow: 'what i do',
    headline: [
      { text: 'Strategy', tone: 'violet' },
      ', ',
      { text: 'craft', tone: 'pink' },
      ', and ',
      { text: 'code', tone: 'cyan' },
      ' in every detail.',
    ],
    cards: [
      {
        title: 'Discovery & Design Thinking',
        description:
          'Translating user needs and business goals into validated product strategies through structured research',
        tags: [
          { label: 'User Research', kind: 'violet' },
          { label: 'Empathy Mapping', kind: 'violet' },
          { label: 'Critical Thinking', kind: 'violet' },
          { label: 'Ideation', kind: 'violet' },
          { label: 'FigJam', kind: 'cyan' },
          { label: 'Miro', kind: 'cyan' },
        ],
      },
      {
        title: 'UI Design & Prototyping',
        description:
          'Crafting intuitive, high-fidelity interfaces and interactive prototypes to validate usability early',
        tags: [
          { label: 'Figma', kind: 'cyan' },
          { label: 'Figma Make', kind: 'cyan' },
          // TODO: confirmar o que "IA" significa aqui (Information Architecture ou AI?).
          { label: 'IA & Design', kind: 'violet' },
          { label: 'Usability Testing', kind: 'violet' },
          { label: 'Microinteractions', kind: 'violet' },
          { label: 'Information Architecture', kind: 'violet' },
        ],
      },
      {
        title: 'Design Systems',
        description:
          'Building scalable, token-driven component libraries that ensure visual consistency and speed up delivery',
        tags: [
          { label: 'Visual Identity', kind: 'violet' },
          { label: 'Style Guides', kind: 'violet' },
          { label: 'Component Architecture', kind: 'violet' },
          { label: 'Accessibility', kind: 'violet' },
          { label: 'UI Documentation', kind: 'violet' },
          { label: 'Figma Variables', kind: 'violet' },
        ],
      },
      {
        title: 'Front-End Development',
        description:
          'Bringing interfaces to life with clean, responsive, and pixel-accurate code focused on performance and user experience',
        tags: [
          { label: 'HTML', kind: 'cyan' },
          { label: 'CSS', kind: 'cyan' },
          { label: 'React', kind: 'cyan' },
          { label: 'TypeScript', kind: 'cyan' },
          { label: 'Git', kind: 'cyan' },
          { label: 'GitHub', kind: 'cyan' },
          { label: 'Flutter', kind: 'cyan' },
          { label: 'Responsive Design', kind: 'violet' },
          { label: 'UI Implementation', kind: 'violet' },
        ],
      },
      {
        title: 'Product Communication & Alignment',
        description:
          'Connecting stakeholders, designers, and developers through clear documentation and ongoing alignment',
        tags: [
          { label: 'Presentations', kind: 'violet' },
          { label: 'Stakeholder Alignment', kind: 'violet' },
          { label: 'Documentation', kind: 'violet' },
          { label: 'Cross-functional Collaboration', kind: 'violet' },
          { label: 'Design Critique', kind: 'violet' },
        ],
      },
      {
        title: 'Visual Branding & Social Media',
        description:
          'Designing cohesive visual narratives and digital assets that strengthen brand presence and engage audiences',
        tags: [
          { label: 'Brand Consistency', kind: 'violet' },
          { label: 'Visual Storytelling', kind: 'violet' },
          { label: 'Social Media Design', kind: 'violet' },
          { label: 'Canva', kind: 'cyan' },
          { label: 'Illustrator', kind: 'cyan' },
        ],
      },
    ],
  },

  projects: {
    eyebrow: 'my projects',
    headline: ['See ', { text: 'my work', tone: 'violet' }, ' in action.'],
    viewCase: 'View case →',
    origin: { real: 'Real project', concept: 'Concept project' },
    platform: { mobile: 'Mobile app', web: 'Website' },
  },

  contact: {
    headline: [
      'Drop a Line & ',
      { text: 'Let’s Connect', tone: 'brand' },
      '!',
    ],
    intro: 'Always up for good conversations and new challenges. Send me a note.',
    whatsapp: { label: 'WhatsApp', action: 'Open ↗' },
    email: { label: 'Email', action: 'Copy' },
    linkedin: { label: 'LinkedIn', action: 'Open ↗' },
    resume: {
      label: 'Resume',
      value: 'Download my CV (PDF)',
      action: 'Download',
    },
  },

  footer: { role: 'UX/UI Designer & Front-End Developer' },

  projectPage: {
    back: 'Back to projects',
    keyInsight: 'Key insight',
    problem: { title: 'The problem' },
    process: {
      title: 'The process',
      intro:
        'A quick look at how this was planned and structured. Open only what you want to see.',
      skip: 'Skip to prototype ↓',
      ideation: 'Ideation',
      wireframes: 'Wireframes',
      planning: {
        title: 'Planning',
        summary: 'Audience, goals and constraints',
      },
      mappedFeatures: {
        title: 'Mapped features',
        summary: 'What the product needs to do',
      },
      designSystem: {
        title: 'Design system',
        summary: 'Colors and typography, and why',
      },
      informationArchitecture: {
        title: 'Information architecture',
        summary: 'How the content is organized',
      },
      userFlow: {
        title: 'User flow',
        summary: 'The main path through the product',
      },
    },
    solution: {
      title: 'The solution',
      intro:
        'The final design, screen by screen. Use the arrows or thumbnails to browse, and “Show details” to see the thinking behind each image.',
      showDetails: 'Show details',
      hideDetails: 'Hide details',
    },
    prototype: {
      title: 'Interactive prototype',
      subtitle: 'Tap through the main flow, just like a real user would.',
      open: 'Open prototype',
    },
    next: { eyebrow: 'Next project', cta: 'View case' },
  },
};

export default en;
