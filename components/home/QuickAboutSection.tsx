import Link from "next/link";
import { Target, ArrowRight } from "lucide-react";
import { SobreEmpresa } from "@/types/interfaces";

interface QuickAboutSectionProps {
  items: SobreEmpresa[];
}

export function QuickAboutSection({ items }: QuickAboutSectionProps) {
  return (
    <section className="container max-w-4xl px-4 space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-bold tracking-tight">Sobre a Empresa</h2>
        </div>
        <Link
          href="/sobre"
          className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
        >
          Ver tudo <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-lg border border-border bg-muted/30 space-y-2 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="font-semibold text-base text-foreground">
                {item.titulo}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">
                {item.descricao}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}