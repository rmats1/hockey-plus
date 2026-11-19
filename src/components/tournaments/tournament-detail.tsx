"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, ListOrdered, Trophy } from "lucide-react";
import { branchLabel, getTournament, type Tournament } from "@/lib/firebase/tournaments";
import { DataError, DataLoading } from "./data-state";
import { FixtureView } from "./fixture-view";
import { ScorersTable } from "./scorers-table";
import { StandingsTable } from "./standings-table";

type Tab = "fixture" | "posiciones" | "goleadores";

export function TournamentDetail({ id }: { id: string }) {
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("fixture");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getTournament(id)
      .then((data) => {
        if (!active) return;
        setTournament(data);
        setLoading(false);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setError(cause instanceof Error ? cause.message : "Error desconocido al leer Firestore.");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, attempt]);

  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    setAttempt((value) => value + 1);
  }, []);

  const stats = useMemo(() => {
    const phases = tournament?.detail?.fases ?? [];
    const zones = phases.flatMap((phase) => phase.zonas);
    return {
      matches: zones.reduce((count, zone) => count + zone.partidos.length, 0),
      teams: zones.reduce((count, zone) => count + zone.tabla.length, 0),
      scorers: tournament?.detail?.goleadores.length ?? 0,
    };
  }, [tournament]);

  if (loading) {
    return <DataLoading label="Cargando torneo…" />;
  }
  if (error) {
    return <DataError message={error} onRetry={retry} />;
  }
  if (!tournament) {
    return (
      <div className="glass-panel rounded-3xl px-6 py-16 text-center">
        <Trophy aria-hidden="true" size={26} className="mx-auto text-slate-600" />
        <h1 className="mt-4 text-lg font-semibold text-white">Torneo no encontrado</h1>
        <p className="mt-2 text-sm text-slate-500">El torneo solicitado no existe en la base de datos.</p>
        <Link href="/torneos" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-electric-400">
          <ArrowLeft aria-hidden="true" size={14} /> Volver a torneos
        </Link>
      </div>
    );
  }

  const tabs = [
    { value: "fixture" as Tab, label: "Fixture", icon: CalendarDays, count: stats.matches },
    { value: "posiciones" as Tab, label: "Posiciones", icon: ListOrdered, count: stats.teams },
    { value: "goleadores" as Tab, label: "Goleadores", icon: Trophy, count: stats.scorers },
  ];

  return (
    <>
      <Link href="/torneos" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 hover:text-electric-400">
        <ArrowLeft aria-hidden="true" size={13} /> Todos los torneos
      </Link>

      <section className="glass-panel relative mt-4 overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="electric-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-electric-400">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            Datos reales · AAHBA 2026
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            {tournament.detail?.detalle?.nombreTorneo ?? tournament.name}
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            {branchLabel(tournament.branch)} · {tournament.categoryName}
            {tournament.division?.name ? ` · ${tournament.division.name}` : ""}
          </p>
          {tournament.competition && <p className="mt-1 text-xs text-slate-500">{tournament.competition}</p>}

          <div className="mt-6 grid max-w-lg grid-cols-3 gap-3 text-center">
            {[
              { value: stats.matches, label: "Partidos" },
              { value: stats.teams, label: "Equipos" },
              { value: stats.scorers, label: "Goleadores" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                <p className="metric-number text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {tournament.detail ? (
        <section className="glass-panel mt-6 rounded-3xl p-4 sm:p-6">
          <div role="tablist" aria-label="Secciones del torneo" className="grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.06] bg-midnight-950/50 p-1.5">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.value)}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 text-[11px] font-semibold transition-colors sm:text-xs ${
                    active ? "bg-electric-500/15 text-electric-300" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <Icon aria-hidden="true" size={15} className="shrink-0" />
                  {item.label}
                  <span className="hidden rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] tabular-nums sm:inline">
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="mt-6">
            {tab === "fixture" && <FixtureView phases={tournament.detail.fases} />}
            {tab === "posiciones" && <StandingsTable phases={tournament.detail.fases} />}
            {tab === "goleadores" && <ScorersTable scorers={tournament.detail.goleadores} />}
          </div>
        </section>
      ) : (
        <section className="glass-panel mt-6 rounded-3xl px-6 py-12 text-center">
          <Trophy aria-hidden="true" size={24} className="mx-auto text-slate-600" />
          <h2 className="mt-4 text-base font-semibold text-white">Detalle todavía no importado</h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-slate-500">
            Este torneo tiene su resumen cargado. El fixture, las posiciones y los goleadores se
            incorporan al ejecutar el importador con la opción <code>--details</code> para su categoría.
          </p>
        </section>
      )}
    </>
  );
}
