import type { Locale } from '@/lib/i18n';

// Um projeto = um bloco abaixo. Textos marcados com "Placeholder" são provisórios:
// troque pelo conteúdo real quando tiver (em inglês e em português).
// Para adicionar um projeto novo, copie um bloco, mude o slug e preencha.

export type ProjectText = {
  cardDescription: string;
  heroSummary: string;
  problem: { body: string; insight: string };
  process: {
    planning: string;
    mappedFeatures: string;
    designSystem: string;
    informationArchitecture: string;
    userFlow: string;
  };
  /** Até 8 telas. A imagem fica em `screens[i].image` (caminho dentro de /public). */
  screens: { title: string; details: string }[];
};

export type Project = {
  slug: string;
  name: string;
  origin: 'real' | 'concept';
  platform: 'mobile' | 'web';
  /** Link do protótipo do Figma (modo "Embed"). Deixe vazio enquanto não tiver. */
  prototypeUrl: string;
  /** Slug do projeto que aparece em "Próximo projeto". */
  nextSlug: string;
  text: Record<Locale, ProjectText>;
};

const placeholderEn = (what: string) => `Placeholder: ${what}`;
const placeholderPt = (what: string) => `Placeholder: ${what}`;

export const projects: Project[] = [
  {
    slug: 'flow-up',
    name: 'Flow Up',
    origin: 'concept',
    platform: 'mobile',
    prototypeUrl: '',
    nextSlug: 'cafe-poetico',
    text: {
      en: {
        cardDescription: 'Task management app focused on routine and productivity.',
        heroSummary: placeholderEn('project summary — what it is, who it is for and the main goal.'),
        problem: {
          body: placeholderEn('who the users are, what problem they faced, and the main pain points in two or three sentences.'),
          insight: placeholderEn('one sentence that captures the core user problem.'),
        },
        process: {
          planning: placeholderEn('audience, goals and constraints.'),
          mappedFeatures: placeholderEn('what the product needs to do.'),
          designSystem: placeholderEn('colors and typography, and why.'),
          informationArchitecture: placeholderEn('how the content is organized.'),
          userFlow: placeholderEn('the main path through the product.'),
        },
        screens: [
          { title: 'Home screen', details: placeholderEn('the thinking behind this screen.') },
          { title: 'Task list', details: placeholderEn('the thinking behind this screen.') },
          { title: 'Task details', details: placeholderEn('the thinking behind this screen.') },
        ],
      },
      pt: {
        cardDescription: 'Aplicativo de gestão de tarefas com foco em rotina e produtividade.',
        heroSummary: placeholderPt('resumo do projeto — o que é, para quem é e o objetivo principal.'),
        problem: {
          body: placeholderPt('quem são os usuários, qual problema enfrentavam e as principais dores, em duas ou três frases.'),
          insight: placeholderPt('uma frase que resume o problema central do usuário.'),
        },
        process: {
          planning: placeholderPt('público, objetivos e restrições.'),
          mappedFeatures: placeholderPt('o que o produto precisa fazer.'),
          designSystem: placeholderPt('cores e tipografia, e por quê.'),
          informationArchitecture: placeholderPt('como o conteúdo está organizado.'),
          userFlow: placeholderPt('o caminho principal pelo produto.'),
        },
        screens: [
          { title: 'Tela inicial', details: placeholderPt('o raciocínio por trás desta tela.') },
          { title: 'Lista de tarefas', details: placeholderPt('o raciocínio por trás desta tela.') },
          { title: 'Detalhes da tarefa', details: placeholderPt('o raciocínio por trás desta tela.') },
        ],
      },
    },
  },
  {
    slug: 'cafe-poetico',
    name: 'Café Poético',
    origin: 'real',
    platform: 'web',
    prototypeUrl: '',
    nextSlug: 'barber',
    text: {
      en: {
        cardDescription: 'Website for a customized products store',
        heroSummary:
          'A website for a customized products store, specializing in mugs, tumblers, and water bottles. It aims to allow users and customers to browse available products, test custom prints, and make secure purchases.',
        problem: {
          body: placeholderEn('who the users are, what problem they faced, and the main pain points in two or three sentences.'),
          insight: placeholderEn('one sentence that captures the core user problem.'),
        },
        process: {
          planning: placeholderEn('audience, goals and constraints.'),
          mappedFeatures: placeholderEn('what the product needs to do.'),
          designSystem: placeholderEn('colors and typography, and why.'),
          informationArchitecture: placeholderEn('how the content is organized.'),
          userFlow: placeholderEn('the main path through the product.'),
        },
        screens: [
          { title: 'Home screen', details: placeholderEn('the thinking behind this screen.') },
          { title: 'Product catalog', details: placeholderEn('the thinking behind this screen.') },
          { title: 'Custom print preview', details: placeholderEn('the thinking behind this screen.') },
        ],
      },
      pt: {
        cardDescription: 'Site para uma loja de produtos personalizados',
        heroSummary:
          'Um site para uma loja de produtos personalizados, especializada em canecas, copos térmicos e garrafas. O objetivo é permitir que usuários e clientes naveguem pelos produtos disponíveis, testem estampas personalizadas e façam compras seguras.',
        problem: {
          body: placeholderPt('quem são os usuários, qual problema enfrentavam e as principais dores, em duas ou três frases.'),
          insight: placeholderPt('uma frase que resume o problema central do usuário.'),
        },
        process: {
          planning: placeholderPt('público, objetivos e restrições.'),
          mappedFeatures: placeholderPt('o que o produto precisa fazer.'),
          designSystem: placeholderPt('cores e tipografia, e por quê.'),
          informationArchitecture: placeholderPt('como o conteúdo está organizado.'),
          userFlow: placeholderPt('o caminho principal pelo produto.'),
        },
        screens: [
          { title: 'Tela inicial', details: placeholderPt('o raciocínio por trás desta tela.') },
          { title: 'Catálogo de produtos', details: placeholderPt('o raciocínio por trás desta tela.') },
          { title: 'Prévia da estampa personalizada', details: placeholderPt('o raciocínio por trás desta tela.') },
        ],
      },
    },
  },
  {
    slug: 'barber',
    name: 'Barber',
    origin: 'concept',
    platform: 'web',
    prototypeUrl: '',
    nextSlug: 'flow-up',
    text: {
      en: {
        cardDescription: 'Website for a barbershop.',
        heroSummary: placeholderEn('project summary — what it is, who it is for and the main goal.'),
        problem: {
          body: placeholderEn('who the users are, what problem they faced, and the main pain points in two or three sentences.'),
          insight: placeholderEn('one sentence that captures the core user problem.'),
        },
        process: {
          planning: placeholderEn('audience, goals and constraints.'),
          mappedFeatures: placeholderEn('what the product needs to do.'),
          designSystem: placeholderEn('colors and typography, and why.'),
          informationArchitecture: placeholderEn('how the content is organized.'),
          userFlow: placeholderEn('the main path through the product.'),
        },
        screens: [
          { title: 'Home screen', details: placeholderEn('the thinking behind this screen.') },
          { title: 'Services and prices', details: placeholderEn('the thinking behind this screen.') },
          { title: 'Booking', details: placeholderEn('the thinking behind this screen.') },
        ],
      },
      pt: {
        cardDescription: 'Site para uma barbearia.',
        heroSummary: placeholderPt('resumo do projeto — o que é, para quem é e o objetivo principal.'),
        problem: {
          body: placeholderPt('quem são os usuários, qual problema enfrentavam e as principais dores, em duas ou três frases.'),
          insight: placeholderPt('uma frase que resume o problema central do usuário.'),
        },
        process: {
          planning: placeholderPt('público, objetivos e restrições.'),
          mappedFeatures: placeholderPt('o que o produto precisa fazer.'),
          designSystem: placeholderPt('cores e tipografia, e por quê.'),
          informationArchitecture: placeholderPt('como o conteúdo está organizado.'),
          userFlow: placeholderPt('o caminho principal pelo produto.'),
        },
        screens: [
          { title: 'Tela inicial', details: placeholderPt('o raciocínio por trás desta tela.') },
          { title: 'Serviços e preços', details: placeholderPt('o raciocínio por trás desta tela.') },
          { title: 'Agendamento', details: placeholderPt('o raciocínio por trás desta tela.') },
        ],
      },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
