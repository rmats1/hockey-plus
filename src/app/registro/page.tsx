import type { Metadata } from "next";
import { RoleGateway } from "@/components/layout/role-gateway";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function RegistrationPage() {
  return <RoleGateway mode="registro" />;
}
