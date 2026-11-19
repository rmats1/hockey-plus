import type { Metadata } from "next";
import { CommunityDirectory } from "@/components/community/community-directory";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Comunidad de Jugador" };

export default function PlayerCommunityPage() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader eyebrow="Comunidad de Jugador" title="Encontrá a tu próxima compañera de equipo." description="Buscá jugadores y clubes, y conectá desde tu espacio personal de Jugador." />
      <CommunityDirectory />
    </div>
  );
}
