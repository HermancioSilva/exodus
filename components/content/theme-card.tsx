"use client";

import { Building2, Layers, Home, Briefcase, Sparkles, Code, type LucideIcon } from "lucide-react";
import { Tema, TemaImagem } from "@/data/dummy-themes";
import { ContentImage } from "@/components/content/content-image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Layers,
  Home,
  Briefcase,
  Sparkles,
  Code,
};

interface ThemeCardProps {
  tema: Tema;
  imagens?: TemaImagem[];
  className?: string;
}

export function ThemeCard({ tema, imagens = [], className }: ThemeCardProps) {
  const IconeTema = iconMap[tema.icone] ?? Layers;

  // Filtrar apenas as imagens pertencentes a este ID de tema
  const imagensDoTema = imagens.filter((img) => img.tema_id === tema.id);
  const isSubtema = tema.tema_pai_slug !== null;

  return (
    <div
      className={cn(
        "p-6 rounded-xl border border-border bg-card transition-all space-y-4",
        isSubtema ? "ml-4 md:ml-8 border-l-4 border-l-primary/60 bg-muted/20" : "shadow-sm",
        className
      )}
    >
      {/* Cabeçalho do Tema com Ícone e Badge */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
            <IconeTema className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              {tema.titulo}
            </h3>
            <p className="text-xs text-muted-foreground font-mono">
              Slug: {tema.slug}
            </p>
          </div>
        </div>

        <Badge variant={isSubtema ? "outline" : "default"} className="text-xs">
          {isSubtema ? `Subtema de: ${tema.tema_pai_slug}` : "Tema Principal"}
        </Badge>
      </div>

      {/* Descrição */}
      <p className="text-sm text-muted-foreground leading-relaxed">
        {tema.descricao}
      </p>

      {/* Imagens Relacionadas ao ID do Tema */}
      {imagensDoTema.length > 0 && (
        <div className="pt-2 space-y-4 border-t border-border/40">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Imagens Anexadas ({imagensDoTema.length})
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {imagensDoTema.map((img) => (
              <ContentImage
                key={img.id}
                src={img.url}
                alt={img.alt}
                caption={img.caption}
                aspectRatio="video"
                objectFit="contain"
                className="my-0"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}