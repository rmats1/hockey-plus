import type { Metadata } from "next";
import { RoleGateway } from "@/components/layout/role-gateway";

export const metadata: Metadata = { title: "Comunidad" };

export default function CommunityGatewayPage() {
  return <RoleGateway mode="comunidad" />;
}
