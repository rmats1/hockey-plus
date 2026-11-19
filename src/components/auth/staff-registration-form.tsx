"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Award, Check, ClipboardList, UserRound } from "lucide-react";
import { RegistrationShell } from "@/components/auth/registration-shell";
import { FormField, inputClassName } from "@/components/ui/form-field";

export function StaffRegistrationForm() {
  const [created, setCreated] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreated(true);
  }

  if (created) {
    return (
      <RegistrationShell
        role="cuerpo-tecnico"
        title="Tus datos profesionales están listos."
        description="El formulario fue validado localmente. La creación persistente de la cuenta requiere la integración con Firebase."
      >
        <div className="glass-panel rounded-3xl p-8 text-center sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
            <Check aria-hidden="true" size={26} />
          </span>
          <h2 className="mt-6 text-xl font-semibold text-white">Formulario de Cuerpo Técnico validado</h2>
          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-slate-400">
            Tu función, licencia y experiencia profesional pertenecen exclusivamente a este perfil.
          </p>
          <Link
            href="/panel/cuerpo-tecnico"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-electric-500 px-5 text-xs font-semibold text-white shadow-electric hover:bg-electric-400 hover:text-midnight-950"
          >
            Ir al panel de Cuerpo Técnico <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </RegistrationShell>
    );
  }

  return (
    <RegistrationShell
      role="cuerpo-tecnico"
      title="Presentá tu experiencia profesional."
      description="Creá tu cuenta de Cuerpo Técnico con tu función, certificaciones y equipo asignado. Este formulario no contiene campos deportivos ni biométricos de Jugador."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="glass-panel rounded-3xl p-5 sm:p-7" aria-labelledby="staff-personal-data">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
              <UserRound aria-hidden="true" size={18} />
            </span>
            <div>
              <h2 id="staff-personal-data" className="text-sm font-semibold text-white">Datos personales</h2>
              <p className="mt-1 text-[10px] text-slate-500">Información básica de tu cuenta profesional.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField label="Nombre" htmlFor="staff-first-name">
              <input id="staff-first-name" name="firstName" autoComplete="given-name" required className={inputClassName} placeholder="Mariana" />
            </FormField>
            <FormField label="Apellido" htmlFor="staff-last-name">
              <input id="staff-last-name" name="lastName" autoComplete="family-name" required className={inputClassName} placeholder="Suárez" />
            </FormField>
            <FormField label="Correo electrónico" htmlFor="staff-email">
              <input id="staff-email" name="email" type="email" autoComplete="email" required className={inputClassName} placeholder="mariana@email.com" />
            </FormField>
            <FormField label="Contraseña" htmlFor="staff-password">
              <input id="staff-password" name="password" type="password" autoComplete="new-password" minLength={8} required className={inputClassName} placeholder="Mínimo 8 caracteres" />
            </FormField>
            <FormField label="Fecha de nacimiento" htmlFor="staff-birth-date">
              <input id="staff-birth-date" name="birthDate" type="date" required className={inputClassName} />
            </FormField>
            <FormField label="Teléfono" htmlFor="staff-phone">
              <input id="staff-phone" name="phone" type="tel" autoComplete="tel" required className={inputClassName} placeholder="+54 9 11 0000 0000" />
            </FormField>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-5 sm:p-7" aria-labelledby="staff-professional-data">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
              <ClipboardList aria-hidden="true" size={18} />
            </span>
            <div>
              <h2 id="staff-professional-data" className="text-sm font-semibold text-white">Función y equipo</h2>
              <p className="mt-1 text-[10px] text-slate-500">Estos campos son exclusivos del perfil de Cuerpo Técnico.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField label="Función" htmlFor="staff-role">
              <select id="staff-role" name="staffRole" required defaultValue="" className={inputClassName}>
                <option value="" disabled>Seleccioná tu función</option>
                <option value="entrenador-principal">Entrenador/a principal</option>
                <option value="asistente">Asistente técnico/a</option>
                <option value="preparador-fisico">Preparador/a físico/a</option>
                <option value="entrenador-arqueros">Entrenador/a de arqueros</option>
                <option value="analista">Analista de video</option>
              </select>
            </FormField>
            <FormField label="Club" htmlFor="staff-club">
              <input id="staff-club" name="club" required className={inputClassName} placeholder="Hockey Plus Club" />
            </FormField>
            <FormField label="Equipo asignado" htmlFor="staff-team">
              <input id="staff-team" name="assignedTeam" required className={inputClassName} placeholder="Primera división femenina" />
            </FormField>
            <FormField label="Categoría" htmlFor="staff-category">
              <input id="staff-category" name="category" required className={inputClassName} placeholder="Primera división" />
            </FormField>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-5 sm:p-7" aria-labelledby="staff-certification-data">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-electric-500/10 text-electric-400">
              <Award aria-hidden="true" size={18} />
            </span>
            <div>
              <h2 id="staff-certification-data" className="text-sm font-semibold text-white">Formación profesional</h2>
              <p className="mt-1 text-[10px] text-slate-500">Certificaciones y trayectoria del Cuerpo Técnico.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField label="Número de licencia o matrícula" htmlFor="staff-license">
              <input id="staff-license" name="licenseNumber" required className={inputClassName} placeholder="CT-2026-0001" />
            </FormField>
            <FormField label="Años de experiencia" htmlFor="staff-experience">
              <input id="staff-experience" name="experienceYears" type="number" min={0} max={60} required className={inputClassName} placeholder="12" />
            </FormField>
            <div className="sm:col-span-2">
              <FormField label="Certificaciones" htmlFor="staff-certifications" optional>
                <textarea id="staff-certifications" name="certifications" rows={3} className={`${inputClassName} h-auto resize-none py-3`} placeholder="Nivel II de entrenador, actualización táctica, primeros auxilios..." />
              </FormField>
            </div>
          </div>
        </section>

        <label className="flex items-start gap-3 px-1 text-[11px] leading-5 text-slate-500">
          <input type="checkbox" name="terms" required className="mt-1 size-4 shrink-0 accent-[#0ea5e9]" />
          <span>Confirmo que los datos ingresados son correctos y acepto los términos de uso.</span>
        </label>
        <button type="submit" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-electric-500 text-xs font-semibold text-white shadow-electric transition-all hover:bg-electric-400 hover:text-midnight-950 active:scale-[0.99]">
          Crear perfil de Cuerpo Técnico <ArrowRight aria-hidden="true" size={16} />
        </button>
      </form>
    </RegistrationShell>
  );
}
