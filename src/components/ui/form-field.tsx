import type { ReactNode } from "react";

export const inputClassName =
  "h-11 w-full min-w-0 rounded-xl border border-white/[0.08] bg-midnight-950/70 px-3.5 text-xs text-white placeholder:text-slate-600 transition-colors focus:border-electric-400/50 focus:bg-midnight-950";

type FormFieldProps = {
  label: string;
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
};

export function FormField({ label, htmlFor, children, optional = false }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 flex items-center justify-between text-[11px] font-medium text-slate-300">
        {label}
        {optional && <span className="text-[9px] font-normal text-slate-600">Opcional</span>}
      </label>
      {children}
    </div>
  );
}
