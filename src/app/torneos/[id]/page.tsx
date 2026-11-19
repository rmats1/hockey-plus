import type { Metadata } from "next";
import { Suspense } from "react";
import { TournamentDetail } from "@/components/tournaments/tournament-detail";
import tournamentIds from "@/data/tournament-ids.json";

export const metadata: Metadata = {
  title: "Detalle del torneo",
};

// Static shells for every imported tournament; data loads in the browser.
export const dynamicParams = false;

export function generateStaticParams() {
  return tournamentIds.map((id) => ({ id }));
}

type TournamentPageProps = { params: Promise<{ id: string }> };

async function TournamentContent({ params }: TournamentPageProps) {
  const { id } = await params;
  return <TournamentDetail id={id} />;
}

export default function TournamentPage({ params }: TournamentPageProps) {
  return (
    <Suspense fallback={<p className="py-16 text-center text-sm text-slate-500">Cargando torneo…</p>}>
      <TournamentContent params={params} />
    </Suspense>
  );
}
