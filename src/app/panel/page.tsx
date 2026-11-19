import type { Metadata } from "next";
import { RoleGateway } from "@/components/layout/role-gateway";

export const metadata: Metadata = { title: "Seleccionar panel" };

export default function PanelGatewayPage() {
  return <RoleGateway mode="panel" />;
}
