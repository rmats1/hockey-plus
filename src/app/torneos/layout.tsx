import type { ReactNode } from "react";
import { PublicDataHeader } from "@/components/tournaments/public-data-header";

export default function TournamentsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen min-h-dvh">
      <a
        href="#contenido"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-electric-500 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <PublicDataHeader section="Datos reales AAHBA" />
      <main
        id="contenido"
        className="mx-auto w-full max-w-[1440px] px-4 py-6 min-[380px]:px-5 sm:px-6 sm:py-8 lg:px-12 lg:py-10"
      >
        {children}
      </main>
      <footer className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-4 pb-8 pt-4 text-[11px] text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-12">
        <span>© 2026 Hockey Plus</span>
        <span>Datos oficiales de AAHBA TournamentTracker · Actualizados mediante importación</span>
      </footer>
    </div>
  );
}
