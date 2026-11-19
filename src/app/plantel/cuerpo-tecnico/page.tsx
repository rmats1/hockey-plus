import type { Metadata } from "next";
import { CheckCircle2, CircleAlert, CircleX, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Gestión de plantel" };

const squad = [
  { name: "Martina Rojas", position: "Delantera", category: "Primera", attendance: "96%", status: "Disponible" },
  { name: "Lucas Rodríguez", position: "Mediocampista", category: "Primera", attendance: "92%", status: "Disponible" },
  { name: "Sofía Herrera", position: "Arquera", category: "Primera", attendance: "88%", status: "En duda" },
  { name: "Valentina Paz", position: "Defensora", category: "Primera", attendance: "94%", status: "Disponible" },
  { name: "Tomás Aguirre", position: "Mediocampista", category: "Primera", attendance: "81%", status: "No disponible" },
];

function Status({ value }: { value: string }) {
  const available = value === "Disponible";
  const doubtful = value === "En duda";
  const Icon = available ? CheckCircle2 : doubtful ? CircleAlert : CircleX;
  return <span className={`inline-flex items-center gap-1.5 text-[10px] ${available ? "text-emerald-300" : doubtful ? "text-amber-300" : "text-rose-300"}`}><Icon aria-hidden="true" size={13} />{value}</span>;
}

export default function SquadPage() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader eyebrow="Cuerpo Técnico · Plantel" title="Disponibilidad y seguimiento del equipo." description="Una vista exclusiva de gestión para el Cuerpo Técnico, sin estadísticas personales ni biometría del perfil de Jugador." />
      <section className="glass-panel overflow-hidden rounded-3xl" aria-labelledby="squad-list-title">
        <div className="flex items-center gap-3 border-b border-white/[0.06] p-4 sm:p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
            <UsersRound aria-hidden="true" size={19} />
          </span>
          <div>
            <h2 id="squad-list-title" className="text-sm font-semibold text-white">Primera división</h2>
            <p className="mt-1 text-[10px] text-slate-500">24 integrantes · Datos de demostración</p>
          </div>
        </div>

        {/* Tarjetas táctiles para teléfonos y tablets verticales. */}
        <ul className="divide-y divide-white/[0.05] lg:hidden" aria-label="Listado del plantel">
          {squad.map((player) => (
            <li key={player.name} className="p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-sm font-medium text-slate-200">{player.name}</h3>
                <Status value={player.status} />
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                <div>
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-600">Posición</dt>
                  <dd className="mt-1.5 text-[11px] text-slate-300">{player.position}</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-600">Categoría</dt>
                  <dd className="mt-1.5 text-[11px] text-slate-300">{player.category}</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-600">Asistencia</dt>
                  <dd className="metric-number mt-1.5 text-[11px] font-semibold text-electric-400">{player.attendance}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        {/* Tabla completa cuando hay ancho suficiente. */}
        <div className="hidden overflow-x-auto lg:block" role="region" aria-label="Tabla desplazable del plantel" tabIndex={0}>
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-white/[0.06] text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                <th className="px-4 py-4 xl:px-6">Jugador</th>
                <th className="px-4 py-4 xl:px-6">Posición</th>
                <th className="px-4 py-4 xl:px-6">Categoría</th>
                <th className="px-4 py-4 text-right xl:px-6">Asistencia</th>
                <th className="px-4 py-4 xl:px-6">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {squad.map((player) => (
                <tr key={player.name} className="text-xs transition-colors hover:bg-white/[0.025]">
                  <td className="px-4 py-4 font-medium text-slate-200 xl:px-6">{player.name}</td>
                  <td className="px-4 py-4 text-slate-400 xl:px-6">{player.position}</td>
                  <td className="px-4 py-4 text-slate-500 xl:px-6">{player.category}</td>
                  <td className="metric-number px-4 py-4 text-right text-electric-400 xl:px-6">{player.attendance}</td>
                  <td className="px-4 py-4 xl:px-6"><Status value={player.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
