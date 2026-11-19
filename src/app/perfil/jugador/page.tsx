import type { Metadata } from "next";
import { PlayerProfile } from "@/components/profile/player-profile";

export const metadata: Metadata = { title: "Perfil de Jugador" };

export default function PlayerProfilePage() {
  return <PlayerProfile />;
}
