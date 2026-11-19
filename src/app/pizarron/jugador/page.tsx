import type { Metadata } from "next";
import { TacticalBoard } from "@/components/tactical/tactical-board";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Pizarrón de Jugador" };

export default function PlayerTacticalPage() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader eyebrow="Pizarrón de Jugador" title="Conocé tu posición en la cancha." description="Consultá las formaciones y los roles del equipo desde tu espacio de Jugador." action={<span className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] text-slate-400">Vista del equipo</span>} />
      <TacticalBoard readOnly />
    </div>
  );
}
