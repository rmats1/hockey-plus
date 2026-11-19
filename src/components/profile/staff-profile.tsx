import { Award, BriefcaseBusiness, CalendarDays, ClipboardList, Mail, MapPin, Phone, UsersRound } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, XIcon } from "@/components/icons/social-icons";
import { PageHeader } from "@/components/ui/page-header";

const socialNetworks = [
  { name: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { name: "Facebook", href: "https://www.facebook.com/", Icon: FacebookIcon },
  { name: "X", href: "https://x.com/", Icon: XIcon },
  { name: "WhatsApp", href: "https://www.whatsapp.com/", Icon: WhatsAppIcon },
];

export function StaffProfile() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <PageHeader
        eyebrow="Perfil de Cuerpo Técnico"
        title="Tu trayectoria profesional."
        description="Función, equipo asignado, licencia y certificaciones. Este perfil no incluye estadísticas de juego ni biometría de Jugador."
      />

      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8" aria-labelledby="staff-profile-name">
        <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-electric-500/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
          <span className="flex size-20 shrink-0 items-center justify-center rounded-3xl border border-electric-400/25 bg-gradient-to-br from-electric-400 to-electric-600 text-2xl font-bold text-white shadow-electric">MS</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="staff-profile-name" className="text-2xl font-semibold tracking-[-0.03em] text-white">Mariana Suárez</h2>
              <span className="rounded-full border border-electric-400/15 bg-electric-500/10 px-2.5 py-1 text-[10px] font-medium text-electric-400">Entrenadora principal</span>
            </div>
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-400"><ClipboardList aria-hidden="true" size={14} className="text-electric-400" />Hockey Plus Club · Cuerpo Técnico</p>
            <p className="mt-5 max-w-2xl text-xs leading-6 text-slate-400">Entrenadora especializada en desarrollo de equipos, presión coordinada y planificación táctica de alto rendimiento.</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-2"><MapPin aria-hidden="true" size={13} />Buenos Aires, AR</span>
              <span className="flex items-center gap-2"><CalendarDays aria-hidden="true" size={13} />12 años de experiencia</span>
            </div>
          </div>
          <div className="flex gap-2.5 md:ml-auto">
            {socialNetworks.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`Abrir ${name}`} title={name} className="flex size-11 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 text-white transition-transform hover:-translate-y-0.5 hover:bg-white/[0.06] sm:size-10"><Icon className="size-full" /></a>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass-panel rounded-3xl p-6 sm:p-7" aria-labelledby="staff-assignment">
          <div className="flex items-center gap-3"><BriefcaseBusiness aria-hidden="true" size={19} className="text-electric-400" /><h2 id="staff-assignment" className="text-sm font-semibold text-white">Función y equipo asignado</h2></div>
          <dl className="mt-6 space-y-5">
            <div className="flex items-start gap-3"><ClipboardList aria-hidden="true" size={16} className="mt-0.5 text-slate-500" /><div><dt className="text-[10px] text-slate-600">Función</dt><dd className="mt-1.5 text-xs text-slate-200">Entrenadora principal</dd></div></div>
            <div className="flex items-start gap-3"><UsersRound aria-hidden="true" size={16} className="mt-0.5 text-slate-500" /><div><dt className="text-[10px] text-slate-600">Equipo asignado</dt><dd className="mt-1.5 text-xs text-slate-200">Primera división femenina</dd></div></div>
            <div className="flex items-start gap-3"><BriefcaseBusiness aria-hidden="true" size={16} className="mt-0.5 text-slate-500" /><div><dt className="text-[10px] text-slate-600">Categoría</dt><dd className="mt-1.5 text-xs text-slate-200">Primera división</dd></div></div>
          </dl>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-7" aria-labelledby="staff-certifications">
          <div className="flex items-center gap-3"><Award aria-hidden="true" size={19} className="text-electric-400" /><h2 id="staff-certifications" className="text-sm font-semibold text-white">Formación profesional</h2></div>
          <dl className="mt-6 space-y-5">
            <div><dt className="text-[10px] text-slate-600">Licencia</dt><dd className="mt-1.5 text-xs text-slate-200">CT-2026-0184 · Nivel III</dd></div>
            <div><dt className="text-[10px] text-slate-600">Certificaciones</dt><dd className="mt-1.5 text-xs leading-5 text-slate-200">Entrenadora Nivel III · Análisis táctico avanzado · Primeros auxilios deportivos</dd></div>
            <div><dt className="text-[10px] text-slate-600">Experiencia profesional</dt><dd className="mt-1.5 text-xs text-slate-200">12 años</dd></div>
          </dl>
        </section>
      </div>

      <section className="glass-panel rounded-3xl p-6 sm:p-7" aria-labelledby="staff-contact">
        <h2 id="staff-contact" className="text-sm font-semibold text-white">Datos de contacto</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="flex items-center gap-3"><Mail aria-hidden="true" size={16} className="text-electric-400" /><div><dt className="text-[10px] text-slate-600">Correo electrónico</dt><dd className="mt-1 text-xs text-slate-300">mariana.suarez@hockeyplus.demo</dd></div></div>
          <div className="flex items-center gap-3"><Phone aria-hidden="true" size={16} className="text-electric-400" /><div><dt className="text-[10px] text-slate-600">Teléfono</dt><dd className="mt-1 text-xs text-slate-300">+54 9 11 5555 0184</dd></div></div>
        </dl>
      </section>
      <p className="text-right text-[10px] text-slate-700">Perfil profesional de demostración.</p>
    </div>
  );
}
