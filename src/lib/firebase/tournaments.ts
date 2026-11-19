import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { firestore } from "./client";

export type Club = {
  clubId: string;
  club: string;
  clubEscudo?: string;
};

export type Match = {
  id: string;
  nombreLocal: string;
  nombreVisitante: string;
  golesLocal?: string;
  golesVisitante?: string;
  golesPenalLocal?: string;
  golesPenalVisitante?: string;
  horario?: string;
  campoJuegoNombre?: string;
  campoJuegoDireccion?: string;
  numeroFecha?: string;
  played: boolean;
  playing: boolean;
  isGhostMatch: boolean;
  presenteLocal?: boolean;
  presenteVisitante?: boolean;
};

export type StandingRow = {
  puesto: number;
  club: string;
  puntos: number;
  puntosBonus?: number;
  partidosJugados: number;
  partidosGanados: number;
  partidosEmpatados: number;
  partidosPerdidos: number;
  golesAFavor: number;
  golesEnContra: number;
  tieneQuitaPuntos?: boolean;
};

export type Scorer = {
  id: string;
  posicion: number;
  jug_nombre: string;
  jug_apellido: string;
  club_nombre: string;
  goles: string;
  partidos: string;
  promedio: string;
};

export type Zone = {
  id: string;
  nombre: string;
  partidos: Match[];
  tabla: StandingRow[];
};

export type Phase = {
  id: string;
  nombre: string;
  tipo: string;
  zonas: Zone[];
};

export type TournamentDetail = {
  detalle?: {
    nombreTorneo?: string;
    muestraGoleadores?: boolean;
    muestraTabla?: boolean;
  };
  fases: Phase[];
  goleadores: Scorer[];
};

export type Tournament = {
  id: string;
  name: string;
  status?: string;
  startsAt?: string;
  seasonId?: string;
  branch?: string;
  categoryId?: string;
  categoryName?: string;
  competition?: string;
  division?: { id: string; name: string };
  federation?: { id: string; name: string };
  detail?: TournamentDetail;
};

export async function getTournaments(): Promise<Tournament[]> {
  const snapshot = await getDocs(collection(firestore, "tournaments"));
  return snapshot.docs
    .map((document) => document.data() as Tournament)
    .sort((left, right) =>
      `${left.branch}:${left.categoryId}:${left.name}`.localeCompare(
        `${right.branch}:${right.categoryId}:${right.name}`,
        "es",
      ),
    );
}

export async function getTournament(id: string): Promise<Tournament | null> {
  const snapshot = await getDoc(doc(firestore, "tournaments", id));
  return snapshot.exists() ? (snapshot.data() as Tournament) : null;
}

export async function getClubs(): Promise<Club[]> {
  const snapshot = await getDocs(collection(firestore, "clubs"));
  return snapshot.docs
    .map((document) => document.data() as Club)
    .sort((left, right) => left.club.localeCompare(right.club, "es"));
}

export function branchLabel(branch?: string) {
  return branch === "M" ? "Masculino" : branch === "F" ? "Femenino" : "Sin rama";
}

export function formatMatchDate(horario?: string) {
  if (!horario) return { date: "A confirmar", time: "" };
  const [datePart, timePart] = horario.split(" ");
  const [year, month, day] = datePart.split("/");
  return {
    date: `${day}/${month}/${year}`,
    time: timePart?.slice(0, 5) ?? "",
  };
}

export function matchScore(match: Match) {
  if (match.isGhostMatch) return "Libre";
  if (!match.played && !match.playing) return null;

  const home = match.golesLocal ?? "-";
  const away = match.golesVisitante ?? "-";
  const homePenalties = Number(match.golesPenalLocal ?? 0);
  const awayPenalties = Number(match.golesPenalVisitante ?? 0);
  const penalties =
    homePenalties > 0 || awayPenalties > 0
      ? ` (${homePenalties}-${awayPenalties} pen.)`
      : "";
  return `${home} - ${away}${penalties}`;
}
