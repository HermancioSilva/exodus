export const siteConfig = {
  // Identificador único (Slug) para consultas no Supabase e rotas
  companySlug: "exodus-scytech",
  
  // Informações Institucionais
  name: "Exodus ScyTech",
  legalName: "Exodus ScyTech, Lda.",
  slogan: "Construindo a próxima geração de soluções digitais.",
  description: "Desenvolvimento de ecossistemas de software, soluções mobile e tecnologias dinâmicas em Angola.",
  url: "https://exodusscytech.com",

  // Imagens Globais (Logos)
  logo: {
    dark: "/img/icon.png",
    light: "/img/icon2.png",
  },

  // Contactos e Suporte
  contact: {
    email: "contacto@exodusscytech.com",
    supportEmail: "suporte@exodusscytech.com",
    phone: "+244 900 000 000",
  },

  // Redes Sociais
  links: {
    github: "https://github.com/exodusscytech",
    linkedin: "https://linkedin.com/company/exodusscytech",
  },
};

export type SiteConfig = typeof siteConfig;