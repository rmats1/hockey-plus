import { CalendarDays, HeartPulse, Mail, MapPin, Ruler, ShieldCheck, Weight } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, XIcon } from "@/components/icons/social-icons";
import { PageHeader } from "@/components/ui/page-header";

const playerStats = [
  { label: "Partidos", value: "24" },
  { label: "Goles", value: "12" },
  { label: "Asistencias", value: "8" },
];

const biometrics = [
  { label: "Altura", value: "1,78", unit: "m", icon: Ruler },
  { label: "Peso", value: "72", unit: "kg", icon: Weight },
  { label: "FC en reposo", value: "58", unit: "bpm", icon: HeartPulse },
];

const socialNetworks = [
  { name: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { name: "Facebook", href: "https://www.facebook.com/", Icon: FacebookIcon },
  { name: "X", href: "https://x.com/", Icon: XIcon },
  { name: "WhatsApp", href: "https://www.whatsapp.com/", Icon: WhatsAppIcon },
];

export function PlayerProfile() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader
        eyebrow="Perfil de Jugador"
        title="Tu identidad deportiva."
        description="Datos personales, estadísticas de juego y biometría. Esta información pertenece exclusivamente al perfil de Jugador."
      />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8" aria-labelledby="player-profile-name">
          <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-electric-500/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-3xl border border-electric-400/25 bg-gradient-to-br from-electric-400 to-electric-600 text-2xl font-bold text-white shadow-electric">LR</span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 id="player-profile-name" className="text-2xl font-semibold tracking-[-0.03em] text-white">Lucas Rodríguez</h2>
                <span className="rounded-full border border-electric-400/15 bg-electric-500/10 px-2.5 py-1 text-[10px] font-medium text-electric-400">Mediocampista · Dorsal 10</span>
              </div>
              <p className="mt-2 flex items-center gap-2 text-xs text-slate-400"><ShieldCheck aria-hidden="true" size={14} className="text-electric-400" />Hockey Plus Club · Primera división</p>
              <p className="mt-5 max-w-xl text-xs leading-6 text-slate-400">Jugador de mediocampo enfocado en la distribución, la presión coordinada y el trabajo en equipo.</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-[11px] text-slate-500">
                <span className="flex items-center gap-2"><MapPin aria-hidden="true" size={13} />Buenos Aires, AR</span>
                <span className="flex items-center gap-2"><CalendarDays aria-hidden="true" size={13} />Lado hábil: derecho</span>
              </div>
            </div>
          </div>
          <div className="relative mt-8 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-xs font-semibold text-slate-300">Redes sociales</p><p className="mt-1 text-[10px] text-slate-600">Perfiles y canales de contacto</p></div>
            <div className="flex items-center gap-2.5">
              {socialNetworks.map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`Abrir ${name}`} title={name} className="flex size-11 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 text-white transition-transform hover:-translate-y-0.5 hover:bg-white/[0.06] sm:size-10">
                  <Icon className="size-full" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8" aria-labelledby="player-season-stats">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">Temporada 2026</p>
          <h2 id="player-season-stats" className="mt-2 text-lg font-semibold text-white">Mis estadísticas de juego</h2>
          <dl className="mt-8 grid grid-cols-3 divide-x divide-white/[0.07]">
            {playerStats.map((stat) => (
              <div key={stat.label} className="px-3 text-center first:pl-0 last:pr-0"><dd className="metric-number text-3xl font-semibold text-white">{stat.value}</dd><dt className="mt-2 text-[10px] text-slate-500">{stat.label}</dt></div>
            ))}
          </dl>
          <div className="mt-8 rounded-2xl border border-electric-400/10 bg-electric-500/[0.05] p-4">
            <div className="flex items-center justify-between text-[11px]"><span className="text-slate-400">Mi asistencia</span><span className="metric-number font-semibold text-electric-400">92%</span></div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-midnight-950"><div className="h-full w-[92%] rounded-full bg-gradient-to-r from-electric-600 to-electric-400" /></div>
            <p className="mt-3 text-[10px] text-slate-600">22 de 24 compromisos cumplidos</p>
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass-panel rounded-2xl p-6" aria-labelledby="player-personal-info">
          <h2 id="player-personal-info" className="text-sm font-semibold text-white">Datos personales</h2>
          <dl className="mt-5 space-y-4">
            <div className="flex items-center gap-3"><Mail aria-hidden="true" size={16} className="text-electric-400" /><div><dt className="text-[10px] text-slate-600">Correo electrónico</dt><dd className="mt-1 text-xs text-slate-300">lucas.rodriguez@hockeyplus.demo</dd></div></div>
            <div className="flex items-center gap-3"><CalendarDays aria-hidden="true" size={16} className="text-electric-400" /><div><dt className="text-[10px] text-slate-600">Fecha de nacimiento</dt><dd className="mt-1 text-xs text-slate-300">14 de mayo de 1998</dd></div></div>
          </dl>
        </section>
        <section className="glass-panel rounded-2xl p-6" aria-labelledby="player-biometrics">
          <h2 id="player-biometrics" className="text-sm font-semibold text-white">Biometría de Jugador</h2>
          <dl className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
            {biometrics.map((metric) => {
              const Icon = metric.icon;
              return <div key={metric.label} className="rounded-xl border border-white/[0.055] bg-midnight-950/40 p-3"><Icon aria-hidden="true" size={15} className="text-electric-400" /><dd className="metric-number mt-3 text-xl font-semibold text-white">{metric.value} <span className="text-[10px] font-normal text-slate-500">{metric.unit}</span></dd><dt className="mt-1.5 text-[9px] text-slate-600 sm:text-[10px]">{metric.label}</dt></div>;
            })}
          </dl>
        </section>
      </div>
      <p className="text-right text-[10px] text-slate-700">Perfil deportivo de demostración.</p>
    </div>
  );
}
