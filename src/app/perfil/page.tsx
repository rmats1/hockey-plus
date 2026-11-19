import type { Metadata } from "next";
import { RoleGateway } from "@/components/layout/role-gateway";

export const metadata: Metadata = { title: "Seleccionar perfil" };

export default function ProfileGatewayPage() {
  return <RoleGateway mode="perfil" />;
}
