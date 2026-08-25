import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { ContactoEmpresa } from "@/types/interfaces";

interface ContactSectionProps {
  items: ContactoEmpresa[];
}

export function ContactSection({ items }: ContactSectionProps) {
  const getIcon = (tipo?: string) => {
    const name = tipo?.toLowerCase() || "";
    if (name.includes("email") || name.includes("mail")) return <Mail className="w-4 h-4 text-primary" />;
    if (name.includes("telef") || name.includes("phone") || name.includes("whatsapp")) return <Phone className="w-4 h-4 text-primary" />;
    if (name.includes("endereço") || name.includes("local")) return <MapPin className="w-4 h-4 text-primary" />;
    return <Globe className="w-4 h-4 text-primary" />;
  };

  return (
    <section className="container max-w-4xl px-4 pt-4">
      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight">Entre em Contacto</h2>
          <p className="text-xs text-muted-foreground">
            Fale diretamente com a nossa equipa de desenvolvimento e gestão.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-border/60 bg-background"
            >
              <div className="p-2 rounded-md bg-primary/10">
                {getIcon(item.tipo_contacto?.tipo)}
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                  {item.tipo_contacto?.tipo || "Contacto"}
                </p>
                <p className="text-xs font-medium text-foreground truncate">
                  {item.valor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}