import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContentSection } from "@/components/content/content-section";
import { createClient } from "@/lib/client";

interface PostDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PostDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = createClient();

  const { data } = await supabase
    .from("posts")
    .select("titulo, descricao")
    .eq("id", id)
    .maybeSingle();

  return {
    title: data?.titulo || "Publicação",
    description: data?.descricao || undefined,
  };
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params;
  const supabase = createClient();

  // Procura o conteudo_post com JOIN em post_id E imagem_conteudo_post
  const { data: conteudo_post, error } = await supabase
    .from("conteudo_post")
    .select(`
      *,
      post_id (
        id,
        titulo,
        descricao,
        created_at
      ),
      imagens:imagem_conteudo_post (
        id,
        conteudo_id,
        url
      )
    `)
    .eq("post_id", id);

  if (error || !conteudo_post || conteudo_post.length === 0) {
    console.error("Erro ao carregar o conteúdo do post:", error);
    notFound();
  }

  // Ordena os conteúdos por ID
  const conteudos = conteudo_post.sort((a, b) => a.id - b.id);
  const postInfo = conteudos[0]?.post_id as { titulo?: string; descricao?: string; created_at?: string } | null;

  return (
    <div className="container max-w-4xl py-12 px-4 space-y-8">
      {/* Botão de Voltar */}
      <div>
        <Button asChild variant="outline" size="sm">
          <Link href="/posts">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar a todas as publicações
          </Link>
        </Button>
      </div>

      {/* Cabeçalho do Post */}
      <header className="border-b border-border pb-6 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          {postInfo?.titulo}
        </h1>

        {postInfo?.created_at && (
          <div className="flex items-center text-xs text-muted-foreground gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>
              {new Date(postInfo.created_at).toLocaleDateString("pt-AO", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        )}

        {postInfo?.descricao && (
          <p className="text-lg text-muted-foreground leading-relaxed pt-2">
            {postInfo.descricao}
          </p>
        )}
      </header>

      {/* Lista de Secções de Conteúdo (ContentSection) */}
      <main className="space-y-6 pt-4">
        {conteudos.length > 0 ? (
          conteudos.map((bloco) => {
            const isSubtitle = Boolean(bloco.titulo_pai_id);

            // Mapeia o array de imagens que veio do JOIN no Supabase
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
                publicationType="Publicação"
                content={bloco.descricao}
                images={formattedImages}
                isAccordion={isSubtitle}
                defaultOpen={!isSubtitle}
              />
            );
          })
        ) : (
          <div className="py-8 text-center text-muted-foreground border border-dashed rounded-lg">
            <p>Esta publicação ainda não possui tópicos de conteúdo.</p>
          </div>
        )}
      </main>
    </div>
  );
}