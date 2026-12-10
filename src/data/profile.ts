// =============================================================
//  Edite este arquivo para mudar o conteúdo do portfólio.
//  É o único lugar que você precisa mexer para trocar textos,
//  skills, projetos, certificações e links de contato.
// =============================================================

export const profile = {
  name: "Jorge",
  role: "Desenvolvedor Full-Stack & entusiasta de Cibersegurança",
  location: "Vila Velha, ES — Brasil",

  // usuário do GitHub — os projetos são puxados daqui automaticamente
  githubUser: "JorgeCroscob",

  about: [
    "Estudante de Ciência da Computação na Universidade Vila Velha (UVV), com conclusão prevista para dezembro de 2028, e técnico em Informática formado pelo IFRO (Campus Cacoal).",
    "Construo interfaces em React + TypeScript integradas a back-ends em Java com Spring Boot. Também mergulho em cibersegurança ofensiva: pratico pentest no Hack The Box e curso a trilha Junior Cybersecurity Analyst.",
    "Estou em busca de um estágio ou primeira oportunidade em desenvolvimento Java ou cibersegurança.",
  ],

  skillGroups: [
    { title: "Front-end", items: ["React", "TypeScript", "HTML", "CSS"] },
    { title: "Back-end", items: ["Java", "Spring Boot", "APIs REST"] },
    { title: "Cibersegurança", items: ["Pentest", "Hack The Box", "Linux", "Burp Suite"] },
    { title: "Ferramentas", items: ["Git", "GitHub"] },
  ],

  certifications: [
    {
      name: "Junior Cybersecurity Analyst",
      issuer: "Hack The Box Academy",
      status: "Em andamento",
      year: "2026",
    },
    {
      name: "Starting Point concluído + máquinas resolvidas",
      issuer: "Hack The Box",
      status: "Em progresso",
      year: "2026",
    },
    {
      name: "Técnico em Informática",
      issuer: "IFRO — Campus Cacoal",
      status: "Concluído",
      year: "2025",
    },
  ],

  // Fallback: usado se a API do GitHub falhar ou estiver carregando.
  projects: [
    {
      name: "preServe",
      description:
        "Aplicação web de serviços residenciais: front-end em React/TypeScript integrado a um back-end em Spring Boot.",
      tags: ["React", "TypeScript", "Spring Boot"],
      link: "https://github.com/JorgeCroscob",
    },
  ],

  contact: {
    email: "seu-email@exemplo.com", // <-- TROQUE pelo seu e-mail
    github: "https://github.com/JorgeCroscob",
    linkedin: "https://www.linkedin.com/in/SEU-USUARIO", // <-- TROQUE pelo seu LinkedIn
  },
};

export type Profile = typeof profile;
