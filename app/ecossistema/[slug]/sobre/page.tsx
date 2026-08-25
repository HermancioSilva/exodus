import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Layers, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectNav } from "@/components/ecossistema/project-nav";
import { createClient } from "@/lib/client";

interface SobreProjectoPageProps {
  params: Promise<{ slug: string }>;
}

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: SobreProjectoPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Sobre | ${slug.toUpperCase()}`,
  };
}

export default async function SobreProjectoPage({ params }: SobreProjectoPageProps) {
  const { slug } = await params;
  const supabase = createClient();

  // 1. Busca os detalhes do projeto pai
  const { data: projecto } = await supabase
    .from("ecossistema")
    .select("nome, descricao")
    .eq("slug", slug)
    .maybeSingle();

  if (!projecto) notFound();

  // 2. Busca os dados institucionais na tabela sobre_projecto
  const { data: sobreData } = await supabase
    .from("sobre_projecto")
    .select("*")
    .eq("slug_projecto", slug)
    .maybeSingle();

  return (
    <div className="container max-w-4xl py-12 px-4 space-y-6">
      <div>
        <Button asChild variant="outline" size="sm">
          <Link href="/ecossistema">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Ecossistema
          </Link>
        </Button>
      </div>

      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-primary border-primary/30">
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            {slug}
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          {projecto.nome}
        </h1>
      </header>

      {/* Navegação entre Visão Geral, Sobre e Contactos */}
      <ProjectNav slug={slug} />

      <main>
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Info className="w-5 h-5 text-primary" />
              Sobre o Projeto
            </CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
            {sobreData?.sobre ? (
              sobreData.sobre
            ) : (
              <p className="italic text-muted-foreground">
                Informações detalhadas sobre este projeto ainda não foram registadas.
              </p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}