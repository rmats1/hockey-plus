import type { Metadata } from "next";
import { PlayerDashboard } from "@/components/dashboard/player-dashboard";

export const metadata: Metadata = { title: "Panel de Jugador" };

export default function PlayerPanelPage() {
  return <PlayerDashboard />;
}
