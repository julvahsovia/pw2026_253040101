export default function LoadingInspirasi() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-[#075675] animate-pulse">Sedang mengambil inspirasi resep...</p>

      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 rounded-2xl border border-slate-200 bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
