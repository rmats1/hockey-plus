"use client";

import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { formatMatchDate, matchScore, type Phase } from "@/lib/firebase/tournaments";

export function FixtureView({ phases }: { phases: Phase[] }) {
  const [phaseId, setPhaseId] = useState(phases[0]?.id ?? "");
  const phase = phases.find((item) => item.id === phaseId) ?? phases[0];
  const [zoneId, setZoneId] = useState<string>("all");
  const [round, setRound] = useState<string>("all");

  const zones = useMemo(
    () => (phase?.zonas ?? []).filter((zone) => zone.nombre.toLowerCase() !== "partidos extras"),
    [phase],
  );
  const visibleZones = zoneId === "all" ? zones : zones.filter((zone) => zone.id === zoneId);

  const rounds = useMemo(() => {
    const values = new Set<string>();
    for (const zone of visibleZones) {
      for (const match of zone.partidos) {
        if (match.numeroFecha) values.add(match.numeroFecha);
      }
    }
    return [...values].sort((left, right) => Number(left) - Number(right));
  }, [visibleZones]);

  if (!phase || zones.length === 0) {
    return <p className="px-1 py-8 text-center text-sm text-slate-500">No hay fixture disponible.</p>;
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {phases.length > 1 && (
          <label>
            <span className="sr-only">Fase</span>
            <select
              value={phase.id}
              onChange={(event) => {
                setPhaseId(event.target.value);
                setZoneId("all");
                setRound("all");
              }}
              className="h-10 w-full rounded-xl border border-white/[0.07] bg-midnight-950/60 px-3 text-xs text-slate-300 sm:w-48"
            >
              {phases.map((item) => (
                <option key={item.id} value={item.id}>{item.nombre}</option>
              ))}
            </select>
          </label>
        )}
        {zones.length > 1 && (
          <label>
            <span className="sr-only">Zona</span>
            <select
              value={zoneId}
              onChange={(event) => {
                setZoneId(event.target.value);
                setRound("all");
              }}
              className="h-10 w-full rounded-xl border border-white/[0.07] bg-midnight-950/60 px-3 text-xs text-slate-300 sm:w-48"
            >
              <option value="all">Todas las zonas</option>
              {zones.map((zone) => (
                <option key={zone.id} value={zone.id}>{zone.nombre}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          <span className="sr-only">Fecha</span>
          <select
            value={round}
            onChange={(event) => setRound(event.target.value)}
            className="h-10 w-full rounded-xl border border-white/[0.07] bg-midnight-950/60 px-3 text-xs text-slate-300 sm:w-48"
          >
            <option value="all">Todas las fechas</option>
            {rounds.map((value) => (
              <option key={value} value={value}>Fecha {value}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 space-y-6">
        {visibleZones.map((zone, zoneIndex) => {
          const matches = zone.partidos.filter(
            (match) => round === "all" || match.numeroFecha === round,
          );
          if (matches.length === 0) return null;

          return (
            <section key={`${zone.id}-${zone.nombre}-${zoneIndex}`}>
              {visibleZones.length > 1 && (
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-electric-400">
                  {zone.nombre}
                </h3>
              )}
              <div className="space-y-2.5">
                {matches.map((match, matchIndex) => {
                  const score = matchScore(match);
                  const { date, time } = formatMatchDate(match.horario);
                  return (
                    <article
                      key={`${match.id}-${matchIndex}`}
                      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
                    >
                      <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.12em] text-slate-500">
                        <span>
                          {match.numeroFecha ? `Fecha ${match.numeroFecha} · ` : ""}
                          {date}{time ? ` · ${time} h` : ""}
                        </span>
                        {match.playing && (
                          <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 font-semibold text-emerald-300">
                            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> En vivo
                          </span>
                        )}
                      </div>
                      <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                        <p className="text-right text-xs font-medium text-slate-200 sm:text-sm">
                          {match.nombreLocal?.trim() || (match.isGhostMatch ? "Libre" : "A definir")}
                          {match.presenteLocal === false && match.nombreLocal && (
                            <span className="ml-1 text-[10px] text-red-400">(N.P.)</span>
                          )}
                        </p>
                        <span
                          className={`rounded-lg px-3 py-1.5 text-center text-xs font-semibold tabular-nums sm:text-sm ${
                            score
                              ? "bg-electric-500/15 text-electric-300"
                              : "bg-white/[0.04] text-slate-500"
                          }`}
                        >
                          {score ?? "vs"}
                        </span>
                        <p className="text-xs font-medium text-slate-200 sm:text-sm">
                          {match.nombreVisitante?.trim() || (match.isGhostMatch ? "Libre" : "A definir")}
                          {match.presenteVisitante === false && match.nombreVisitante && (
                            <span className="ml-1 text-[10px] text-red-400">(N.P.)</span>
                          )}
                        </p>
                      </div>
                      {match.campoJuegoNombre && (
                        <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
                          <MapPin aria-hidden="true" size={11} className="shrink-0" />
                          <span className="truncate">{match.campoJuegoNombre}</span>
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
