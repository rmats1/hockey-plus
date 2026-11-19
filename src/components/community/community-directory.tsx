"use client";

import { useMemo, useState } from "react";
import { Building2, ChevronDown, MapPin, Search, SearchX, UserRound, X } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, XIcon } from "@/components/icons/social-icons";

type Category = "Todos" | "Jugadores" | "Clubes";

type CommunityMember = {
  id: number;
  name: string;
  description: string;
  location: string;
  initials: string;
  category: Exclude<Category, "Todos">;
  status: string;
  bio: string;
  whatsapp: string;
  handle: string;
};

const members: CommunityMember[] = [
  {
    id: 1,
    name: "Martina Rojas",
    description: "Delantera · GEBA",
    location: "Buenos Aires",
    initials: "MR",
    category: "Jugadores",
    status: "Disponible",
    bio: "Delantera de Primera división. Interesada en compartir entrenamientos y nuevos desafíos deportivos.",
    whatsapp: "5491100000001",
    handle: "martinahockeyplus",
  },
  {
    id: 2,
    name: "Club San Fernando",
    description: "Club · Primera división",
    location: "San Fernando",
    initials: "SF",
    category: "Clubes",
    status: "12 equipos",
    bio: "Club de hockey sobre césped con divisiones formativas, juveniles y equipos de Primera división.",
    whatsapp: "5491100000002",
    handle: "clubsanfernandohockeyplus",
  },
  {
    id: 3,
    name: "Tomás Aguirre",
    description: "Mediocampista · Banco Provincia",
    location: "CABA",
    initials: "TA",
    category: "Jugadores",
    status: "Disponible",
    bio: "Mediocampista orientado a la recuperación y la distribución. Disponible para partidos y entrenamientos.",
    whatsapp: "5491100000003",
    handle: "tomashockeyplus",
  },
  {
    id: 4,
    name: "Sofía Herrera",
    description: "Arquera · Ciudad de Buenos Aires",
    location: "Buenos Aires",
    initials: "SH",
    category: "Jugadores",
    status: "Entrenando",
    bio: "Arquera de Primera. Comparte entrenamientos técnicos y experiencias de preparación para partidos.",
    whatsapp: "5491100000004",
    handle: "sofiahockeyplus",
  },
  {
    id: 5,
    name: "Hockey Plus Club",
    description: "Club · Hockey sobre césped",
    location: "Núñez, CABA",
    initials: "HP",
    category: "Clubes",
    status: "Abierto",
    bio: "Comunidad deportiva para jugadores y cuerpos técnicos. Consultas sobre equipos y pruebas abiertas.",
    whatsapp: "5491100000005",
    handle: "hockeyplusclub",
  },
  {
    id: 6,
    name: "Valentina Paz",
    description: "Defensora · Lomas Athletic",
    location: "Lomas de Zamora",
    initials: "VP",
    category: "Jugadores",
    status: "Disponible",
    bio: "Defensora con experiencia en torneos metropolitanos. Abierta a conectar con clubes y compañeras.",
    whatsapp: "5491100000006",
    handle: "valentinahockeyplus",
  },
];

const categories: Category[] = ["Todos", "Jugadores", "Clubes"];

export function CommunityDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("Todos");

  const filteredMembers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("es");

    return members.filter((member) => {
      const matchesCategory = category === "Todos" || member.category === category;
      const searchableText = `${member.name} ${member.description} ${member.location}`.toLocaleLowerCase("es");
      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [category, query]);

  function clearFilters() {
    setQuery("");
    setCategory("Todos");
  }

  return (
    <section aria-label="Directorio de la comunidad" className="space-y-6">
      <div className="glass-panel flex flex-col gap-4 rounded-2xl p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block flex-1 lg:max-w-md">
          <span className="sr-only">Buscar por nombre, posición o club</span>
          <Search aria-hidden="true" size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nombre, posición o club..."
            className="h-11 w-full min-w-0 rounded-xl border border-white/[0.08] bg-midnight-950/60 pl-11 pr-10 text-xs text-white placeholder:text-slate-600 transition-colors focus:border-electric-400/50 focus:bg-midnight-950"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda" className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 hover:bg-white/5 hover:text-white">
              <X aria-hidden="true" size={14} />
            </button>
          )}
        </label>

        <div role="group" className="flex rounded-xl bg-midnight-950/60 p-1" aria-label="Filtrar por categoría">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`h-11 flex-1 rounded-lg px-3 text-[11px] font-semibold transition-all sm:px-4 lg:flex-none ${category === item ? "bg-midnight-800 text-electric-400 shadow-sm" : "text-slate-500 hover:text-slate-300"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p aria-live="polite" className="text-xs text-slate-500"><span className="font-semibold text-slate-300">{filteredMembers.length}</span> resultados</p>
        <p className="text-[10px] uppercase tracking-[0.16em] text-slate-600">Perfiles y contactos de demostración</p>
      </div>

      {filteredMembers.length > 0 ? (
        <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredMembers.map((member) => (
            <article key={member.id} className="glass-panel group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-400/20">
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl border border-electric-400/15 bg-gradient-to-br from-electric-500/20 to-electric-600/5 text-xs font-bold text-electric-400">{member.initials}</span>
                <span className="rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[10px] text-slate-500">{member.status}</span>
              </div>
              <h2 className="mt-5 text-base font-semibold text-white">{member.name}</h2>
              <p className="mt-2 flex items-center gap-2 text-[11px] text-slate-400">
                {member.category === "Clubes" ? <Building2 aria-hidden="true" size={13} className="text-electric-400" /> : <UserRound aria-hidden="true" size={13} className="text-electric-400" />}
                {member.description}
              </p>
              <p className="mt-2 flex items-center gap-2 text-[11px] text-slate-500"><MapPin aria-hidden="true" size={13} />{member.location}</p>

              <details className="group/details mt-5">
                <summary className="flex h-11 cursor-pointer list-none items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 text-[11px] font-semibold text-slate-300 transition-colors hover:border-electric-400/20 hover:text-electric-400">
                  Ver perfil y redes
                  <ChevronDown aria-hidden="true" size={14} className="transition-transform group-open/details:rotate-180" />
                </summary>
                <div className="mt-3 rounded-xl border border-white/[0.06] bg-midnight-950/40 p-4">
                  <p className="text-[11px] leading-5 text-slate-400">{member.bio}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <a href={`https://www.instagram.com/${member.handle}/`} target="_blank" rel="noreferrer" aria-label={`Instagram de ${member.name}`} className="flex size-11 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5 hover:bg-white/[0.06]"><InstagramIcon className="size-full" /></a>
                    <a href={`https://www.facebook.com/${member.handle}`} target="_blank" rel="noreferrer" aria-label={`Facebook de ${member.name}`} className="flex size-11 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5 hover:bg-white/[0.06]"><FacebookIcon className="size-full" /></a>
                    <a href={`https://x.com/${member.handle}`} target="_blank" rel="noreferrer" aria-label={`X de ${member.name}`} className="flex size-11 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5 text-white hover:bg-white/[0.06]"><XIcon className="size-full" /></a>
                  </div>
                </div>
              </details>

              <a
                href={`https://wa.me/${member.whatsapp}?text=${encodeURIComponent(`Hola ${member.name}, te encontré en Hockey Plus.`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] text-[11px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/[0.08]"
              >
                <WhatsAppIcon className="size-4" />
                Contactar por WhatsApp
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="glass-panel flex min-h-72 flex-col items-center justify-center rounded-3xl px-6 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-electric-500/10 text-electric-400"><SearchX aria-hidden="true" size={22} /></span>
          <h2 className="mt-5 text-lg font-semibold text-white">No encontramos coincidencias</h2>
          <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">Probá con otro nombre o cambiá los filtros para volver a ver la comunidad.</p>
          <button type="button" onClick={clearFilters} className="mt-5 rounded-xl bg-electric-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-electric-400 hover:text-midnight-950">Limpiar filtros</button>
        </div>
      )}
    </section>
  );
}
