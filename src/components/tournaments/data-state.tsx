import { AlertCircle, LoaderCircle } from "lucide-react";

export function DataLoading({ label }: { label: string }) {
  return (
    <div className="glass-panel flex flex-col items-center rounded-3xl px-6 py-16 text-center">
      <LoaderCircle aria-hidden="true" size={26} className="animate-spin text-electric-400" />
      <p className="mt-4 text-sm font-medium text-slate-300">{label}</p>
      <p className="mt-1.5 text-xs text-slate-500">Leyendo datos reales desde Firestore.</p>
    </div>
  );
}

export function DataError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="glass-panel flex flex-col items-center rounded-3xl px-6 py-16 text-center">
      <AlertCircle aria-hidden="true" size={26} className="text-amber-400" />
      <p className="mt-4 text-sm font-medium text-slate-200">No pudimos cargar los datos</p>
      <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-xl bg-electric-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-electric-600"
      >
        Reintentar
      </button>
    </div>
  );
}
