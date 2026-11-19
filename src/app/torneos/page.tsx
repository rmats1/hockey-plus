import type { Metadata } from "next";
import { TournamentsDirectory } from "@/components/tournaments/tournaments-directory";

export const metadata: Metadata = {
  title: "Torneos AAHBA",
  description: "Torneos reales de AAHBA: fixture, posiciones y goleadores de la temporada 2026.",
};

export default function TournamentsPage() {
  return <TournamentsDirectory />;
}
