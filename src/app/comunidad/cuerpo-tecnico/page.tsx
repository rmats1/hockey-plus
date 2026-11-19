import type { Metadata } from "next";
import { CommunityDirectory } from "@/components/community/community-directory";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Comunidad de Cuerpo Técnico" };

export default function StaffCommunityPage() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader eyebrow="Comunidad de Cuerpo Técnico" title="Conectá con jugadores y clubes." description="Explorá perfiles y canales de contacto para la gestión de tu equipo." />
      <CommunityDirectory />
    </div>
  );
}
