"use client";

import { useRouter } from "next/navigation";
import { Ban } from "lucide-react";
import Button from "@/shared/components/button";

export default function NotFound() {
  const { back } = useRouter();

  return (
    <div>
      <main className="grid h-dvh place-items-center px-4">
        <section className="bg-surface/80 text-on-surface z-10 flex w-full max-w-md flex-col items-center gap-6 rounded-2xl p-8 shadow-xl backdrop-blur-md">
          <div className="flex flex-col items-center gap-2">
            <div className="bg-primary/10 rounded-full p-4">
              <Ban className="text-primary h-10 w-10" />
            </div>
            <h2 className="text-title-large font-semibold">Página no encontrada</h2>
          </div>
          <p className="text-muted-foreground text-center text-sm leading-relaxed">
            La página que estás buscando no existe o fue movida de la ruta en la cual estás
            intentando acceder.
          </p>
          <Button type="button" onClick={back}>
            <span>Volver atrás</span>
          </Button>
        </section>
      </main>
    </div>
  );
}
