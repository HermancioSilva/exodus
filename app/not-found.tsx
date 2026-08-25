import Link from "next/link";
import { Home, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
      <div className="rounded-full bg-muted p-5 mb-5 border border-border">
        <FileQuestion className="h-12 w-12 text-muted-foreground" />
      </div>

      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-3">
        Erro 404 — Não Encontrado
      </span>

      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl mb-2">
        Página ou Recurso Indisponível
      </h1>

      <p className="max-w-md text-sm text-muted-foreground mb-8">
        O endereço digitado não existe ou a página foi movida no ecossistema da Exodus ScyTech.
      </p>

      <Link
        href="/"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <Home className="h-4 w-4" />
        Voltar à Página Inicial
      </Link>
    </div>
  );
}