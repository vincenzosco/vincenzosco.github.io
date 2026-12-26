const I18N = {
  it: {
    nav: { home: 'Home', about: 'Chi sono', skills: 'Competenze', projects: 'Progetti', contact: 'Contatti' },
    cta: { contact: 'Contattami' },
    hero: {
      badge: 'Disponibile per nuovi progetti',
      sub: { it: 'Sviluppo app mobile e prodotti digitali. Trasformo idee in esperienze che le persone usano davvero.', en: 'I build mobile apps and digital products. I turn ideas into experiences people really use.' },
      cta1: 'Vedi i progetti', cta2: 'Scrivimi'
    },
    about: {
      label: 'Sviluppatore mobile', where: 'Italia',
      title: 'Chi sono',
      text1: { it: 'Ciao! Sono Vincenzo, sviluppatore mobile e full stack con base in Italia. La mia passione è creare app mobili che siano belle da vedere, fluide da usare e solide sotto il cofano.', en: 'Hi! I\'m Vincenzo, a mobile and full stack developer based in Italy. My passion is creating mobile apps that look great, feel smooth, and are solid under the hood.' },
      text2: { it: 'Oltre allo sviluppo mobile, lavoro su prodotti web completi: backend, API, database e interfacce moderne.', en: 'Beyond mobile, I build complete web products: backend, APIs, databases, and modern interfaces.' },
      years: '1', yearsLabel: 'anno di esperienza', yearsLabelPlural: 'anni di esperienza', apps: '2', appsLabel: 'app pubblicate'
    },
    skills: { title: 'Competenze', sub: { it: 'Gli strumenti che uso ogni giorno.', en: 'The tools I use every day.' }, mobile: 'Mobile', fullstack: 'Full Stack', tools: 'Tool' },
    skill: { flutter: 'Flutter', swift: 'Swift / SwiftUI', kotlin: 'Kotlin / Android', node: 'Node.js', react: 'React', typescript: 'TypeScript', python: 'Python', postgres: 'PostgreSQL' },
    tool: { git: 'Git', docker: 'Docker', github: 'GitHub Actions', vscode: 'VS Code', linux: 'Linux', firebase: 'Firebase' },
    projects: { title: 'Progetti', sub: { it: 'Alcune delle app mobile e dei prodotti web che ho realizzato.', en: 'Some of the mobile apps and web products I have built.' }, cta: { it: 'Vedi progetto', en: 'See project' }, empty: 'Nessun progetto in questa categoria.' },
    filter: { all: 'Tutti', mobile: 'Mobile', web: 'Web' },
    contact: { title: 'Contattami', text: { it: 'Hai un\'idea per un\'app mobile o un prodotto web? Scrivimi.', en: 'Have an idea for a mobile app or a web product? Write to me.' }, email: 'Email', emailVal: 'scopacasa.vincenzo@proton.me', github: 'GitHub', linkedin: 'LinkedIn', phone: 'Mobile', phoneVal: '+39 3XX XXX XXXX' },
    form: { name: 'Nome', email: 'Email', subject: 'Oggetto', message: 'Messaggio', send: 'Invia messaggio' },
    theme: { dark: 'Tema scuro', light: 'Tema chiaro' },
    footer: { text: 'Sviluppatore mobile e full stack. Realizzato con', lang: '' }
  },
  en: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
    cta: { contact: 'Contact me' },
    hero: {
      badge: 'Available for new projects',
      sub: { it: 'Sviluppo app mobile e prodotti digitali. Trasformo idee in esperienze che le persone usano davvero.', en: 'I build mobile apps and digital products. I turn ideas into experiences people really use.' },
      cta1: 'See projects', cta2: 'Write me'
    },
    about: {
      label: 'Mobile Developer', where: 'Italy',
      title: 'About me',
      text1: { it: 'Ciao! Sono Vincenzo, sviluppatore mobile e full stack con base in Italia. La mia passione è creare app mobili che siano belle da vedere, fluide da usare e solide sotto il cofano.', en: 'Hi! I\'m Vincenzo, a mobile and full stack developer based in Italy. My passion is creating mobile apps that look great, feel smooth, and are solid under the hood.' },
      text2: { it: 'Oltre allo sviluppo mobile, lavoro su prodotti web completi: backend, API, database e interfacce moderne.', en: 'Beyond mobile, I build complete web products: backend, APIs, databases, and modern interfaces.' },
      years: '1', yearsLabel: 'year of experience', yearsLabelPlural: 'years of experience', apps: '2', appsLabel: 'apps published'
    },
    skills: { title: 'Skills', sub: { it: 'Gli strumenti che uso ogni giorno.', en: 'The tools I use every day.' }, mobile: 'Mobile', fullstack: 'Full Stack', tools: 'Tools' },
    skill: { flutter: 'Flutter', swift: 'Swift / SwiftUI', kotlin: 'Kotlin / Android', node: 'Node.js', react: 'React', typescript: 'TypeScript', python: 'Python', postgres: 'PostgreSQL' },
    tool: { git: 'Git', docker: 'Docker', github: 'GitHub Actions', vscode: 'VS Code', linux: 'Linux', firebase: 'Firebase' },
    projects: { title: 'Projects', sub: { it: 'Alcune delle app mobile e dei prodotti web che ho realizzato.', en: 'Some of the mobile apps and web products I have built.' }, cta: { it: 'Vedi progetto', en: 'See project' }, empty: 'No projects in this category.' },
    filter: { all: 'All', mobile: 'Mobile', web: 'Web' },
    contact: { title: 'Contact me', text: { it: 'Hai un\'idea per un\'app mobile o un prodotto web? Scrivimi.', en: 'Have an idea for a mobile app or a web product? Write to me.' }, email: 'Email', emailVal: 'scopacasa.vincenzo@proton.me', github: 'GitHub', linkedin: 'LinkedIn', phone: 'Mobile', phoneVal: '+39 3XX XXX XXXX' },
    form: { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Send message' },
    theme: { dark: 'Dark theme', light: 'Light theme' },
    footer: { text: 'Mobile and full stack developer. Built with', lang: '' }
  }
};

const SKILLS = {
  mobile: [
    { name: 'Flutter', range: [88, 96] },
    { name: 'Swift / SwiftUI', range: [68, 82] },
    { name: 'Kotlin / Android', range: [64, 80] },
  ],
  fullstack: [
    { name: 'Node.js', range: [82, 94] },
    { name: 'React', range: [56, 72] },
    { name: 'TypeScript', range: [52, 68] },
    { name: 'Python', range: [46, 62] },
    { name: 'PostgreSQL', range: [42, 58] },
  ],
  tools: ['Git', 'Docker', 'GitHub Actions', 'VS Code', 'Linux', 'Firebase'],
};

const PROJECTS = [
  {
    id: 'radio-venere',
    category: 'mobile',
    title: { it: 'RadioVenere', en: 'RadioVenere' },
    desc: { it: '', en: '' },
    tech: [],
    link: '#'
  },
  {
    id: 'stadio-radio',
    category: 'mobile',
    title: { it: 'StadioRadio', en: 'StadioRadio' },
    desc: { it: '', en: '' },
    tech: [],
    link: '#'
  }
];

