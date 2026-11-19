import type { Metadata } from "next";
import { StaffRegistrationForm } from "@/components/auth/staff-registration-form";

export const metadata: Metadata = { title: "Registro de Cuerpo Técnico" };

export default function StaffRegistrationPage() {
  return <StaffRegistrationForm />;
}
