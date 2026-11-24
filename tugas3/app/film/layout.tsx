export default function FilmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-8">
      <div className="rounded-xl border border-teal-400/25 bg-teal-500/5 px-5 py-4">
        <p className="text-sm font-semibold text-teal-200">
          Info Katalog — Data film diambil dari film sungguhan; rating adalah perkiraan rating IMDb.
        </p>
        <p className="mt-1 text-xs text-teal-200/60">
          Banner ini berasal dari Nested Layout (app/film/layout.tsx), sehingga muncul di halaman
          katalog maupun halaman detail film.
        </p>
      </div>
      {children}
    </section>
  );
}
