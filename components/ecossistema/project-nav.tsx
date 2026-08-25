"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface ProjectNavProps {
  slug: string;
}

export function ProjectNav({ slug }: ProjectNavProps) {
  const pathname = usePathname();
  const baseUrl = `/ecossistema/${slug}`;

  const navItems = [
    { label: "Visão Geral", href: baseUrl },
    { label: "Sobre", href: `${baseUrl}/sobre` },
    { label: "Contactos", href: `${baseUrl}/contactos` },
  ];

  return (
    <div className="border-b border-border mb-8">
      <nav className="flex space-x-6">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "pb-3 text-sm font-medium transition-colors border-b-2 -mb-px",
                isActive
                  ? "border-primary text-primary font-semibold"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}