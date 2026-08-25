import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { Ecossistema } from "@/types/interfaces";

interface EcosystemSectionProps {
  items: Ecossistema[];
}

export function EcosystemSection({ items }: EcosystemSectionProps) {
  return (
    <section className="container max-w-4xl px-4 space-y-6">
      <div className="flex items-center gap-2 border-b border-border pb-3">
        <Layers className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-bold tracking-tight">Nosso Ecossistema</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative flex flex-col justify-between p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
                  {item.nome}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>

              {item.descricao && (
                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {item.descricao}
                </p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-border/50 flex justify-end">
              <Link
                href={`/ecossistema/${item.slug}`}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Explorar projeto →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}