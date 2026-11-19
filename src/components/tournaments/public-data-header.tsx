import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

export function PublicDataHeader({ section }: { section: string }) {
  return (
    <header className="safe-top sticky top-0 z-30 border-b border-white/[0.06] bg-midnight-950/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 min-[380px]:px-5 sm:h-18 sm:px-6 lg:px-12">
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <Link href="/" aria-label="Hockey Plus" className="flex shrink-0 items-center gap-2.5 rounded-xl">
            <span className="relative size-10 overflow-hidden rounded-xl border border-electric-400/25 shadow-electric">
              <Image src="/hockey-plus-logo.png" alt="" fill sizes="40px" className="object-cover" priority />
            </span>
            <span className="hidden text-lg font-bold tracking-[-0.04em] text-white min-[380px]:block">
              Hockey<span className="text-electric-400">Plus</span>
            </span>
          </Link>
          <span className="hidden h-6 w-px bg-white/10 sm:block" />
          <span className="hidden truncate text-xs font-medium text-slate-400 sm:block">{section}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="https://tournamenttracker.buenosaireshockey.ar/"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold text-slate-400 transition-colors hover:text-electric-400 md:flex"
          >
            Fuente: AAHBA <ExternalLink aria-hidden="true" size={13} />
          </a>
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-[11px] font-semibold text-slate-300 transition-colors hover:border-electric-400/30 hover:text-electric-400"
          >
            <ArrowLeft aria-hidden="true" size={14} /> Volver
          </Link>
        </div>
      </div>
    </header>
  );
}
