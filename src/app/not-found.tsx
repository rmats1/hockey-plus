import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="glass-panel flex min-h-[60vh] flex-col items-center justify-center rounded-3xl px-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl border border-electric-400/15 bg-electric-500/10 text-electric-400">
        <Compass aria-hidden="true" size={26} strokeWidth={1.6} />
      </span>
      <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-electric-400">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
        Esta jugada salió de la cancha
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
        La página que buscás no existe o cambió de ubicación.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-electric-500 px-5 text-xs font-semibold text-white transition-colors hover:bg-electric-400 hover:text-midnight-950"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Volver al inicio
      </Link>
    </section>
  );
}
