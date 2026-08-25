"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  Building2, 
  ChevronLeft, 
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/client";

export interface HeroSlide {
  id: number;
  titulo: string;
  subtitulo: string;
  slug_empresa: string;
  imagem_url: string;
  created_at: string;
}

export function HeroSection() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  // Busca os dados da tabela hero_empresa no Supabase
  useEffect(() => {
    async function fetchSlides() {
      const supabase = createClient();

      try {
        const { data: hero_empresa, error } = await supabase
          .from("hero_empresa")
          .select("*")
          .order("id", { ascending: true });

        if (error) {
          console.error("Erro ao buscar slides do Supabase:", error);
        } else if (hero_empresa && hero_empresa.length > 0) {
          setSlides(hero_empresa);
        }
      } catch (error) {
        console.error("Erro inesperado ao buscar slides:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSlides();
  }, []);

  // Rotação automática a cada 6 segundos
  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  if (loading || slides.length === 0) {
    return (
      <section className="relative overflow-hidden py-20 md:py-28 bg-background border-b border-border/40 min-h-[500px] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </section>
    );
  }

  const slide = slides[currentSlide];

  return (
    <section className="relative overflow-hidden py-20 md:py-28 bg-background border-b border-border/40 min-h-[500px] flex items-center justify-center">
      {/* Imagem de Fundo Dinâmica com Opacidade e Gradiente */}
      {/* {slide.imagem_url && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src={slide.imagem_url}
            alt={slide.titulo}
            fill
            priority
            className="object-cover object-center opacity-15 transition-all duration-700 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
      )} */}

      {/* Efeito Glow de Fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Botões de Navegação Lateral */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Slide anterior"
            className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-border/60 bg-background/80 hover:bg-accent text-muted-foreground hover:text-foreground transition-all shadow-sm z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo slide"
            className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-border/60 bg-background/80 hover:bg-accent text-muted-foreground hover:text-foreground transition-all shadow-sm z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div className="container max-w-5xl mx-auto px-4 text-center space-y-8">
        
        {/* Badge Dinâmico com o slug da empresa */}
        <div className="inline-flex items-center gap-2">
          <Badge
            variant="outline"
            className="px-3.5 py-1 text-xs md:text-sm border-primary/30 text-primary bg-primary/5 rounded-full backdrop-blur-sm transition-all duration-300 uppercase tracking-wider"
          >
            <Building2 className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
            {slide.slug_empresa.replace("-", " ")}
          </Badge>
        </div>

        {/* Título Dinâmico */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1] transition-all duration-300 min-h-[120px] sm:min-h-[140px] flex items-center justify-center">
          <span>{slide.titulo}</span>
        </h1>

        {/* Subtítulo / Descrição Dinâmica */}
        <p className="max-w-2xl mx-auto text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed transition-all duration-300">
          {slide.subtitulo}
        </p>

        {/* Botões de Ação Dinâmicos */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Button asChild size="lg" className="w-full sm:w-auto font-semibold shadow-lg shadow-primary/20">
            <Link href={`/empresa/${slide.slug_empresa}`}>
              Conhecer a Empresa
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href="#contacto">
              Entrar em Contacto
            </Link>
          </Button>
        </div>

        {/* Indicadores de Paginação (Dots) */}
        {slides.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-6">
            {slides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Ir para o slide ${index + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  currentSlide === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                )}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}