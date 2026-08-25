import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContentSection } from "@/components/content/content-section";
import { ProjectNav } from "@/components/ecossistema/project-nav";
import { createClient } from "@/lib/client";

interface EcossistemaDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: EcossistemaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = createClient();

  const { data } = await supabase
    .from("ecossistema")
    .select("nome, descricao")
    .eq("slug", slug)
    .maybeSingle();

  return {
    title: data?.nome || "Projeto do Ecossistema",
    description: data?.descricao || undefined,
  };
}

export default async function EcossistemaDetailPage({ params }: EcossistemaDetailPageProps) {
  const { slug } = await params;
  const supabase = createClient();

  // Procura os blocos de conteúdo do projeto com JOIN das imagens e do ecossistema pai
  const { data: conteudo_projecto, error } = await supabase
    .from("conteudo_projecto")
    .select(`
      *,
      slug_projecto (
        id,
        nome,
        descricao,
        slug_empresa
      ),
      imagens:imagem_conteudo_projecto (
        id,
        conteudo_id,
        url
      )
    `)
    .eq("slug_projecto", slug);

  if (error || !conteudo_projecto || conteudo_projecto.length === 0) {
    console.error("Erro ao carregar o conteúdo do projeto:", error);
    notFound();
  }

  // Ordena os conteúdos por ID
  const conteudos = conteudo_projecto.sort((a, b) => a.id - b.id);
  const projectInfo = conteudos[0]?.slug_projecto as { nome?: string; descricao?: string; slug_empresa?: string } | null;

  return (
    <div className="container max-w-4xl py-12 px-4 space-y-6">
      {/* Botão de Voltar */}
      <div>
        <Button asChild variant="outline" size="sm">
          <Link href="/ecossistema">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Ecossistema
          </Link>
        </Button>
      </div>

      {/* Cabeçalho do Projeto */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-primary border-primary/30">
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            {slug}
          </Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          {projectInfo?.nome}
        </h1>

        {projectInfo?.descricao && (
          <p className="text-lg text-muted-foreground leading-relaxed pt-1">
            {projectInfo.descricao}
          </p>
        )}
      </header>

      {/* Links de Navegação (Visão Geral | Sobre | Contactos) */}
      <ProjectNav slug={slug} />

      {/* Conteúdo Principal / Visão Geral */}
      <main className="space-y-6">
        {conteudos.length > 0 ? (
          conteudos.map((bloco) => {
            const isSubtitle = Boolean(bloco.titulo_pai_id);

            // Mapeia o array de imagens
            const formattedImages = bloco.imagens?.map((img: { id: number; url: string }) => ({
              id: String(img.id),
              url: img.url,
              alt: bloco.titulo,
            }));

            return (
              <ContentSection
                key={bloco.id}
                id={`sec-${bloco.id}`}
                title={bloco.titulo}
                headingType={isSubtitle ? "subtitle" : "title"}
                publicationType="Projeto"
                content={bloco.descricao}
                images={formattedImages}
                isAccordion={isSubtitle}
                defaultOpen={!isSubtitle}
              />
            );
          })
        ) : (
          <div className="py-8 text-center text-muted-foreground border border-dashed rounded-lg">
            <p>Este projeto ainda não possui tópicos de conteúdo registados.</p>
          </div>
        )}
      </main>
    </div>
  );
}