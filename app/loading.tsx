import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <Loader2 className="absolute h-7 w-7 text-primary animate-spin" />
      </div>
      <h3 className="mt-6 text-base font-semibold text-foreground">
        A carregar conteúdos...
      </h3>
      <p className="mt-1 text-xs text-muted-foreground">
        A preparar os dados do ecossistema...
      </p>
    </div>
  );
}