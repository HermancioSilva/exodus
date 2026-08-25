import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { createClient } from "@/lib/client";
import { siteConfig } from "@/config/site";
import { Post } from "@/types/interfaces";

export const metadata: Metadata = {
  title: "Publicações & Notícias",
  description: "Acompanhe todas as novidades e artigos da nossa empresa.",
};

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export default async function PostsPage() {
  const supabase = createClient();

  console.log(siteConfig.companySlug);
  // Procura todas as publicações ordenadas pelas mais recentes
  const { data, error } = await supabase
    .from("posts")
    .select(`
      id,
      slug_empresa,
      titulo,
      descricao,
      created_at
    `)
    .eq("slug_empresa", siteConfig.companySlug)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao carregar publicações:", error);
  }

  const posts = (data as unknown as Post[]) || [];

  return (
    <div className="container max-w-5xl py-12 px-4 space-y-8">
      <header className="border-b border-border pb-6 space-y-2">
        <div className="inline-flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-primary border-primary/30">
            <Newspaper className="w-3.5 h-3.5 mr-1.5" />
            Blog & Documentação
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Todas as Publicações
        </h1>
        <p className="text-muted-foreground text-base max-w-2xl">
          Explore os nossos artigos, lançamentos de produtos e atualizações de infraestrutura.
        </p>
      </header>

      <main>
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <Card key={post.id} className="flex flex-col justify-between hover:border-primary/50 transition-colors">
                <CardHeader className="space-y-2">
                  <span className="text-xs text-muted-foreground">
                    {post.created_at ? new Date(post.created_at).toLocaleDateString("pt-AO") : "Data N/D"}
                  </span>
                  <CardTitle className="text-xl line-clamp-2">{post.titulo}</CardTitle>
                  {post.descricao && (
                    <CardDescription className="line-clamp-3">
                      {post.descricao}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardFooter className="pt-2">
                  <Button asChild variant="ghost" className="w-full justify-between hover:text-primary">
                    <Link href={`/posts/${post.id}`}>
                      Ler publicação completa
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground border border-dashed rounded-lg">
            <p>Nenhuma publicação encontrada de momento.</p>
          </div>
        )}
      </main>
    </div>
  );
}