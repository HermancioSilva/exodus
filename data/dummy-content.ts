export interface SectionData {
  id: string;
  title: string;
  content: string;
  headingType?: "title" | "subtitle";
  isAccordion?: boolean;
  publicationType?: string;
  defaultOpen?: boolean;
}

export const dummyContent: SectionData[] = [
  {
    id: "introducao",
    title: "1. Sobre a Exodus ScyTech",
    headingType: "title",
    publicationType: "Institucional",
    content: "A Exodus ScyTech é uma empresa de tecnologia focada em criar ecossistemas de software robustos e escaláveis. Desenvolvemos soluções centradas no utilizador com foco em alta performance e design intuitivo.",
  },
  {
    id: "lugger-app",
    title: "Plataforma Imobiliária Lugger",
    headingType: "subtitle",
    isAccordion: true,
    defaultOpen: true,
    publicationType: "Produto",
    content: "O Lugger é a nossa solução imobiliária desenhada para simplificar o arrendamento, compra e venda de imóveis em Angola. Conta com integração de mapas interativos, filtros avançados e gestão direta de propriedades.",
  },
  {
    id: "hustle-app",
    title: "Ecossistema de Serviços Hustle",
    headingType: "subtitle",
    isAccordion: true,
    publicationType: "Produto",
    content: "O Hustle conecta utilizadores a serviços e produtos comerciais locais. Permite a localização em tempo real de estabelecimentos, facilidade na comunicação e descobertas personalizadas.",
  },
  {
    id: "termos-seguranca",
    title: "2. Privacidade e Segurança de Dados",
    headingType: "title",
    publicationType: "Segurança",
    content: "Utilizamos encriptação de ponta a ponta e práticas alinhadas aos mais altos padrões de segurança para proteger todos os dados e credenciais dos nossos utilizadores.",
  },
];