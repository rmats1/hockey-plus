"use client";

import { useState } from "react";
import { MousePointer2, RotateCcw, UsersRound } from "lucide-react";

const formations = {
  "4-3-3": [
    { x: 50, y: 88, role: "Arquera" },
    { x: 20, y: 70, role: "Lateral izquierda" },
    { x: 40, y: 73, role: "Defensora central" },
    { x: 60, y: 73, role: "Defensora central" },
    { x: 80, y: 70, role: "Lateral derecha" },
    { x: 28, y: 48, role: "Volante izquierda" },
    { x: 50, y: 52, role: "Volante central" },
    { x: 72, y: 48, role: "Volante derecha" },
    { x: 22, y: 22, role: "Delantera izquierda" },
    { x: 50, y: 16, role: "Centrodelantera" },
    { x: 78, y: 22, role: "Delantera derecha" },
  ],
  "4-4-2": [
    { x: 50, y: 88, role: "Arquera" },
    { x: 20, y: 70, role: "Lateral izquierda" },
    { x: 40, y: 73, role: "Defensora central" },
    { x: 60, y: 73, role: "Defensora central" },
    { x: 80, y: 70, role: "Lateral derecha" },
    { x: 18, y: 47, role: "Volante izquierda" },
    { x: 39, y: 50, role: "Volante central" },
    { x: 61, y: 50, role: "Volante central" },
    { x: 82, y: 47, role: "Volante derecha" },
    { x: 38, y: 18, role: "Delantera" },
    { x: 62, y: 18, role: "Delantera" },
  ],
  "3-4-3": [
    { x: 50, y: 88, role: "Arquera" },
    { x: 28, y: 71, role: "Defensora" },
    { x: 50, y: 74, role: "Defensora central" },
    { x: 72, y: 71, role: "Defensora" },
    { x: 18, y: 48, role: "Carrilera izquierda" },
    { x: 39, y: 51, role: "Volante central" },
    { x: 61, y: 51, role: "Volante central" },
    { x: 82, y: 48, role: "Carrilera derecha" },
    { x: 22, y: 22, role: "Delantera izquierda" },
    { x: 50, y: 16, role: "Centrodelantera" },
    { x: 78, y: 22, role: "Delantera derecha" },
  ],
} as const;

type FormationName = keyof typeof formations;
const formationNames = Object.keys(formations) as FormationName[];

export function TacticalBoard({ readOnly = false }: { readOnly?: boolean }) {
  const [formation, setFormation] = useState<FormationName>("4-3-3");
  const [selectedPlayer, setSelectedPlayer] = useState<number | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const positions = formations[formation];

  function changeFormation(value: FormationName) {
    setFormation(value);
    setSelectedPlayer(null);
  }

  function resetBoard() {
    setFormation("4-3-3");
    setSelectedPlayer(null);
    setShowLabels(true);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
      <section className="glass-panel overflow-hidden rounded-3xl" aria-label="Cancha táctica interactiva">
        <div className="flex flex-col gap-4 border-b border-white/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">Formación base</p>
            <h2 className="mt-2 text-lg font-semibold text-white">Equipo titular</h2>
          </div>
          {readOnly ? (
            <span className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-semibold text-slate-400">
              {formation} · Solo lectura
            </span>
          ) : (
            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor="formation">
                Seleccionar formación
              </label>
              <select
                id="formation"
                value={formation}
                onChange={(event) => changeFormation(event.target.value as FormationName)}
                className="h-11 rounded-xl border border-white/[0.08] bg-midnight-950 px-3 text-xs font-semibold text-electric-400 focus:border-electric-400/50"
              >
                {formationNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={resetBoard}
                aria-label="Restablecer pizarrón"
                title="Restablecer pizarrón"
                className="flex size-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <RotateCcw aria-hidden="true" size={16} />
              </button>
            </div>
          )}
        </div>

        <div className="p-3 sm:p-6">
          <div className="relative aspect-[4/5] min-h-[320px] overflow-hidden rounded-2xl border border-teal-200/15 bg-[#071d24] shadow-inner sm:aspect-[16/10] sm:min-h-[360px] lg:min-h-0">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0%,transparent_12.4%,rgba(255,255,255,0.012)_12.5%,rgba(255,255,255,0.012)_25%)]" />
            <svg
              viewBox="0 0 100 62.5"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full text-teal-100/25"
              aria-hidden="true"
            >
              <rect x="1" y="1" width="98" height="60.5" fill="none" stroke="currentColor" strokeWidth="0.25" />
              <line x1="50" y1="1" x2="50" y2="61.5" stroke="currentColor" strokeWidth="0.25" />
              <circle cx="50" cy="31.25" r="8" fill="none" stroke="currentColor" strokeWidth="0.25" />
              <circle cx="50" cy="31.25" r="0.45" fill="currentColor" />
              <path d="M 1 17 C 18 17 18 45.5 1 45.5" fill="none" stroke="currentColor" strokeWidth="0.25" />
              <path d="M 99 17 C 82 17 82 45.5 99 45.5" fill="none" stroke="currentColor" strokeWidth="0.25" />
              <rect x="0" y="25" width="1" height="12.5" fill="none" stroke="currentColor" strokeWidth="0.35" />
              <rect x="99" y="25" width="1" height="12.5" fill="none" stroke="currentColor" strokeWidth="0.35" />
            </svg>

            {positions.map((player, index) => {
              const selected = selectedPlayer === index;
              return (
                <button
                  key={`${formation}-${index}`}
                  type="button"
                  aria-label={`Jugador ${index + 1}: ${player.role}`}
                  aria-pressed={selected}
                  onClick={() => setSelectedPlayer(selected ? null : index)}
                  className="group absolute z-10 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                  style={{ left: `${player.x}%`, top: `${player.y}%` }}
                >
                  <span
                    className={`flex size-8 items-center justify-center rounded-full border-2 text-[10px] font-bold shadow-lg transition-all duration-200 group-hover:scale-110 sm:size-9 sm:text-[11px] ${
                      selected
                        ? "scale-110 border-white bg-electric-400 text-midnight-950 shadow-[0_0_24px_rgba(56,189,248,0.5)]"
                        : index === 0
                          ? "border-emerald-200/70 bg-emerald-500 text-midnight-950"
                          : "border-electric-200/50 bg-midnight-800 text-electric-400"
                    }`}
                  >
                    {index + 1}
                  </span>
                  {showLabels && (
                    <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-midnight-950/80 px-1.5 py-1 text-[8px] text-slate-300 backdrop-blur-sm sm:block">
                      {player.role}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-3 px-1 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-2">
              <MousePointer2 aria-hidden="true" size={13} className="text-electric-400" />
              Tocá un jugador para ver su posición
            </span>
            <label className="flex w-fit items-center gap-2 rounded-lg px-1 py-1">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(event) => setShowLabels(event.target.checked)}
                className="size-3.5 accent-[#0ea5e9]"
              />
              Mostrar posiciones
            </label>
          </div>
        </div>
      </section>

      <aside className="space-y-5">
        <section className="glass-panel rounded-2xl p-5" aria-labelledby="selected-player-title">
          <span className="flex size-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
            <UsersRound aria-hidden="true" size={18} />
          </span>
          <h2 id="selected-player-title" className="mt-4 text-sm font-semibold text-white">
            {selectedPlayer === null ? "Seleccioná un jugador" : `Jugador ${selectedPlayer + 1}`}
          </h2>
          {selectedPlayer === null ? (
            <p className="mt-2 text-[11px] leading-5 text-slate-500">
              Elegí cualquier marcador de la cancha para consultar el rol asignado en esta formación.
            </p>
          ) : (
            <dl className="mt-4 space-y-3 border-t border-white/[0.06] pt-4 text-[11px]">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Posición</dt>
                <dd className="text-right font-medium text-slate-200">{positions[selectedPlayer].role}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Formación</dt>
                <dd className="font-medium text-electric-400">{formation}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Dorsal</dt>
                <dd className="metric-number font-medium text-slate-200">{selectedPlayer + 1}</dd>
              </div>
            </dl>
          )}
        </section>

        <section className="rounded-2xl border border-electric-400/10 bg-electric-500/[0.045] p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-electric-400">
            {readOnly ? "Vista de Jugador" : "Próxima etapa"}
          </p>
          <p className="mt-3 text-xs font-semibold text-slate-200">
            {readOnly ? "Formación definida por el Cuerpo Técnico" : "Estrategias colaborativas"}
          </p>
          <p className="mt-2 text-[11px] leading-5 text-slate-500">
            {readOnly
              ? "Podés consultar cada posición sin modificar la formación del equipo."
              : "El arrastre de jugadores, el dibujo libre y el guardado en Firebase se incorporarán sobre esta base."}
          </p>
        </section>
      </aside>
    </div>
  );
}
