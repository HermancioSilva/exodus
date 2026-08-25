import Link from "next/link";
import Image from "next/image";
import { mainNavLinks } from "@/config/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Coluna 1: Sobre a Empresa */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative w-9 h-9">
                {/* Ícone Tema Claro */}
                <Image
                  src="/img/icon2.png"
                  alt="Exodus ScyTech Logo"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain dark:hidden"
                />
                {/* Ícone Tema Escuro */}
                <Image
                  src="/img/icon.png"
                  alt="Exodus ScyTech Logo"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain hidden dark:block"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Exodus <span className="text-primary">ScyTech</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Desenvolvimento de ecossistemas de software, soluções mobile e tecnologias dinâmicas.
            </p>
          </div>

          {/* Coluna 2: Navegação Rápida */}
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase mb-4">
              Navegação
            </h3>
            <ul className="space-y-2">
              {mainNavLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Icon className="w-4 h-4 text-primary" />
                      {link.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Coluna 3: Legal & Suporte */}
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase mb-4">
              Legal & Suporte
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/sobre" className="hover:text-primary transition-colors">
                  Termos e Condições
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-primary transition-colors">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-primary transition-colors">
                  Suporte Técnico
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Direitos Autorais */}
        <div className="mt-8 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} Exodus ScyTech. Todos os direitos reservados.</p>
          <p>Construído com precisão e foco em performance.</p>
        </div>
      </div>
    </footer>
  );
}