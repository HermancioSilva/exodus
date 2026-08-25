export interface TemaImagem {
  id: string;
  tema_id: string;
  url: string;
  alt: string;
  caption?: string;
}

export interface Tema {
  id: string;
  slug: string;
  tema_pai_slug: string | null;
  titulo: string;
  descricao: string;
  icone: string; // <-- Mudou de LucideIcon para string
  imagens?: TemaImagem[];
}

export const dummyImagens: TemaImagem[] = [
  {
    id: "img-1",
    tema_id: "lugger-imobiliario",
    url: "https://cdn.dummyjson.com/products/images/furniture/Annibale%20Colombo%20Bed/1.png",
    alt: "Interface da plataforma Lugger",
    caption: "Gestão de Imóveis & Acomodações em Angola",
  },
  {
    id: "img-2",
    tema_id: "hustle-servicos",
    url: "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png",
    alt: "Interface da plataforma Hustle",
    caption: "Conectando Prestadores de Serviços e Produtos Locais",
  },
  {
    id: "img-3",
    tema_id: "arquitetura-software",
    url: "https://cdn.dummyjson.com/products/images/fragrances/Calvin%20Klein%20CK%20One/1.png",
    alt: "Arquitetura e Infraestrutura de Dados",
    caption: "Modelagem com Supabase, PostGIS e Expo",
  },
];

export const dummyTemas: Tema[] = [
  {
    id: "ecossistema-exodus",
    slug: "ecossistema-exodus",
    tema_pai_slug: null,
    titulo: "Ecossistema Exodus ScyTech",
    descricao: "Plataformas e soluções tecnológicas desenvolvidas para o mercado digital.",
    icone: "Layers",
  },
  {
    id: "engenharia-inovacao",
    slug: "engenharia-inovacao",
    tema_pai_slug: null,
    titulo: "Engenharia & Arquitetura",
    descricao: "Padrões de código, infraestrutura escalável e geolocalização.",
    icone: "Code",
  },
  {
    id: "lugger-imobiliario",
    slug: "lugger-imobiliario",
    tema_pai_slug: "ecossistema-exodus",
    titulo: "Lugger - Plataforma Imobiliária",
    descricao: "Módulo focado em compra, venda e arrendamento de curta e longa duração.",
    icone: "Home",
  },
  {
    id: "hustle-servicos",
    slug: "hustle-servicos",
    tema_pai_slug: "ecossistema-exodus",
    titulo: "Hustle - Serviços & Comércio Local",
    descricao: "Aplicação móvel para aproximar clientes de produtos e estabelecimentos locais.",
    icone: "Briefcase",
  },
  {
    id: "arquitetura-software",
    slug: "arquitetura-software",
    tema_pai_slug: "engenharia-inovacao",
    titulo: "Arquitetura & Base de Dados",
    descricao: "Estruturas em Supabase, consultas espaciais com PostGIS e APIs REST/GraphQL.",
    icone: "Sparkles",
  },
];