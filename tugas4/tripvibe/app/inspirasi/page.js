import Link from "next/link";

const destinationLinks = {
  Indonesia: { slug: "bali" },
  Japan: { slug: "kyoto" },
  France: { slug: "paris" },
  Maldives: { slug: "maldives" },
  "United Arab Emirates": { slug: "dubai" },
};

export default async function HalamanInspirasi() {
  const res = await fetch("https://countriesnow.space/api/v0.1/countries/capital", { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`API gagal diakses. Status: ${res.status}`);
  }

  const hasil = await res.json();

  if (hasil.error || !Array.isArray(hasil.data)) {
    throw new Error(hasil.msg || "Data negara tidak tersedia.");
  }

  const daftarNegara = hasil.data.filter((negara) => Object.keys(destinationLinks).includes(negara.name));

  return (
    <section className="min-h-screen space-y-8 bg-[#F8F9F7] px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-widest text-[#079BB5]">TRIPVIBE DISCOVERY</p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#111827]">Travel Inspiration</h1>

          <p className="mt-2 text-sm text-[#64748B]">Discover beautiful countries for your next adventure.</p>
        </div>

        <Link href="/" className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-[#075675] hover:bg-[#EAF6FA]">
          Back to Home
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {daftarNegara.map((negara) => {
          const tujuan = destinationLinks[negara.name];

          return (
            <article key={negara.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-44 items-center justify-center bg-[#EAF6FA] p-6">
                <img src={`https://flagcdn.com/w320/${negara.iso2.toLowerCase()}.png`} alt={`Flag of ${negara.name}`} className="max-h-32 max-w-full object-contain" />
              </div>

              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#079BB5]">Travel Destination</p>

                <h2 className="mt-2 text-xl font-extrabold text-[#111827]">{negara.name}</h2>

                <p className="mt-2 text-sm text-[#64748B]">Capital: {negara.capital || "Not available"}</p>

                <Link href={`/destinations/${tujuan.slug}`} className="mt-5 inline-block rounded-full bg-[#075675] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#079BB5]">
                  Explore Destination →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
