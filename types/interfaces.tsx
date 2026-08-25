// ==========================================
// 1. TABELAS DE DOMÍNIO / LOOKUP
// ==========================================

export interface TipoContactoEmpresa {
  id: number;
  tipo: string;
}

export interface TipoConteudoEmpresa {
  id: number;
  tipo: string;
}

export interface TipoConteudoSobreEmpresa {
  id: number;
  tipo: string;
}

export interface TipoContactoProjecto {
  id: number;
  tipo: string;
}

export interface TipoConteudoProjecto {
  id: number;
  tipo: string;
}

// ==========================================
// 2. INSTITUCIONAL: EMPRESA
// ==========================================

export interface Empresa {
  id: string; // UUID
  slug: string;
  nome: string;
  descricao?: string | null;
  created_at?: string;
}

export interface ContactoEmpresa {
  id: number;
  slug_empresa: string;
  tipo_id: number;
  valor: string;
  tipo_contacto?: TipoContactoEmpresa; // JOIN opcional
}

export interface ImagemSobreEmpresa {
  id: number;
  sobre_id: number;
  url: string;
  created_at?: string;
}

export interface SobreEmpresa {
  id: number;
  slug_empresa: string;
  tipo_id?: number | null;
  titulo: string;
  titulo_pai_id?: number | null;
  descricao: string;
  created_at?: string;
  
  // Relações / JOINs opcionais do Supabase
  tipo_conteudo?: TipoConteudoSobreEmpresa | null;
  imagens?: ImagemSobreEmpresa[];
  subconteudos?: SobreEmpresa[]; // Relação hierárquica (caso renderizes recursivamente)
}

export interface ImagemConteudoEmpresa {
  id: number;
  conteudo_id: number;
  url: string;
}

export interface ConteudoEmpresa {
  id: number;
  slug_empresa: string;
  tipo_id: number;
  titulo: string;
  titulo_pai_id?: number | null;
  descricao: string;
  tipo_conteudo?: TipoConteudoEmpresa; // JOIN opcional
  imagens?: ImagemConteudoEmpresa[]; // JOIN opcional
  subconteudos?: ConteudoEmpresa[]; // Relação hierárquica
}

// ==========================================
// 3. ECOSSISTEMA / PROJECTOS
// ==========================================

export interface Ecossistema {
  id: string; // UUID
  slug: string;
  nome: string;
  descricao?: string | null;
  icon?: string | null;
  empresa_id: string;
  created_at?: string;
  empresa?: Empresa; // JOIN opcional
}

export interface SobreProjecto {
  id: number;
  slug_projecto: string;
  sobre: string;
}

export interface ImagemConteudoProjecto {
  id: number;
  conteudo_id: number;
  url: string;
}

export interface ConteudoProjecto {
  id: number;
  slug_projecto: string;
  tipo_id: number;
  titulo: string;
  titulo_pai_id?: number | null;
  descricao: string;
  tipo_conteudo?: TipoConteudoProjecto; // JOIN opcional
  imagens?: ImagemConteudoProjecto[]; // JOIN opcional
  subconteudos?: ConteudoProjecto[]; // Relação hierárquica
}

// ==========================================
// 4. PUBLICAÇÕES / POSTS
// ==========================================

export interface Post {
  id: string; // UUID
  empresa_id: string;
  titulo: string;
  descricao?: string | null;
  created_at?: string;
  empresa?: Empresa; // JOIN opcional
  conteudos?: ConteudoPost[]; // JOIN opcional
}

export interface ImagemConteudoPost {
  id: number;
  conteudo_id: number;
  url: string;
}

export interface ConteudoPost {
  id: number;
  post_id: string;
  titulo: string;
  titulo_pai_id?: number | null;
  descricao: string;
  imagens?: ImagemConteudoPost[]; // JOIN opcional
  subconteudos?: ConteudoPost[]; // Relação hierárquica
}

// ==========================================
// 5. TIPOS DE ADAPTAÇÃO PARA COMPONENTES DE UI
// ==========================================

/**
 * Interface genérica para adaptar ConteudoEmpresa, SobreEmpresa, ConteudoProjecto 
 * ou ConteudoPost para renderizar nos componentes de UI (ex: ContentSection).
 */
export interface UIContentItem {
  id: string | number;
  slug: string;
  title: string;
  description: string;
  isSubtitle?: boolean;
  publicationType?: string;
  icon?: string;
  images?: {
    id: string | number;
    url: string;
    alt: string;
  }[];
}