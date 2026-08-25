import { Home, Layers, Mail, FileText, Building2, LucideIcon } from 'lucide-react';

export interface NavLink {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string; // Útil para menus suspensos (dropdowns) ou footers detalhados
}

export const mainNavLinks: NavLink[] = [
  {
    title: 'Início',
    href: '/',
    icon: Home,
    description: 'Página principal da Exodus ScyTech',
  },
  {
    title: 'Ecossistema',
    href: '/ecossistema',
    icon: Layers,
    description: 'Nossas soluções, aplicações e produtos',
  },
  {
    title: 'Posts',
    href: '/posts',
    icon: FileText,
    description: 'Artigos, novidades e documentação',
  },
  {
    title: 'Sobre',
    href: '/sobre',
    icon: Building2,
    description: 'Conheça a visão e a história da empresa',
  },
  {
    title: 'Contacto',
    href: '/contacto',
    icon: Mail,
    description: 'Fale com a nossa equipa de suporte ou comercial',
  },
];