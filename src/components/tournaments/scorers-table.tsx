"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Scorer } from "@/lib/firebase/tournaments";

export function ScorersTable({ scorers }: { scorers: Scorer[] }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return [...scorers]
      .sort((left, right) => left.posicion - right.posicion)
      .filter(
        (scorer) =>
          !term ||
          `${scorer.jug_nombre} ${scorer.jug_apellido} ${scorer.club_nombre}`
            .toLowerCase()
            .includes(term),
      );
  }, [scorers, search]);

  if (scorers.length === 0) {
    return <p className="px-1 py-8 text-center text-sm text-slate-500">Todavía no hay goleadores para este torneo.</p>;
  }

  return (
    <div>
      <label className="relative block max-w-sm">
        <span className="sr-only">Buscar goleador</span>
        <Search aria-hidden="true" size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por jugador o club…"
          className="h-10 w-full rounded-xl border border-white/[0.07] bg-midnight-950/60 pl-10 pr-3 text-xs text-white placeholder:text-slate-600 focus:border-electric-400/40"
        />
      </label>
      <p aria-live="polite" className="mt-3 text-[11px] text-slate-500">
        {filtered.length} de {scorers.length} goleadores
      </p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-white/[0.06]">
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.07] bg-white/[0.03] text-[10px] uppercase tracking-[0.1em] text-slate-500">
              <th scope="col" className="px-3 py-3 text-center font-semibold">#</th>
              <th scope="col" className="px-3 py-3 font-semibold">Jugador</th>
              <th scope="col" className="px-3 py-3 font-semibold">Club</th>
              <th scope="col" className="px-3 py-3 text-center font-semibold">Goles</th>
              <th scope="col" className="px-3 py-3 text-center font-semibold">Partidos</th>
              <th scope="col" className="px-3 py-3 text-center font-semibold">Promedio</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((scorer, index) => (
              <tr
                key={`${scorer.id}-${scorer.posicion}-${index}`}
                className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-3 py-2.5 text-center text-slate-500">{scorer.posicion}</td>
                <td className="px-3 py-2.5 font-medium text-slate-200">
                  {scorer.jug_nombre} {scorer.jug_apellido}
                </td>
                <td className="px-3 py-2.5 text-slate-400">{scorer.club_nombre.trim()}</td>
                <td className="px-3 py-2.5 text-center font-semibold text-electric-300">{scorer.goles}</td>
                <td className="px-3 py-2.5 text-center text-slate-400">{scorer.partidos}</td>
                <td className="px-3 py-2.5 text-center text-slate-400">{scorer.promedio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
