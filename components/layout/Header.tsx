"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { mainNavLinks } from "@/config/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Função para verificar se a rota atual está ativa
  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* Brand Logo Dinâmico */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <Image
              src={siteConfig.logo.light}
              alt={`${siteConfig.name} Logo`}
              width={32}
              height={32}
              className="w-8 h-8 object-contain dark:hidden"
              priority
            />
            <Image
              src={siteConfig.logo.dark}
              alt={`${siteConfig.name} Logo`}
              width={32}
              height={32}
              className="w-8 h-8 object-contain hidden dark:block"
              priority
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Exodus <span className="text-primary">ScyTech</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {mainNavLinks.map((link) => {
            const Icon = link.icon;
            const active = isActiveLink(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                  active ? "text-primary font-semibold" : "text-foreground/80"
                )}
              >
                <Icon className={cn("w-4 h-4", active ? "text-primary" : "text-primary/70")} />
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground hover:text-primary">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            
            <SheetContent side="right" className="w-[280px] bg-card border-border p-6">
              <SheetTitle className="text-left mb-6">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-lg font-bold text-foreground"
                >
                  <div className="relative w-7 h-7">
                    <Image
                      src={siteConfig.logo.light}
                      alt={`${siteConfig.name} Logo`}
                      width={28}
                      height={28}
                      className="w-7 h-7 object-contain dark:hidden"
                    />
                    <Image
                      src={siteConfig.logo.dark}
                      alt={`${siteConfig.name} Logo`}
                      width={28}
                      height={28}
                      className="w-7 h-7 object-contain hidden dark:block"
                    />
                  </div>
                  <span>
                    Exodus <span className="text-primary">ScyTech</span>
                  </span>
                </Link>
              </SheetTitle>

              <nav className="flex flex-col gap-2">
                {mainNavLinks.map((link) => {
                  const Icon = link.icon;
                  const active = isActiveLink(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 text-base font-medium p-2.5 rounded-md transition-colors",
                        active 
                          ? "bg-primary/10 text-primary font-semibold" 
                          : "text-foreground/90 hover:bg-muted hover:text-primary"
                      )}
                    >
                      <Icon className="w-5 h-5 text-primary" />
                      {link.title}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  );
}