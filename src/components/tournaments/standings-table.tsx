import type { Phase } from "@/lib/firebase/tournaments";

export function StandingsTable({ phases }: { phases: Phase[] }) {
  const zones = phases
    .flatMap((phase) => phase.zonas)
    .filter((zone) => zone.nombre.toLowerCase() !== "partidos extras" && zone.tabla.length > 0);

  if (zones.length === 0) {
    return <p className="px-1 py-8 text-center text-sm text-slate-500">No hay tabla de posiciones disponible.</p>;
  }

  return (
    <div className="space-y-6">
      {zones.map((zone, zoneIndex) => (
        <section key={`${zone.id}-${zone.nombre}-${zoneIndex}`}>
          {zones.length > 1 && (
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-electric-400">
              {zone.nombre}
            </h3>
          )}
          <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.07] bg-white/[0.03] text-[10px] uppercase tracking-[0.1em] text-slate-500">
                  <th scope="col" className="px-3 py-3 text-center font-semibold">#</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Club</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold" title="Partidos jugados">PJ</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold" title="Ganados">G</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold" title="Empatados">E</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold" title="Perdidos">P</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold" title="Goles a favor">GF</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold" title="Goles en contra">GC</th>
                  <th scope="col" className="px-2 py-3 text-center font-semibold" title="Diferencia de goles">DG</th>
                  <th scope="col" className="px-3 py-3 text-center font-semibold">Puntos</th>
                </tr>
              </thead>
              <tbody>
                {[...zone.tabla]
                  .sort((left, right) => left.puesto - right.puesto)
                  .map((row) => (
                    <tr
                      key={`${zone.id}-${row.club}`}
                      className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]"
                    >
                      <td className="px-3 py-3 text-center text-slate-500">{row.puesto}</td>
                      <td className="max-w-[220px] truncate px-3 py-3 font-medium text-slate-200">
                        {row.club.trim()}
                        {row.tieneQuitaPuntos && <span className="ml-1 text-amber-400" title="Tiene quita de puntos">*</span>}
                      </td>
                      <td className="px-2 py-3 text-center text-slate-400">{row.partidosJugados}</td>
                      <td className="px-2 py-3 text-center text-slate-400">{row.partidosGanados}</td>
                      <td className="px-2 py-3 text-center text-slate-400">{row.partidosEmpatados}</td>
                      <td className="px-2 py-3 text-center text-slate-400">{row.partidosPerdidos}</td>
                      <td className="px-2 py-3 text-center text-slate-400">{row.golesAFavor}</td>
                      <td className="px-2 py-3 text-center text-slate-400">{row.golesEnContra}</td>
                      <td className="px-2 py-3 text-center text-slate-400">{row.golesAFavor - row.golesEnContra}</td>
                      <td className="px-3 py-3 text-center font-semibold text-electric-300">{row.puntos}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
