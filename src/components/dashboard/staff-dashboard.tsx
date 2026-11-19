import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  MapPin,
  Presentation,
  UserCheck,
  UsersRound,
  Activity,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";

const staffStats = [
  { label: "Jugadores en plantel", value: "24", detail: "20 disponibles actualmente", icon: UsersRound },
  { label: "Asistencia del equipo", value: "92%", detail: "Promedio mensual", icon: UserCheck },
  { label: "Sesiones planificadas", value: "5", detail: "Esta semana", icon: CalendarCheck },
];

const sessions = [
  { day: "LUN 16", title: "Velocidad y pase", time: "19:00", status: "Completada" },
  { day: "MIÉ 18", title: "Presión y recuperación", time: "19:30", status: "Programada" },
  { day: "VIE 20", title: "Estrategia de partido", time: "19:30", status: "Programada" },
];

export function StaffDashboard() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader
        eyebrow="Panel de Cuerpo Técnico"
        title="Mariana, el equipo te espera."
        description="Supervisá el plantel, organizá los entrenamientos y prepará la próxima estrategia."
        action={
          <Link href="/perfil/cuerpo-tecnico" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 text-xs font-semibold text-slate-200 hover:border-electric-400/30 hover:text-electric-400">
            Mi perfil profesional <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        }
      />

      <dl className="grid gap-4 sm:grid-cols-3">
        {staffStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-panel rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <dt className="text-xs font-medium text-slate-400">{stat.label}</dt>
                <span className="flex size-8 items-center justify-center rounded-lg bg-electric-500/[0.07] text-electric-400"><Icon aria-hidden="true" size={16} /></span>
              </div>
              <dd className="metric-number mt-3 text-3xl font-semibold text-white sm:text-4xl">{stat.value}</dd>
              <dd className="mt-2 text-[11px] text-slate-500">{stat.detail}</dd>
            </div>
          );
        })}
      </dl>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.25fr]">
        <section className="glass-panel rounded-3xl p-6" aria-labelledby="next-session-title">
          <div className="flex items-center justify-between">
            <span className="flex size-10 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400"><CalendarDays aria-hidden="true" size={19} /></span>
            <span className="rounded-full bg-emerald-400/[0.07] px-3 py-1 text-[10px] text-emerald-300">Próxima sesión</span>
          </div>
          <h2 id="next-session-title" className="mt-7 text-2xl font-semibold tracking-tight text-white">Presión y recuperación</h2>
          <p className="mt-2 text-xs text-slate-500">Primera división · Entrenamiento táctico</p>
          <div className="mt-6 space-y-3 text-xs text-slate-400">
            <p className="flex items-center gap-2"><Clock3 aria-hidden="true" size={15} className="text-electric-400" />Miércoles 18 · 19:30 hs</p>
            <p className="flex items-center gap-2"><MapPin aria-hidden="true" size={15} className="text-electric-400" />Cancha Auxiliar 2</p>
            <p className="flex items-center gap-2"><UsersRound aria-hidden="true" size={15} className="text-electric-400" />22 jugadores convocados</p>
          </div>
          <Link href="/pizarron/cuerpo-tecnico" className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-electric-500 text-xs font-semibold text-white shadow-electric hover:bg-electric-400 hover:text-midnight-950">
            Preparar la sesión <Presentation aria-hidden="true" size={16} />
          </Link>
        </section>

        <section className="glass-panel rounded-3xl p-6" aria-labelledby="week-plan-title">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">Planificación</p>
              <h2 id="week-plan-title" className="mt-2 text-lg font-semibold text-white">Semana del equipo</h2>
            </div>
            <ClipboardList aria-hidden="true" size={20} className="text-electric-400" />
          </div>
          <div className="mt-5 divide-y divide-white/[0.06]">
            {sessions.map((session) => (
              <div key={session.day} className="flex items-center gap-4 py-4 first:pt-1 last:pb-0">
                <span className="w-14 text-[10px] font-semibold text-electric-400">{session.day}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-slate-200">{session.title}</p>
                  <p className="mt-1 text-[10px] text-slate-600">{session.time} hs</p>
                </div>
                <span className={`flex items-center gap-1.5 text-[9px] ${session.status === "Completada" ? "text-emerald-300" : "text-slate-500"}`}>
                  {session.status === "Completada" && <CheckCircle2 aria-hidden="true" size={12} />}{session.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="glass-panel rounded-3xl p-6" aria-labelledby="squad-status-title">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400"><Activity aria-hidden="true" size={19} /></span>
            <div>
              <h2 id="squad-status-title" className="text-sm font-semibold text-white">Disponibilidad del plantel</h2>
              <p className="mt-1 text-[10px] text-slate-500">Estado general para el próximo compromiso.</p>
            </div>
          </div>
          <Link href="/plantel/cuerpo-tecnico" className="inline-flex items-center gap-2 text-[11px] font-semibold text-electric-400">Gestionar plantel <ChevronRight aria-hidden="true" size={14} /></Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
          <div className="rounded-xl border border-emerald-400/10 bg-emerald-400/[0.04] p-4"><p className="metric-number text-2xl font-semibold text-white">20</p><p className="mt-1 text-[10px] text-emerald-300">Disponibles</p></div>
          <div className="rounded-xl border border-amber-400/10 bg-amber-400/[0.04] p-4"><p className="metric-number text-2xl font-semibold text-white">2</p><p className="mt-1 text-[10px] text-amber-300">En duda</p></div>
          <div className="rounded-xl border border-rose-400/10 bg-rose-400/[0.04] p-4"><p className="metric-number text-2xl font-semibold text-white">2</p><p className="mt-1 text-[10px] text-rose-300">No disponibles</p></div>
        </div>
      </section>
      <p className="text-right text-[10px] text-slate-700">Datos de gestión del equipo de demostración.</p>
    </div>
  );
}
