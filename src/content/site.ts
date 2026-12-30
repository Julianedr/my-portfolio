// Dados que NÃO mudam de idioma: contatos, links e arquivos.
// Troque aqui e o site inteiro atualiza.

export const site = {
  nav: [
  { id: 'about', key: 'about' },
  { id: 'what-i-do', key: 'whatIDo' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' },
],
  name: 'Juliane Rodrigues',
  email: 'julianedr04@gmail.com',
  whatsapp: {
    display: '(51) 99684 5513',
    url: 'https://wa.me/5551996845513',
  },
  linkedin: {
    display: 'www.linkedin.com/in/juliane-dutra-rodrigues',
    url: 'https://www.linkedin.com/in/juliane-dutra-rodrigues',
  },
  // Coloque os PDFs na pasta /public com estes nomes.
  resume: { en: '/cv-en.pdf', pt: '/cv-pt.pdf' },
  location: {
    en: 'Porto Alegre, RS - Brazil',
    pt: 'Porto Alegre, RS - Brasil',
  },
} as const;
