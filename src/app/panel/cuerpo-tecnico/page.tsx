import type { Metadata } from "next";
import { StaffDashboard } from "@/components/dashboard/staff-dashboard";

export const metadata: Metadata = { title: "Panel de Cuerpo Técnico" };

export default function StaffPanelPage() {
  return <StaffDashboard />;
}
