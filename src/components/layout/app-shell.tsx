"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowLeftRight,
  CircleUserRound,
  ClipboardList,
  LayoutDashboard,
  Presentation,
  Trophy,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

type Role = "jugador" | "cuerpo-tecnico";
type NavigationItem = { label: string; href: string; icon: LucideIcon };

const roleContent: Record<
  Role,
  { panelHref: string; name: string; detail: string; initials: string; navigation: NavigationItem[] }
> = {
  jugador: {
    panelHref: "/panel/jugador",
    name: "Lucas Rodríguez",
    detail: "Jugador · Mediocampista",
    initials: "LR",
    navigation: [
      { label: "Panel", href: "/panel/jugador", icon: LayoutDashboard },
      { label: "Torneos", href: "/torneos", icon: Trophy },
      { label: "Comunidad", href: "/comunidad/jugador", icon: UsersRound },
      { label: "Pizarrón", href: "/pizarron/jugador", icon: Presentation },
      { label: "Perfil", href: "/perfil/jugador", icon: CircleUserRound },
    ],
  },
  "cuerpo-tecnico": {
    panelHref: "/panel/cuerpo-tecnico",
    name: "Mariana Suárez",
    detail: "Cuerpo Técnico · Entrenadora",
    initials: "MS",
    navigation: [
      { label: "Panel", href: "/panel/cuerpo-tecnico", icon: LayoutDashboard },
      { label: "Torneos", href: "/torneos", icon: Trophy },
      { label: "Plantel", href: "/plantel/cuerpo-tecnico", icon: ClipboardList },
      { label: "Comunidad", href: "/comunidad/cuerpo-tecnico", icon: UsersRound },
      { label: "Pizarrón", href: "/pizarron/cuerpo-tecnico", icon: Presentation },
      { label: "Perfil", href: "/perfil/cuerpo-tecnico", icon: CircleUserRound },
    ],
  },
};

function getRole(pathname: string): Role | null {
  if (pathname.includes("/cuerpo-tecnico")) return "cuerpo-tecnico";
  if (pathname.includes("/jugador")) return "jugador";
  return null;
}

function Brand({ href, sidebar = false }: { href: string; sidebar?: boolean }) {
  return (
    <Link
      href={href}
      aria-label="Hockey Plus"
      className={`flex items-center gap-3 rounded-xl ${sidebar ? "justify-center lg:justify-start" : ""}`}
    >
      <span className="relative size-11 shrink-0 overflow-hidden rounded-xl border border-electric-400/25 bg-midnight-900 shadow-electric">
        <Image src="/hockey-plus-logo.png" alt="" fill sizes="44px" className="object-cover" priority />
      </span>
      <span className={sidebar ? "hidden lg:block" : undefined}>
        <span className="block text-lg font-bold tracking-[-0.04em] text-white">
          Hockey<span className="text-electric-400">Plus</span>
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          Tu juego, elevado
        </span>
      </span>
    </Link>
  );
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const role = getRole(pathname);

  if (pathname.startsWith("/registro") || !role) return <>{children}</>;

  const content = roleContent[role];
  const currentPage = content.navigation.find((item) => isActive(pathname, item.href));

  return (
    <div className="min-h-screen min-h-dvh">
      <a
        href="#contenido"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-electric-500 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>

      {/* Barra lateral compacta en tablet y completa en escritorio. */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[72px] flex-col overflow-y-auto border-r border-white/[0.07] bg-midnight-950/90 px-3 py-5 backdrop-blur-2xl md:flex lg:w-64 lg:px-5 lg:py-7">
        <div className="flex justify-center lg:justify-start lg:px-2">
          <Brand href={content.panelHref} sidebar />
        </div>

        <div className="mt-10 hidden rounded-xl border border-electric-400/10 bg-electric-500/[0.045] px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-electric-400 lg:block">
          {role === "jugador" ? "Espacio de Jugador" : "Espacio de Cuerpo Técnico"}
        </div>
        <nav
          aria-label={`Navegación de ${role === "jugador" ? "Jugador" : "Cuerpo Técnico"}`}
          className="mt-6 space-y-1.5 lg:mt-4"
        >
          {content.navigation.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                aria-current={active ? "page" : undefined}
                className={`group relative flex h-12 items-center justify-center gap-3 rounded-xl text-sm font-medium transition-all duration-200 lg:h-auto lg:justify-start lg:px-3.5 lg:py-3 ${
                  active ? "bg-electric-500/10 text-electric-400" : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {active && (
                  <span className="absolute -left-3 h-6 w-0.5 rounded-r-full bg-electric-400 shadow-[0_0_12px_#38bdf8] lg:-left-5" />
                )}
                <Icon aria-hidden="true" className="shrink-0" size={19} strokeWidth={active ? 2.2 : 1.8} />
                <span className="hidden lg:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 pt-6 lg:space-y-4">
          <div className="electric-grid relative hidden overflow-hidden rounded-2xl border border-electric-400/10 bg-electric-500/[0.05] p-4 lg:block">
            <span className="flex size-8 items-center justify-center rounded-lg bg-electric-500/10 text-electric-400">
              <Activity aria-hidden="true" size={17} />
            </span>
            <p className="mt-4 text-xs font-semibold text-slate-200">Temporada 2026</p>
            <p className="mt-1 text-[11px] leading-4 text-slate-500">
              {role === "jugador" ? "Tu progreso, partido a partido." : "Tu equipo, cada día mejor."}
            </p>
          </div>

          <Link
            href={role === "jugador" ? "/perfil/jugador" : "/perfil/cuerpo-tecnico"}
            aria-label={`Perfil de ${content.name}`}
            title={content.name}
            className="flex h-12 items-center justify-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-1.5 transition-colors hover:bg-white/[0.05] lg:h-auto lg:justify-start lg:p-3"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric-400 to-electric-600 text-xs font-bold text-white">
              {content.initials}
            </span>
            <span className="hidden min-w-0 lg:block">
              <span className="block truncate text-xs font-semibold text-slate-200">{content.name}</span>
              <span className="mt-0.5 block truncate text-[10px] text-slate-500">{content.detail}</span>
            </span>
          </Link>
          <Link
            href="/"
            aria-label="Cambiar de rol"
            title="Cambiar de rol"
            className="flex h-11 items-center justify-center gap-2 rounded-lg py-1 text-[10px] text-slate-600 hover:text-electric-400"
          >
            <ArrowLeftRight aria-hidden="true" size={14} />
            <span className="hidden lg:inline">Cambiar de rol</span>
          </Link>
        </div>
      </aside>

      <div className="md:pl-[72px] lg:pl-64">
        <header className="safe-top sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-midnight-950/75 px-4 backdrop-blur-2xl min-[380px]:px-5 sm:h-18 sm:px-6 lg:h-20 lg:px-12">
          <div className="md:hidden">
            <Brand href={content.panelHref} />
          </div>
          <div className="hidden md:block">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
              {role === "jugador" ? "Panel de Jugador" : "Panel de Cuerpo Técnico"}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-300">{currentPage?.label ?? "Hockey Plus"}</p>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-[11px] text-slate-400 sm:flex">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" /> Temporada activa
            </span>
            <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-electric-400 to-electric-600 text-[11px] font-bold text-white md:hidden">
              {content.initials}
            </span>
          </div>
        </header>

        <main
          id="contenido"
          className="mx-auto w-full min-w-0 max-w-[1440px] px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-6 min-[380px]:px-5 sm:px-6 sm:pt-8 md:pb-10 lg:px-12 lg:pt-10"
        >
          {children}
        </main>
        <footer className="hidden border-t border-white/[0.05] px-6 py-6 text-[11px] text-slate-600 md:flex md:justify-between lg:px-12">
          <span>© 2026 Hockey Plus</span>
          <span>{role === "jugador" ? "Perfil y actividad deportiva" : "Gestión profesional del equipo"}</span>
        </footer>
      </div>

      <nav
        aria-label="Navegación móvil"
        className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-lg rounded-2xl border border-white/10 bg-midnight-900/90 p-1.5 shadow-2xl backdrop-blur-2xl md:hidden ${
          content.navigation.length === 5 ? "grid-cols-5" : "grid-cols-4"
        }`}
      >
        {content.navigation.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl text-[9px] font-medium transition-colors min-[380px]:text-[10px] ${
                active ? "bg-electric-500/10 text-electric-400" : "text-slate-500"
              }`}
            >
              <Icon aria-hidden="true" className="shrink-0" size={19} strokeWidth={active ? 2.2 : 1.8} />
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
