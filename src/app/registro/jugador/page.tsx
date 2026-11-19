import type { Metadata } from "next";
import { PlayerRegistrationForm } from "@/components/auth/player-registration-form";

export const metadata: Metadata = { title: "Registro de Jugador" };

export default function PlayerRegistrationPage() {
  return <PlayerRegistrationForm />;
}
