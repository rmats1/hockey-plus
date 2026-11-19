import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  HeartPulse,
  MapPin,
  Presentation,
  Target,
  Trophy,
  UsersRound,
  Zap,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";

const playerStats = [
  { label: "Partidos jugados", value: "24", detail: "+3 este mes", icon: Trophy },
  { label: "Goles convertidos", value: "12", detail: "0.5 por partido", icon: Target },
  { label: "Mi asistencia", value: "92%", detail: "Racha actual: 8", icon: Zap },
];

export function PlayerDashboard() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader
        eyebrow="Panel de Jugador"
        title="Hola, Lucas. Listo para jugar."
        description="Tu próximo partido y tu progreso deportivo personal en un mismo lugar."
        action={
          <Link href="/perfil/jugador" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 text-xs font-semibold text-slate-200 hover:border-electric-400/30 hover:text-electric-400">
            Mi perfil deportivo <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        }
      />

      <dl className="grid gap-4 sm:grid-cols-3">
        {playerStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-panel rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <dt className="text-xs font-medium text-slate-400">{stat.label}</dt>
                <span className="flex size-8 items-center justify-center rounded-lg bg-electric-500/[0.07] text-electric-400">
                  <Icon aria-hidden="true" size={16} />
                </span>
              </div>
              <dd className="metric-number mt-3 text-3xl font-semibold text-white sm:text-4xl">{stat.value}</dd>
              <dd className="mt-2 text-[11px] text-slate-500">{stat.detail}</dd>
            </div>
          );
        })}
      </dl>

      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <section aria-labelledby="player-next-match" className="electric-grid relative overflow-hidden rounded-3xl border border-electric-400/15 bg-midnight-850/80 p-6 shadow-panel sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-electric-500/10 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/20 bg-electric-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-electric-400">
              <span className="size-1.5 rounded-full bg-electric-400" /> Mi próximo partido
            </span>
            <p className="mt-9 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Sábado 21 de noviembre</p>
            <h2 id="player-next-match" className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-3xl">
              Hockey Plus <span className="font-normal text-slate-600">vs.</span><br />Club San Fernando
            </h2>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400">
              <span className="flex items-center gap-2"><Clock3 aria-hidden="true" size={15} className="text-electric-400" />18:30 hs</span>
              <span className="flex items-center gap-2"><MapPin aria-hidden="true" size={15} className="text-electric-400" />Cancha Central</span>
              <span className="flex items-center gap-2"><CalendarDays aria-hidden="true" size={15} className="text-electric-400" />Liga Metro · Fecha 8</span>
            </div>
            <Link href="/pizarron/jugador" className="mt-9 inline-flex h-11 items-center gap-2 rounded-xl bg-electric-500 px-5 text-xs font-semibold text-white shadow-electric hover:bg-electric-400 hover:text-midnight-950">
              Ver formación del equipo <ChevronRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6" aria-labelledby="player-progress">
          <span className="flex size-10 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
            <HeartPulse aria-hidden="true" size={19} />
          </span>
          <h2 id="player-progress" className="mt-5 text-lg font-semibold text-white">Mi preparación física</h2>
          <p className="mt-2 text-[11px] leading-5 text-slate-500">Seguimiento personal de tus últimos registros biométricos.</p>
          <dl className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
            <div className="rounded-xl bg-midnight-950/50 p-3 text-center">
              <dd className="metric-number text-xl font-semibold text-white">58</dd>
              <dt className="mt-1 text-[9px] text-slate-600">FC reposo</dt>
            </div>
            <div className="rounded-xl bg-midnight-950/50 p-3 text-center">
              <dd className="metric-number text-xl font-semibold text-white">72</dd>
              <dt className="mt-1 text-[9px] text-slate-600">Peso kg</dt>
            </div>
            <div className="rounded-xl bg-midnight-950/50 p-3 text-center">
              <dd className="metric-number text-xl font-semibold text-white">1,78</dd>
              <dt className="mt-1 text-[9px] text-slate-600">Altura m</dt>
            </div>
          </dl>
          <Link href="/perfil/jugador" className="mt-6 flex items-center justify-between rounded-xl border border-white/[0.06] p-3 text-[11px] text-slate-300 hover:border-electric-400/20 hover:text-electric-400">
            Ver biometría completa <ChevronRight aria-hidden="true" size={15} />
          </Link>
        </section>
      </div>

      <section className="glass-panel grid gap-3 rounded-2xl p-4 sm:grid-cols-2" aria-label="Accesos de Jugador">
        <Link href="/comunidad/jugador" className="flex items-center gap-4 rounded-xl p-3 hover:bg-white/[0.035]">
          <UsersRound aria-hidden="true" size={20} className="text-electric-400" />
          <span className="flex-1 text-xs font-semibold text-slate-200">Buscar compañeros y clubes</span>
          <ChevronRight aria-hidden="true" size={15} className="text-slate-600" />
        </Link>
        <Link href="/pizarron/jugador" className="flex items-center gap-4 rounded-xl p-3 hover:bg-white/[0.035]">
          <Presentation aria-hidden="true" size={20} className="text-electric-400" />
          <span className="flex-1 text-xs font-semibold text-slate-200">Consultar el pizarrón del equipo</span>
          <ChevronRight aria-hidden="true" size={15} className="text-slate-600" />
        </Link>
      </section>
      <p className="text-right text-[10px] text-slate-700">Datos deportivos de demostración.</p>
    </div>
  );
}
