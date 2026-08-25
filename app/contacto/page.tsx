import { Metadata } from "next";
import { Mail, Phone, MapPin, Globe, Headset, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { createClient } from "@/lib/client";
import { ContactoEmpresa } from "@/types/interfaces";

export const metadata: Metadata = {
  title: `Contactos | ${siteConfig.name}`,
  description: "Entre em contacto connosco através dos nossos canais oficiais.",
};

// Depende de dados do Supabase obtidos em tempo de execução, por isso não pode ser pré-renderizada estaticamente
export const dynamic = "force-dynamic";

// Mapeamento auxiliar de ícones de acordo com o tipo de contacto
function getContactIcon(tipo: string) {
  const tipoLower = tipo.toLowerCase();
  if (tipoLower.includes("email") || tipoLower.includes("e-mail")) return <Mail className="w-5 h-5 text-primary shrink-0" />;
  if (tipoLower.includes("tel") || tipoLower.includes("telemovel") || tipoLower.includes("phone")) return <Phone className="w-5 h-5 text-primary shrink-0" />;
  if (tipoLower.includes("end") || tipoLower.includes("local") || tipoLower.includes("morada")) return <MapPin className="w-5 h-5 text-primary shrink-0" />;
  if (tipoLower.includes("web") || tipoLower.includes("site")) return <Globe className="w-5 h-5 text-primary shrink-0" />;
  if (tipoLower.includes("whats") || tipoLower.includes("chat")) return <MessageSquare className="w-5 h-5 text-primary shrink-0" />;
  
  return <Headset className="w-5 h-5 text-primary shrink-0" />;
}

export default async function ContactosPage() {
  const supabase = createClient();

  // Procura os contactos da empresa fazendo o JOIN com o tipo de contacto
  const { data, error } = await supabase
    .from("contactos_empresa")
    .select(`
      id,
      slug_empresa,
      valor,
      tipo_contacto_empresa (
        id,
        tipo
      )
    `)
    .eq("slug_empresa", siteConfig.companySlug)
    .order("id", { ascending: true });

  if (error) {
    console.error("Erro ao carregar os contactos da empresa:", error);
  }

  const contactos = (data as unknown as ContactoEmpresa[]) || [];

  return (
    <div className="container max-w-4xl py-12 px-4 space-y-8">
      {/* Cabeçalho */}
      <header className="border-b border-border pb-6 space-y-2">
        <div className="inline-flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 rounded-full text-primary border-primary/30">
            <Headset className="w-3.5 h-3.5 mr-1.5" />
            Atendimento &amp; Suporte
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Canais de Contacto
        </h1>
        <p className="text-muted-foreground text-base max-w-2xl">
          Fale diretamente com a nossa equipa institucional ou suporte técnico.
        </p>
      </header>

      {/* Grelha de Contactos */}
      <main>
        {contactos.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {contactos.map((item) => {
              const tipoNome = item.tipo_contacto?.tipo || "Contacto";
              const isEmail = item.valor.includes("@");
              const isLink = item.valor.startsWith("http");
              const isPhone = /^[+\d\s()-]+$/.test(item.valor) && item.valor.length >= 7;

              return (
                <Card key={item.id} className="hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {tipoNome}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center gap-3">
                    {getContactIcon(tipoNome)}
                    <div className="truncate">
                      {isEmail ? (
                        <a href={`mailto:${item.valor}`} className="font-semibold text-base hover:underline truncate block">
                          {item.valor}
                        </a>
                      ) : isPhone ? (
                        <a href={`tel:${item.valor.replace(/\s+/g, "")}`} className="font-semibold text-base hover:underline block">
                          {item.valor}
                        </a>
                      ) : isLink ? (
                        <a href={item.valor} target="_blank" rel="noopener noreferrer" className="font-semibold text-base hover:underline truncate block">
                          {item.valor}
                        </a>
                      ) : (
                        <span className="font-semibold text-base block">{item.valor}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground border border-dashed rounded-lg">
            <p>Nenhum contacto institucional encontrado de momento.</p>
          </div>
        )}
      </main>
    </div>
  );
}