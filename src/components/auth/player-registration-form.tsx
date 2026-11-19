"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Ruler, Trophy, UserRound } from "lucide-react";
import { RegistrationShell } from "@/components/auth/registration-shell";
import { FormField, inputClassName } from "@/components/ui/form-field";

export function PlayerRegistrationForm() {
  const [created, setCreated] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreated(true);
  }

  if (created) {
    return (
      <RegistrationShell
        role="jugador"
        title="Tus datos deportivos están listos."
        description="El formulario fue validado localmente. La creación persistente de la cuenta requiere la integración con Firebase."
      >
        <div className="glass-panel rounded-3xl p-8 text-center sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
            <Check aria-hidden="true" size={26} />
          </span>
          <h2 className="mt-6 text-xl font-semibold text-white">Formulario de Jugador validado</h2>
          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-slate-400">
            Los datos deportivos y biométricos pertenecen exclusivamente a este perfil.
          </p>
          <Link
            href="/panel/jugador"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-electric-500 px-5 text-xs font-semibold text-white shadow-electric hover:bg-electric-400 hover:text-midnight-950"
          >
            Ir al panel de Jugador <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </RegistrationShell>
    );
  }

  return (
    <RegistrationShell
      role="jugador"
      title="Contanos cómo jugás."
      description="Creá tu identidad deportiva con tus datos personales, información de juego y biometría."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="glass-panel rounded-3xl p-5 sm:p-7" aria-labelledby="player-personal-data">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
              <UserRound aria-hidden="true" size={18} />
            </span>
            <div>
              <h2 id="player-personal-data" className="text-sm font-semibold text-white">Datos personales</h2>
              <p className="mt-1 text-[10px] text-slate-500">Información básica de tu cuenta de Jugador.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField label="Nombre" htmlFor="player-first-name">
              <input id="player-first-name" name="firstName" autoComplete="given-name" required className={inputClassName} placeholder="Lucas" />
            </FormField>
            <FormField label="Apellido" htmlFor="player-last-name">
              <input id="player-last-name" name="lastName" autoComplete="family-name" required className={inputClassName} placeholder="Rodríguez" />
            </FormField>
            <FormField label="Correo electrónico" htmlFor="player-email">
              <input id="player-email" name="email" type="email" autoComplete="email" required className={inputClassName} placeholder="lucas@email.com" />
            </FormField>
            <FormField label="Contraseña" htmlFor="player-password">
              <input id="player-password" name="password" type="password" autoComplete="new-password" minLength={8} required className={inputClassName} placeholder="Mínimo 8 caracteres" />
            </FormField>
            <FormField label="Fecha de nacimiento" htmlFor="player-birth-date">
              <input id="player-birth-date" name="birthDate" type="date" required className={inputClassName} />
            </FormField>
            <FormField label="Teléfono" htmlFor="player-phone">
              <input id="player-phone" name="phone" type="tel" autoComplete="tel" required className={inputClassName} placeholder="+54 9 11 0000 0000" />
            </FormField>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-5 sm:p-7" aria-labelledby="player-sport-data">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
              <Trophy aria-hidden="true" size={18} />
            </span>
            <div>
              <h2 id="player-sport-data" className="text-sm font-semibold text-white">Información deportiva</h2>
              <p className="mt-1 text-[10px] text-slate-500">Estos campos son exclusivos del perfil de Jugador.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField label="Club actual" htmlFor="player-club">
              <input id="player-club" name="club" required className={inputClassName} placeholder="Hockey Plus Club" />
            </FormField>
            <FormField label="Categoría" htmlFor="player-category">
              <input id="player-category" name="category" required className={inputClassName} placeholder="Primera división" />
            </FormField>
            <FormField label="Posición" htmlFor="player-position">
              <select id="player-position" name="position" required defaultValue="" className={inputClassName}>
                <option value="" disabled>Seleccioná tu posición</option>
                <option value="arquero">Arquero/a</option>
                <option value="defensor">Defensor/a</option>
                <option value="mediocampista">Mediocampista</option>
                <option value="delantero">Delantero/a</option>
              </select>
            </FormField>
            <FormField label="Dorsal" htmlFor="player-shirt-number">
              <input id="player-shirt-number" name="shirtNumber" type="number" min={1} max={99} required className={inputClassName} placeholder="10" />
            </FormField>
            <FormField label="Lado hábil" htmlFor="player-dominant-side">
              <select id="player-dominant-side" name="dominantSide" required defaultValue="" className={inputClassName}>
                <option value="" disabled>Seleccioná una opción</option>
                <option value="derecho">Derecho</option>
                <option value="izquierdo">Izquierdo</option>
                <option value="ambidiestro">Ambidiestro</option>
              </select>
            </FormField>
            <FormField label="Años de experiencia" htmlFor="player-experience">
              <input id="player-experience" name="experienceYears" type="number" min={0} max={60} required className={inputClassName} placeholder="8" />
            </FormField>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-5 sm:p-7" aria-labelledby="player-biometric-data">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
              <Ruler aria-hidden="true" size={18} />
            </span>
            <div>
              <h2 id="player-biometric-data" className="text-sm font-semibold text-white">Biometría</h2>
              <p className="mt-1 text-[10px] text-slate-500">Solo se utiliza dentro del perfil deportivo.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField label="Altura (cm)" htmlFor="player-height">
              <input id="player-height" name="heightCm" type="number" min={100} max={250} required className={inputClassName} placeholder="178" />
            </FormField>
            <FormField label="Peso (kg)" htmlFor="player-weight">
              <input id="player-weight" name="weightKg" type="number" min={30} max={250} step="0.1" required className={inputClassName} placeholder="72" />
            </FormField>
          </div>
        </section>

        <label className="flex items-start gap-3 px-1 text-[11px] leading-5 text-slate-500">
          <input type="checkbox" name="terms" required className="mt-1 size-4 shrink-0 accent-[#0ea5e9]" />
          <span>Confirmo que los datos ingresados son correctos y acepto los términos de uso.</span>
        </label>
        <button type="submit" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-electric-500 text-xs font-semibold text-white shadow-electric transition-all hover:bg-electric-400 hover:text-midnight-950 active:scale-[0.99]">
          Crear perfil de Jugador <ArrowRight aria-hidden="true" size={16} />
        </button>
      </form>
    </RegistrationShell>
  );
}
