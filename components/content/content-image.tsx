"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface ContentImageProps {
  src?: string | null;
  alt: string;
  caption?: string;
  aspectRatio?: "square" | "video" | "wide" | "auto";
  objectFit?: "cover" | "contain" | "fill";
  rounded?: "none" | "sm" | "md" | "lg" | "full";
  className?: string;
  priority?: boolean;
}

export function ContentImage({
  src,
  alt,
  caption,
  aspectRatio = "video",
  objectFit = "cover",
  rounded = "lg",
  className,
  priority = false,
}: ContentImageProps) {
  const [hasError, setHasError] = useState(false);

  // Validação estrita da URL
  const isValidUrl = (url?: string | null): boolean => {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    return trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("/");
  };

  if (!isValidUrl(src) || hasError) {
    return null;
  }

  const aspectStyles = {
    square: "aspect-square",
    video: "aspect-video",
    wide: "aspect-[21/9]",
    auto: "h-auto w-full",
  };

  const objectFitStyles = {
    cover: "object-cover",
    contain: "object-contain",
    fill: "object-fill",
  };

  const roundedStyles = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    full: "rounded-full",
  };

  return (
    <figure className={cn("my-6 space-y-2 overflow-hidden", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden bg-muted/40 border border-border/40",
          aspectStyles[aspectRatio],
          roundedStyles[rounded]
        )}
      >
        <Image
          src={src!}
          alt={alt}
          fill
          priority={priority}
          onError={() => setHasError(true)}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          className={cn(
            "transition-all duration-300 hover:scale-105",
            objectFitStyles[objectFit]
          )}
        />
      </div>

      {caption && (
        <figcaption className="text-center text-xs text-muted-foreground italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}