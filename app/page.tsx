import { Metadata } from "next";
import { HeroSection } from "@/components/layout/HeroSection";
import { ContentSection } from "@/components/content/content-section";
import { EcosystemSection } from "@/components/home/EcosystemSection";
import { QuickAboutSection } from "@/components/home/QuickAboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FadeIn } from "@/components/ui/fade-in";

import { siteConfig } from "@/config/site";
import { createClient } from "@/lib/client";
import {
  ConteudoEmpresa,
  Ecossistema,
  SobreEmpresa,
  ContactoEmpresa,
} from "@/types/interfaces";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

export default async function Page() {
  const supabase = createClient();

  // Executa as procuras necessárias em paralelo
  const [ecossistemaRes, sobreRes, conteudosRes, contactosRes] = await Promise.all([
    supabase
      .from("ecossistema")
      .select("*")
      .limit(4),

    supabase
      .from("sobre_empresa")
      .select("*")
      .is("titulo_pai_id", null)
      .limit(3),

    supabase
      .from("conteudo_empresa")
      .select(`
        id,
        slug_empresa,
        tipo_id,
        titulo,
        titulo_pai_id,
        descricao,
        tipo_conteudo:tipo_conteudo_empresa (
          id,
          tipo
        ),
        imagens:imagem_conteudo_empresa (
          id,
          conteudo_id,
          url
        )
      `)
      .order("id", { ascending: true }),

    supabase
      .from("contacto_empresa")
      .select(`
        id,
        slug_empresa,
        tipo_id,
        valor,
        tipo_contacto:tipo_contacto_empresa (
          id,
          tipo
        )
      `)
  ]);

  const ecossistema = (ecossistemaRes.data as Ecossistema[]) || [];
  const sobreDestaques = (sobreRes.data as SobreEmpresa[]) || [];
  const conteudos = (conteudosRes.data as unknown as ConteudoEmpresa[]) || [];
  const contactos = (contactosRes.data as unknown as ContactoEmpresa[]) || [];

  return (
    <div className="flex flex-col min-h-screen space-y-12 pb-12">
      {/* 1. Hero Principal */}
      <FadeIn direction="down" delay={0.1}>
        <HeroSection />
      </FadeIn>

      {/* 2. Destaques do Ecossistema (Aparece apenas se existirem dados no Supabase) */}
      {ecossistema.length > 0 && (
        <FadeIn direction="up" delay={0.15}>
          <EcosystemSection items={ecossistema} />
        </FadeIn>
      )}

      {/* 3. Resumo Institucional */}
      {sobreDestaques.length > 0 && (
        <FadeIn direction="up" delay={0.2}>
          <QuickAboutSection items={sobreDestaques} />
        </FadeIn>
      )}

      {/* 4. Documentação & Publicações Dinâmicas */}
      <div id="publicacoes" className="container max-w-4xl px-4 space-y-6">
        <FadeIn direction="up" delay={0.25}>
          <header className="border-b border-border pb-4 space-y-1">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Documentação &amp; Publicações
            </h2>
            <p className="text-muted-foreground text-sm">
              Ecossistema de informação, produtos e arquitetura da empresa.
            </p>
          </header>
        </FadeIn>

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
                    id={`conteudo-${item.id}`}
                    title={item.titulo}
                    headingType={headingType}
                    publicationType={item.tipo_conteudo?.tipo || "Institucional"}
                    content={item.descricao}
                    images={formattedImages}
                    isAccordion={isSubtitle}
                    defaultOpen={!isSubtitle}
                  />
                </FadeIn>
              );
            })
          ) : (
            <div className="py-12 text-center text-muted-foreground border border-dashed rounded-lg">
              <p>Nenhum conteúdo encontrado para esta empresa.</p>
            </div>
          )}
        </main>
      </div>

      {/* 5. Seção de Contactos */}
      {contactos.length > 0 && (
        <FadeIn direction="up" delay={0.3}>
          <ContactSection items={contactos} />
        </FadeIn>
      )}
    </div>
  );
}