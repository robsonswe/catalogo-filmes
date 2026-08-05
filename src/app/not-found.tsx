import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-4xl font-semibold text-primary">404</h1>
      <p className="text-muted-foreground">
        Página não encontrada.
      </p>
      <Link href="/" className={buttonVariants()}>Voltar para o catálogo</Link>
    </main>
  );
}