import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Layers, Mail, Phone, MapPin, Globe, Contact } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectNav } from "@/components/ecossistema/project-nav";
import { createClient } from "@/lib/client";

interface ContactosProjectoPageProps {
  params: Promise<{ slug: string }>;
}

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ContactosProjectoPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Contactos | ${slug.toUpperCase()}`,
  };
}

export default async function ContactosProjectoPage({ params }: ContactosProjectoPageProps) {
  const { slug } = await params;
  const supabase = createClient();

  // 1. Busca os detalhes do projeto pai
  const { data: projecto } = await supabase
    .from("ecossistema")
    .select("nome")
    .eq("slug", slug)
    .maybeSingle();

  if (!projecto) notFound();

  // 2. Busca os contactos do projeto
  const { data: contactos } = await supabase
    .from("contactos_projecto")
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
              <Contact className="w-5 h-5 text-primary" />
              Canais de Atendimento
            </CardTitle>
          </CardHeader>
          <CardContent>
            {contactos ? (
              <div className="grid gap-4 sm:grid-cols-2 text-sm">
                {contactos.email && (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border">
                    <Mail className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">E-mail</p>
                      <a href={`mailto:${contactos.email}`} className="font-semibold hover:underline">
                        {contactos.email}
                      </a>
                    </div>
                  </div>
                )}

                {contactos.telefone && (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Telefone</p>
                      <a href={`tel:${contactos.telefone}`} className="font-semibold hover:underline">
                        {contactos.telefone}
                      </a>
                    </div>
                  </div>
                )}

                {contactos.endereco && (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Localização</p>
                      <p className="font-semibold">{contactos.endereco}</p>
                    </div>
                  </div>
                )}

                {contactos.website && (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border">
                    <Globe className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Website Oficial</p>
                      <a href={contactos.website} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
                        {contactos.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="italic text-muted-foreground">
                Nenhum contacto registado de momento para este projeto.
              </p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}