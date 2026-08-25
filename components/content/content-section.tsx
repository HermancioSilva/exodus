"use client";

import React, { useState } from "react";
import { 
  ChevronDown, 
  Hash, 
  Building2, 
  Layers, 
  Home, 
  Briefcase, 
  Sparkles, 
  Code,
  type LucideIcon 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ContentImage } from "@/components/content/content-image";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Layers,
  Home,
  Briefcase,
  Sparkles,
  Code,
};

export interface ContentImageItem {
  id?: string;
  url: string;
  alt: string;
  caption?: string;
}

export interface ContentSectionProps {
  id?: string;
  title: string;
  content: React.ReactNode;
  headingType?: "title" | "subtitle";
  isAccordion?: boolean;
  publicationType?: string;
  defaultOpen?: boolean;
  className?: string;
  icon?: string;
  images?: ContentImageItem[];
}

export function ContentSection({
  id,
  title,
  content,
  headingType = "title",
  isAccordion = false,
  publicationType,
  defaultOpen = false,
  className,
  icon,
  images = [],
}: ContentSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const isSubtitle = headingType === "subtitle";
  const HeadingTag = isSubtitle ? "h3" : "h2";
  const IconComponent = icon ? iconMap[icon] : null;

  const headingStyles = cn(
    "font-bold text-foreground tracking-tight flex items-center gap-2",
    isSubtitle ? "text-base md:text-lg text-foreground/90 font-semibold" : "text-xl md:text-2xl"
  );

  // Bloco de miniaturas de imagens compactas
  const renderImagesBlock = () => {
    if (!images || images.length === 0) return null;

    return (
      <div className="pt-2 flex flex-wrap gap-3">
        {images.map((img, index) => (
          <div key={img.id || index} className="w-40 md:w-48 shrink-0">
            <ContentImage
              src={img.url}
              alt={img.alt}
              caption={img.caption}
              aspectRatio="video"
              objectFit="cover"
              className="my-0 text-xs"
            />
          </div>
        ))}
      </div>
    );
  };

  // Renderização em Modo Accordion
  if (isAccordion) {
    return (
      <div
        id={id}
        className={cn(
          "border border-border/60 rounded-lg bg-card/30 transition-all overflow-hidden my-2",
          isSubtitle && "ml-4 md:ml-6 border-l-2 border-l-primary/40",
          className
        )}
      >
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-3 md:p-4 flex items-center justify-between text-left hover:bg-accent/40 transition-colors"
          aria-expanded={isOpen}
        >
          <div className="flex flex-col gap-1 pr-4">
            {publicationType && (
              <Badge variant="outline" className="w-fit text-[10px] px-2 py-0 h-5">
                {publicationType}
              </Badge>
            )}

            <div className="flex items-center gap-2">
              {IconComponent && (
                <div className={cn(
                  "p-1 rounded text-primary shrink-0 bg-primary/10",
                  isSubtitle ? "p-1" : "p-1.5"
                )}>
                  <IconComponent className={isSubtitle ? "w-4 h-4" : "w-5 h-5"} />
                </div>
              )}
              <HeadingTag className={headingStyles}>{title}</HeadingTag>
            </div>
          </div>

          <ChevronDown
            className={cn(
              "w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200",
              isOpen && "rotate-180 text-primary"
            )}
          />
        </button>

        {isOpen && (
          <div className="p-3 md:p-4 pt-0 border-t border-border/40 text-muted-foreground text-sm leading-relaxed space-y-3">
            <div>{typeof content === "string" ? <p>{content}</p> : content}</div>
            {renderImagesBlock()}
          </div>
        )}
      </div>
    );
  }

  // Renderização em Modo Padrão (Estático)
  return (
    <section
      id={id}
      className={cn(
        "space-y-2.5 py-4 border-b border-border/30 last:border-0",
        isSubtitle && "ml-4 md:ml-6 pl-3 border-l-2 border-l-muted py-2.5 border-b-0",
        className
      )}
    >
      <div className="flex flex-col gap-1.5">
        {publicationType && (
          <Badge variant="outline" className="w-fit text-[10px] px-2 py-0 h-5">
            {publicationType}
          </Badge>
        )}

        <div className="group flex items-center gap-2">
          {IconComponent && (
            <div className={cn(
              "p-1 rounded text-primary shrink-0 bg-primary/10",
              isSubtitle ? "p-1" : "p-1.5"
            )}>
              <IconComponent className={isSubtitle ? "w-4 h-4" : "w-5 h-5"} />
            </div>
          )}

          <HeadingTag className={headingStyles}>
            {title}
          </HeadingTag>

          {id && (
            <a
              href={`#${id}`}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary"
              title="Link direto para esta seção"
            >
              <Hash className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <div className="text-muted-foreground text-sm leading-relaxed">
        {typeof content === "string" ? <p>{content}</p> : content}
      </div>

      {renderImagesBlock()}
    </section>
  );
}