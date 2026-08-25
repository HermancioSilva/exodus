import { Metadata } from "next";
import { Info, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ContentSection } from "@/components/content/content-section";
import { FadeIn } from "@/components/ui/fade-in";
import { siteConfig } from "@/config/site";
import { createClient } from "@/lib/client";

export const metadata: Metadata = {
  title: `Sobre | ${siteConfig.name}`,
  description: "Conheça a história, missão, visão, valores e diretrizes da empresa.",
};

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export default async function SobrePage() {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("sobre_empresa")
    .select(`
      id,
      slug_empresa,
      titulo,
      titulo_pai_id,
      descricao,
      tipo_conteudo:tipo_conteudo_sobre_empresa (
        id,
        tipo
      ),
      imagens:imagem_sobre_empresa (
        id,
        sobre_id,
        url
      )
    `)
    .eq("slug_empresa", siteConfig.companySlug)
    .order("id", { ascending: true });

  if (error) {
    console.error("Erro ao carregar os dados institucionais:", error);
  }

  const conteudos = data || [];

  return (
    <div className="container max-w-4xl py-12 px-4 space-y-8">
      {/* Cabeçalho */}
      <FadeIn direction="down">
        <header className="border-b border-border pb-6 space-y-2">
          <div className="inline-flex items-center gap-2">
            <Badge variant="outline" className="px-3 py-1 rounded-full text-primary border-primary/30">
              <Info className="w-3.5 h-3.5 mr-1.5" />
              Institucional
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Sobre a {siteConfig.name}
          </h1>
          <p className="text-muted-foreground text-base max-w-2xl">
            Nossa trajetória, princípios estratégicos e diretrizes de atuação.
          </p>
        </header>
      </FadeIn>

      {/* Conteúdo Institucional */}
      <main className="space-y-6">
        {conteudos.length > 0 ? (
          conteudos.map((item, index) => {
            const isSubtitle = Boolean(item.titulo_pai_id);
            const headingType = isSubtitle ? "subtitle" : "title";

            const formattedImages = item.imagens?.map((img) => ({
              id: `img-${img.id}`,
              url: img.url,
              alt: item.titulo,
            }));

            return (
              <FadeIn key={item.id} direction="up" delay={0.05 * (index % 5)}>
                <ContentSection
                  id={`sec-${item.id}`}
                  title={item.titulo}
                  headingType={headingType}
                  publicationType={item.tipo_conteudo?.[0]?.tipo || "Institucional"}
                  content={item.descricao}
                  images={formattedImages}
                  isAccordion={isSubtitle}
                  defaultOpen={!isSubtitle}
                />
              </FadeIn>
            );
          })
        ) : (
          <FadeIn direction="up">
            <div className="py-12 text-center text-muted-foreground border border-dashed rounded-lg">
              <p>Nenhuma informação institucional registada até ao momento.</p>
            </div>
          </FadeIn>
        )}
      </main>
    </div>
  );
}