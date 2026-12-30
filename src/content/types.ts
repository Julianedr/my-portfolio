// Tipos do conteúdo. Se faltar um texto em português ou em inglês,
// o VS Code mostra um erro vermelho aqui — assim nada fica sem tradução.

export type Tone = 'pink' | 'violet' | 'cyan' | 'brand' | 'strong';
export type Segment = string | { text: string; tone: Tone };
/** Texto "rico": pedaços de texto, alguns com cor (tone) ou destaque. */
export type Rich = Segment[];

export type TagKind = 'violet' | 'cyan'; // violet = hard skill, cyan = tech skill
export type SkillTag = { label: string; kind: TagKind };

export type TimelineItem = {
  period: string;
  title: string;
  subtitle: string;
  description?: string[];
};

export type AccordionText = { title: string; summary: string };

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    whatIDo: string;
    projects: string;
    contact: string;
    cta: string;
    language: string;
    skipLink: string;
    menu: string;
    close: string;
    backToTop: string;
  };
  hero: {
    greeting: Rich;
    role: string;
    title: Rich;
    moreAboutMe: string;
    photoAlt: string;
  };
  marquee: { topics: string[]; tools: string[] };
  about: {
    eyebrow: string;
    headline: Rich;
    summary: Rich[]; // um item por parágrafo
    education: { label: Rich; items: TimelineItem[] };
    career: { label: Rich; items: TimelineItem[] };
    hobbies: { title: Rich; items: { title: string; description: string }[] };
  };
  whatIDo: {
    eyebrow: string;
    headline: Rich;
    cards: { title: string; description: string; tags: SkillTag[] }[];
  };
  projects: {
    eyebrow: string;
    headline: Rich;
    viewCase: string;
    origin: { real: string; concept: string };
    platform: { mobile: string; web: string };
  };
  contact: {
    headline: Rich;
    intro: string;
    whatsapp: { label: string; action: string };
    email: { label: string; action: string };
    linkedin: { label: string; action: string };
    resume: { label: string; value: string; action: string };
  };
  footer: { role: string };
  projectPage: {
    back: string;
    keyInsight: string;
    problem: { title: string };
    process: {
      title: string;
      intro: string;
      skip: string;
      ideation: string;
      wireframes: string;
      planning: AccordionText;
      mappedFeatures: AccordionText;
      designSystem: AccordionText;
      informationArchitecture: AccordionText;
      userFlow: AccordionText;
    };
    solution: {
      title: string;
      intro: string;
      showDetails: string;
      hideDetails: string;
    };
    prototype: { title: string; subtitle: string; open: string };
    next: { eyebrow: string; cta: string };
  };
};
