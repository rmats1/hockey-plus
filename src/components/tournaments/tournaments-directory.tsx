"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Search, Trophy } from "lucide-react";
import { branchLabel, getTournaments, type Tournament } from "@/lib/firebase/tournaments";
import { DataError, DataLoading } from "./data-state";

const branches = [
  { value: "all", label: "Todas las ramas" },
  { value: "F", label: "Femenino" },
  { value: "M", label: "Masculino" },
];

export function TournamentsDirectory() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("all");
  const [category, setCategory] = useState("all");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getTournaments()
      .then((data) => {
        if (!active) return;
        setTournaments(data);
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
  }, [attempt]);

  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    setAttempt((value) => value + 1);
  }, []);

  const categories = useMemo(() => {
    const names = new Map<string, string>();
    for (const tournament of tournaments) {
      if (tournament.categoryId && tournament.categoryName) {
        names.set(tournament.categoryId, tournament.categoryName);
      }
    }
    return [...names.entries()].sort((left, right) => left[1].localeCompare(right[1], "es"));
  }, [tournaments]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return tournaments.filter((tournament) => {
      if (branch !== "all" && tournament.branch !== branch) return false;
      if (category !== "all" && tournament.categoryId !== category) return false;
      if (!term) return true;
      return [tournament.name, tournament.categoryName, tournament.division?.name, tournament.competition]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(term));
    });
  }, [tournaments, search, branch, category]);

  const detailed = tournaments.filter((tournament) => tournament.detail).length;

  return (
    <>
      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="electric-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-electric-400">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Datos reales · AAHBA 2026
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              Torneos de Buenos Aires
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Competencias oficiales de la Asociación Amateur de Hockey sobre Césped de Buenos Aires.
              Seleccioná un torneo con detalle importado para ver su fixture, posiciones y goleadores.
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-3 gap-3 text-center">
            {[
              { value: tournaments.length, label: "Torneos" },
              { value: detailed, label: "Con detalle" },
              { value: "2026", label: "Temporada" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                <p className="metric-number text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6">
        {loading ? (
          <DataLoading label="Cargando torneos…" />
        ) : error ? (
          <DataError message={error} onRetry={retry} />
        ) : (
          <>
            <div className="glass-panel flex flex-col gap-3 rounded-2xl p-3 sm:p-4 lg:flex-row lg:items-center">
              <label className="relative flex-1">
                <span className="sr-only">Buscar torneo</span>
                <Search aria-hidden="true" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar por torneo, división o competencia…"
                  className="h-11 w-full rounded-xl border border-white/[0.07] bg-midnight-950/60 pl-10 pr-3 text-sm text-white placeholder:text-slate-600 focus:border-electric-400/40"
                />
              </label>
              <div className="grid grid-cols-2 gap-3 lg:w-auto">
                <label>
                  <span className="sr-only">Filtrar por rama</span>
                  <select
                    value={branch}
                    onChange={(event) => setBranch(event.target.value)}
                    className="h-11 w-full rounded-xl border border-white/[0.07] bg-midnight-950/60 px-3 text-xs text-slate-300 lg:w-40"
                  >
                    {branches.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="sr-only">Filtrar por categoría</span>
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="h-11 w-full rounded-xl border border-white/[0.07] bg-midnight-950/60 px-3 text-xs text-slate-300 lg:w-40"
                  >
                    <option value="all">Todas las categorías</option>
                    {categories.map(([id, name]) => (
                      <option key={id} value={id}>{name}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <p aria-live="polite" className="mt-4 text-xs text-slate-500">
              {filtered.length} {filtered.length === 1 ? "torneo encontrado" : "torneos encontrados"}
            </p>

            {filtered.length === 0 ? (
              <div className="glass-panel mt-4 rounded-2xl px-6 py-12 text-center">
                <Trophy aria-hidden="true" size={24} className="mx-auto text-slate-600" />
                <p className="mt-3 text-sm text-slate-400">No hay torneos que coincidan con los filtros.</p>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filtered.map((tournament) => (
                  <Link
                    key={tournament.id}
                    href={`/torneos/${tournament.id}`}
                    className="glass-panel group flex flex-col rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-400/30"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl border border-electric-400/15 bg-electric-500/10 text-electric-400">
                        <Trophy aria-hidden="true" size={18} strokeWidth={1.8} />
                      </span>
                      {tournament.detail ? (
                        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                          Detalle disponible
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                          Solo resumen
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 text-base font-semibold text-white">{tournament.name}</h2>
                    <p className="mt-1.5 text-xs leading-5 text-slate-400">
                      {branchLabel(tournament.branch)} · {tournament.categoryName}
                      {tournament.division?.name ? ` · ${tournament.division.name}` : ""}
                    </p>
                    {tournament.competition && (
                      <p className="mt-1 text-[11px] text-slate-500">{tournament.competition}</p>
                    )}
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-electric-400">
                      <CalendarDays aria-hidden="true" size={13} />
                      Ver torneo
                      <ArrowRight aria-hidden="true" size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
