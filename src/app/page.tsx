import type { Metadata } from "next";
import { RoleGateway } from "@/components/layout/role-gateway";

export const metadata: Metadata = {
  title: "Seleccionar rol",
};

export default function Home() {
  return <RoleGateway mode="panel" />;
}
