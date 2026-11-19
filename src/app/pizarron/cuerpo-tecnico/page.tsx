import type { Metadata } from "next";
import { TacticalBoard } from "@/components/tactical/tactical-board";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Pizarrón de Cuerpo Técnico" };

export default function StaffTacticalPage() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader eyebrow="Pizarrón de Cuerpo Técnico" title="Diseñá la próxima estrategia." description="Planificá formaciones y roles para tu equipo desde el espacio profesional." action={<span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] text-slate-400"><span className="size-1.5 rounded-full bg-amber-400" />Borrador local</span>} />
      <TacticalBoard />
    </div>
  );
}
