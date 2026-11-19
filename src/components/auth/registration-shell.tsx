import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

type RegistrationShellProps = {
  role: "jugador" | "cuerpo-tecnico";
  title: string;
  description: string;
  children: ReactNode;
};

export function RegistrationShell({ role, title, description, children }: RegistrationShellProps) {
  const roleLabel = role === "jugador" ? "Jugador" : "Cuerpo Técnico";

  return (
    <main className="relative min-h-screen min-h-dvh px-4 py-6 min-[380px]:px-5 sm:px-8 sm:py-8 lg:px-12">
      <div className="electric-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 rounded-xl">
            <span className="relative size-10 overflow-hidden rounded-xl border border-electric-400/25">
              <Image src="/hockey-plus-logo.png" alt="Hockey Plus" fill sizes="40px" className="object-cover" priority />
            </span>
            <span className="text-lg font-bold tracking-[-0.04em] text-white">
              Hockey<span className="text-electric-400">Plus</span>
            </span>
          </Link>
          <Link href="/registro" className="inline-flex items-center gap-2 text-[11px] text-slate-500 hover:text-electric-400">
            <ArrowLeft aria-hidden="true" size={14} /> Cambiar de rol
          </Link>
        </div>

        <div className="mt-8 sm:mt-12">
          <span className="inline-flex rounded-full border border-electric-400/15 bg-electric-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-electric-400">
            Registro de {roleLabel}
          </span>
          <h1 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">{description}</p>
        </div>

        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-[10px] leading-5 text-slate-600">
          Formulario de demostración. No se almacenan contraseñas ni datos personales hasta integrar Firebase.
        </p>
      </div>
    </main>
  );
}
