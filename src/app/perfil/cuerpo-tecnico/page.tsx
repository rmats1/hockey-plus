import type { Metadata } from "next";
import { StaffProfile } from "@/components/profile/staff-profile";

export const metadata: Metadata = { title: "Perfil de Cuerpo Técnico" };

export default function StaffProfilePage() {
  return <StaffProfile />;
}
