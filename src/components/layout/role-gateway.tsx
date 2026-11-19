import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, UserRound } from "lucide-react";

type GatewayMode = "panel" | "perfil" | "comunidad" | "pizarron" | "registro";

const content: Record<GatewayMode, { eyebrow: string; title: string; description: string }> = {
  panel: {
    eyebrow: "Bienvenido a Hockey Plus",
    title: "Tu cancha. Tu rol. Tu espacio.",
    description: "Seleccioná tu rol para acceder a un panel diseñado específicamente para vos.",
  },
  perfil: {
    eyebrow: "Perfiles independientes",
    title: "¿Qué perfil querés consultar?",
    description: "Cada rol tiene su propia información, sin compartir campos deportivos ni profesionales.",
  },
  comunidad: {
    eyebrow: "Comunidad Hockey Plus",
    title: "Entrá desde tu rol.",
    description: "Seleccioná el espacio desde el que querés conectar con jugadores y clubes.",
  },
  pizarron: {
    eyebrow: "Pizarrón táctico",
    title: "Elegí tu espacio de trabajo.",
    description: "Accedé al pizarrón desde el panel correspondiente a tu rol.",
  },
  registro: {
    eyebrow: "Creación de cuenta",
    title: "Creá un perfil a tu medida.",
    description: "El registro de Jugador y el de Cuerpo Técnico son formularios completamente independientes.",
  },
};

export function RoleGateway({ mode }: { mode: GatewayMode }) {
  const copy = content[mode];
  const hrefFor = (role: "jugador" | "cuerpo-tecnico") =>
    mode === "panel" ? `/panel/${role}` : mode === "registro" ? `/registro/${role}` : `/${mode}/${role}`;

  return (
    <main className="relative flex min-h-screen min-h-dvh items-center justify-center overflow-hidden px-4 py-8 min-[380px]:px-5 sm:px-8 sm:py-12">
      <div className="electric-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-0 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-500/10 blur-3xl" />

      <div className="relative w-full max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-3 rounded-xl">
            <span className="relative size-16 overflow-hidden rounded-[1.25rem] border border-electric-400/25 shadow-electric sm:size-20">
              <Image src="/hockey-plus-logo.png" alt="Hockey Plus" fill sizes="80px" className="object-cover" priority />
            </span>
            <span className="text-2xl font-bold tracking-[-0.04em] text-white">
              Hockey<span className="text-electric-400">Plus</span>
            </span>
          </Link>
          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.24em] text-electric-400">{copy.eyebrow}</p>
          <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.045em] text-white min-[380px]:text-4xl sm:text-5xl">{copy.title}</h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-slate-400">{copy.description}</p>
          {mode === "panel" && (
            <Link
              href="/registro"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-electric-500 px-6 py-3 text-sm font-semibold text-white shadow-electric transition-colors hover:bg-electric-600"
            >
              Creá tu cuenta <ArrowRight aria-hidden="true" size={17} />
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Link
            href={hrefFor("jugador")}
            className="glass-panel group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric-400/30 sm:p-8"
          >
            <div className="flex items-start justify-between">
              <span className="flex size-12 items-center justify-center rounded-2xl border border-electric-400/15 bg-electric-500/10 text-electric-400">
                <UserRound aria-hidden="true" size={23} strokeWidth={1.7} />
              </span>
              <ArrowRight aria-hidden="true" size={19} className="text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-electric-400" />
            </div>
            <h2 className="mt-7 text-xl font-semibold text-white">Jugador</h2>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              Estadísticas personales, biometría, comunidad y perfil deportivo.
            </p>
            <span className="mt-6 inline-flex text-[11px] font-semibold text-electric-400">
              {mode === "registro" ? "Crear perfil de Jugador" : "Entrar como Jugador"}
            </span>
          </Link>

          <Link
            href={hrefFor("cuerpo-tecnico")}
            className="glass-panel group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric-400/30 sm:p-8"
          >
            <div className="flex items-start justify-between">
              <span className="flex size-12 items-center justify-center rounded-2xl border border-electric-400/15 bg-electric-500/10 text-electric-400">
                <ClipboardList aria-hidden="true" size={23} strokeWidth={1.7} />
              </span>
              <ArrowRight aria-hidden="true" size={19} className="text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-electric-400" />
            </div>
            <h2 className="mt-7 text-xl font-semibold text-white">Cuerpo Técnico</h2>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              Gestión de plantel, planificación, estrategia y perfil profesional.
            </p>
            <span className="mt-6 inline-flex text-[11px] font-semibold text-electric-400">
              {mode === "registro" ? "Crear perfil de Cuerpo Técnico" : "Entrar como Cuerpo Técnico"}
            </span>
          </Link>
        </div>

        {mode === "panel" && (
          <Link
            href="/torneos"
            className="group mt-6 flex items-center justify-between gap-4 rounded-2xl border border-electric-400/20 bg-electric-500/[0.06] px-5 py-4 transition-colors hover:border-electric-400/40 hover:bg-electric-500/10 sm:px-6"
          >
            <span>
              <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-electric-400">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                Nuevo · Datos reales
              </span>
              <span className="mt-1.5 block text-sm font-semibold text-white">
                Torneos AAHBA 2026: fixture, posiciones y goleadores
              </span>
            </span>
            <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-electric-400 transition-transform group-hover:translate-x-1" />
          </Link>
        )}

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[11px] text-slate-600 sm:flex-row">
          <span>Los datos y las vistas de cada rol se mantienen separados.</span>
          {mode === "panel" ? (
            <span className="font-medium text-slate-500">También podés explorar los paneles sin registrarte.</span>
          ) : (
            <Link href="/" className="font-semibold text-slate-400 hover:text-electric-400">
              Volver a seleccionar rol
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
