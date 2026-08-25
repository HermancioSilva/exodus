import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { createClient } from "@/lib/client";
import { siteConfig } from "@/config/site";
import { Ecossistema } from "@/types/interfaces";

export const metadata: Metadata = {
  title: "Ecossistema de Soluções",
  description: "Conheça as plataformas e produtos desenvolvidos no nosso ecossistema.",
};

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export default async function EcossistemaPage() {
  const supabase = createClient();

  // Procura os produtos do ecossistema filtrados pelo slug_empresa
  const { data, error } = await supabase
    .from("ecossistema")
    .select("*")
    .eq("slug_empresa", siteConfig.companySlug)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao procurar itens do ecossistema:", error);
  }

  const produtos = (data as unknown as Ecossistema[]) || [];

  return (
    <div className="container max-w-5xl py-12 px-4 space-y-8">
      <header className="border-b border-border pb-6 space-y-2">
        <div className="inline-flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-primary border-primary/30">
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            Ecossistema &amp; Produtos
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Nossas Soluções Digitais
        </h1>
        <p className="text-muted-foreground text-base max-w-2xl">
          Explore as plataformas móveis e web desenvolvidas para transformar o mercado.
        </p>
      </header>

      <main>
        {produtos.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {produtos.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between hover:border-primary/50 transition-colors">
                <CardHeader className="space-y-2">
                  <Badge variant="secondary" className="w-fit">
                    {item.slug}
                  </Badge>
                  <CardTitle className="text-2xl">{item.nome}</CardTitle>
                  {item.descricao && (
                    <CardDescription className="line-clamp-3">
                      {item.descricao}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardFooter className="pt-2">
                  <Button asChild variant="ghost" className="w-full justify-between hover:text-primary">
                    <Link href={`/ecossistema/${item.slug}`}>
                      Ver detalhes do projeto
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground border border-dashed rounded-lg">
            <p>Nenhum produto encontrado no ecossistema.</p>
          </div>
        )}
      </main>
    </div>
  );
}