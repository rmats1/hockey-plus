export default function Loading() {
  return (
    <div className="animate-pulse space-y-10" aria-label="Cargando contenido">
      <div className="space-y-4">
        <div className="h-2.5 w-28 rounded-full bg-electric-400/15" />
        <div className="h-9 w-full max-w-md rounded-xl bg-white/[0.05]" />
        <div className="h-4 w-full max-w-lg rounded-full bg-white/[0.035]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="glass-panel h-40 rounded-2xl" />
        ))}
      </div>
      <div className="glass-panel h-80 rounded-3xl" />
    </div>
  );
}
