import type { Metadata } from "next";
import { RoleGateway } from "@/components/layout/role-gateway";

export const metadata: Metadata = { title: "Pizarrón táctico" };

export default function TacticalGatewayPage() {
  return <RoleGateway mode="pizarron" />;
}
