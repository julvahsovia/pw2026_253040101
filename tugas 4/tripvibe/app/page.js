"use client";

import { useEffect, useState } from "react";

const destinations = [
  {
    id: 1,
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    category: "Beach Paradise",
    description: "Discover tropical beaches, beautiful temples, and unforgettable sunsets.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    types: ["Islands", "Culture"],
  },
  {
    id: 2,
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    category: "Romantic Escape",
    description: "Explore iconic white buildings overlooking the beautiful blue ocean.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
    types: ["Islands"],
  },
  {
    id: 3,
    slug: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Mountain Adventure",
    description: "Enjoy breathtaking mountains and peaceful natural landscapes.",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    types: ["Mountains"],
  },
  {
    id: 4,
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    category: "Cultural Journey",
    description: "Experience traditional temples, gardens, and beautiful streets.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
    types: ["Culture"],
  },
  {
    id: 5,
    slug: "paris",
    name: "Paris",
    country: "France",
    category: "City Escape",
    description: "Discover romantic streets, iconic architecture, and charming cafes.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900",
    types: ["City Escape", "Culture"],
  },
  {
    id: 6,
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    category: "Tropical Paradise",
    description: "Relax in crystal-clear waters and beautiful overwater villas.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900",
    types: ["Islands"],
  },
  {
    id: 7,
    slug: "raja-ampat",
    name: "Raja Ampat",
    country: "Indonesia",
    category: "Ocean Adventure",
    description: "Explore extraordinary islands and colorful underwater life.",
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=900",
    types: ["Islands"],
  },
  {
    id: 8,
    slug: "mount-fuji",
    name: "Mount Fuji",
    country: "Japan",
    category: "Nature Adventure",
    description: "Admire the iconic mountain and its peaceful surroundings.",
    image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=900",
    types: ["Mountains"],
  },
  {
    id: 9,
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    category: "Modern City",
    description: "Experience impressive skyscrapers and exciting city attractions.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900",
    types: ["City Escape"],
  },
  {
    id: 10,
    slug: "karimunjawa",
    name: "Karimunjawa",
    country: "Indonesia",
    category: "Hidden Paradise",
    description: "Discover peaceful islands, white sandy beaches, and clear blue waters.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900",
    types: ["Islands"],
  },
];

const categories = [
  { icon: "🏔️", name: "Mountains", detail: "Nature & adventure" },
  { icon: "🏙️", name: "City Escape", detail: "Urban discoveries" },
  { icon: "🏝️", name: "Islands", detail: "Tropical experiences" },
  { icon: "🏛️", name: "Culture", detail: "History & heritage" },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [apiDestinations, setApiDestinations] = useState([]);
  const [apiLoading, setApiLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const response = await fetch("/api/destinations");
        const result = await response.json();

        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Gagal mengambil data destinasi.");
        }

        const records = Array.isArray(result) ? result : result.data;
        setApiDestinations(Array.isArray(records) ? records : []);
      } catch (error) {
        setApiError(error.message || "Terjadi kesalahan saat mengambil data.");
      } finally {
        setApiLoading(false);
      }
    }

    fetchDestinations();
  }, []);

  const filteredDestinations = activeCategory === "All" ? destinations : destinations.filter((destination) => destination.types.includes(activeCategory));

  const chooseCategory = (category) => {
    setActiveCategory(category);
    document.getElementById("destinations")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F9F7] text-[#111827]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <a href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#075675] text-xl text-white">✦</span>
            <span className="text-2xl font-extrabold tracking-tight text-[#111827]">
              TripVibe<span className="text-[#079BB5]">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-9 text-sm font-semibold text-slate-500 md:flex">
            <a href="#" className="text-[#075675]">
              Home
            </a>
            <a href="#destinations" className="transition hover:text-[#079BB5]">
              Destinations
            </a>
            <a href="#experiences" className="transition hover:text-[#079BB5]">
              Experiences
            </a>
            <a href="#about" className="transition hover:text-[#079BB5]">
              About Us
            </a>
          </div>

          <a href="#destinations" className="rounded-full bg-[#075675] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#079BB5]">
            Explore Now ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-bold tracking-widest text-[#075675]">✦ YOUR WORLD, YOUR JOURNEY</p>

          <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-[#111827] md:text-7xl">
            The World Is
            <span className="block text-[#075675]">Yours to</span>
            <span className="block text-[#079BB5]">Explore.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#64748B] md:text-lg">From breathtaking mountains to vibrant cities and hidden natural wonders. Find inspiration for your next journey with TripVibe.</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#destinations" className="rounded-full bg-[#075675] px-8 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#079BB5]">
              Discover Places →
            </a>
            <a href="#experiences" className="rounded-full border border-slate-300 bg-white px-8 py-4 font-bold text-slate-700 transition hover:border-[#075675] hover:text-[#075675]">
              Explore Experiences
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-10 border-t border-slate-200 pt-8">
            <div>
              <p className="text-3xl font-extrabold text-[#075675]">10+</p>
              <p className="mt-1 text-sm text-[#64748B]">Destinations</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#075675]">5+</p>
              <p className="mt-1 text-sm text-[#64748B]">Countries</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#075675]">4</p>
              <p className="mt-1 text-sm text-[#64748B]">Travel Styles</p>
            </div>
          </div>
        </div>

        {/* HERO IMAGE COLLAGE */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative h-[480px] overflow-hidden rounded-[2rem] shadow-2xl md:h-[570px]">
            <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200" alt="Mountain landscape" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="text-xs font-bold tracking-[0.3em] text-cyan-200">FEATURED LANDSCAPE</p>
              <h2 className="mt-2 text-3xl font-extrabold">Beyond the Ordinary.</h2>
              <p className="mt-2 text-sm text-slate-200">Discover something extraordinary.</p>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-5 hidden w-40 overflow-hidden rounded-2xl border-4 border-[#F8F9F7] shadow-xl md:block">
            <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500" alt="Modern city" className="h-32 w-full object-cover" />
          </div>

          <div className="absolute -right-5 top-12 hidden w-36 overflow-hidden rounded-2xl border-4 border-[#F8F9F7] shadow-xl md:block">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500" alt="Ocean landscape" className="h-32 w-full object-cover" />
          </div>

          <div className="absolute -top-5 left-8 rounded-2xl border border-white bg-white px-5 py-3 shadow-xl">
            <p className="text-xs font-bold text-slate-400">TRAVEL MORE</p>
            <p className="text-sm font-extrabold text-[#075675]">Live the Journey ✦</p>
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.3em] text-[#079BB5]">FIND YOUR STYLE</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111827] md:text-4xl">Explore Different Experiences</h2>
            <p className="mx-auto mt-4 max-w-xl text-[#64748B]">Every destination has a story. Find the kind of journey that inspires you.</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: "Mountains",
                detail: "Nature & adventure",
                image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
              },
              {
                name: "City Escape",
                detail: "Urban discoveries",
                image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
              },
              {
                name: "Islands",
                detail: "Tropical experiences",
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
              },
              {
                name: "Culture",
                detail: "History & heritage",
                image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
              },
            ].map((category) => (
              <button
                key={category.name}
                onClick={() => chooseCategory(category.name)}
                className={`group overflow-hidden rounded-3xl border text-left transition duration-300 hover:-translate-y-2 hover:shadow-xl ${activeCategory === category.name ? "border-[#079BB5] shadow-lg" : "border-slate-100"}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={category.image} alt={category.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="bg-[#F8F9F7] p-6">
                  <h3 className="text-xl font-extrabold text-[#111827]">{category.name}</h3>
                  <p className="mt-2 text-sm text-[#64748B]">{category.detail}</p>
                  <p className="mt-4 text-sm font-bold text-[#075675]">Explore category →</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#F8F9F7] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:px-10">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#079BB5]">ABOUT TRIPVIBE</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight text-[#111827] md:text-5xl">
              More Than Places,
              <span className="block text-[#075675]">It's About Experiences.</span>
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[#64748B]">
              TripVibe is your travel inspiration companion. Discover destinations across the world, from peaceful natural landscapes and cultural cities to extraordinary island escapes. Your next story begins with a journey.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-2xl bg-white px-6 py-4 shadow-sm">
                <p className="text-2xl font-extrabold text-[#075675]">10+</p>
                <p className="mt-1 text-sm text-[#64748B]">Destinations</p>
              </div>
              <div className="rounded-2xl bg-white px-6 py-4 shadow-sm">
                <p className="text-2xl font-extrabold text-[#075675]">5+</p>
                <p className="mt-1 text-sm text-[#64748B]">Countries</p>
              </div>
              <div className="rounded-2xl bg-white px-6 py-4 shadow-sm">
                <p className="text-2xl font-extrabold text-[#075675]">4</p>
                <p className="mt-1 text-sm text-[#64748B]">Travel Styles</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200" alt="Beautiful mountain lake travel landscape" className="h-[380px] w-full object-cover transition duration-700 hover:scale-105 md:h-[480px]" />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-lg md:-left-8">
              <p className="text-xs font-semibold tracking-widest text-[#079BB5]">YOUR NEXT ADVENTURE</p>
              <p className="mt-2 text-lg font-extrabold text-[#075675]">Start Exploring ✦</p>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-[#079BB5]">HANDPICKED PLACES</p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#111827] md:text-4xl">Explore Destinations</h2>
              <p className="mt-3 text-[#64748B]">A world of beautiful places waiting to be discovered.</p>
            </div>
            <span className="rounded-full bg-[#EAF6FA] px-5 py-3 text-sm font-bold text-[#075675]">{filteredDestinations.length} Places to Explore</span>
          </div>

          {/* FILTER BUTTONS */}
          <div className="mb-8 flex flex-wrap gap-3">
            <button onClick={() => setActiveCategory("All")} className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${activeCategory === "All" ? "bg-[#075675] text-white" : "bg-[#EAF6FA] text-[#075675] hover:bg-sky-100"}`}>
              All Destinations
            </button>

            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${activeCategory === category.name ? "bg-[#075675] text-white" : "bg-[#EAF6FA] text-[#075675] hover:bg-sky-100"}`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* DATA DESTINASI DARI API INTERNAL */}
          <div className="mb-10 rounded-3xl border border-sky-100 bg-[#F8F9F7] p-6 md:p-8">
            <div className="mb-5">
              <p className="text-xs font-bold tracking-[0.2em] text-[#079BB5]">TRIPVIBE API</p>
              <h3 className="mt-2 text-xl font-extrabold text-[#111827]">Destination Country Data</h3>
              <p className="mt-2 text-sm text-[#64748B]">Data negara dan ibu kota yang dimuat langsung dari API TripVibe.</p>
            </div>

            {apiLoading && <p className="text-sm text-[#64748B]">Loading destination data...</p>}

            {!apiLoading && apiError && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{apiError}</p>}

            {!apiLoading && !apiError && apiDestinations.length === 0 && <p className="text-sm text-[#64748B]">Belum ada data destinasi dari API.</p>}

            {!apiLoading && !apiError && apiDestinations.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {apiDestinations.map((destination) => (
                  <div key={destination.id} className="rounded-2xl border border-slate-100 bg-white p-4">
                    <p className="font-bold text-[#075675]">{destination.name}</p>
                    <p className="mt-1 text-sm text-[#64748B]">Ibu kota: {destination.capital}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-400">{destination.continent}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* DESTINATION CARDS */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((destination) => (
              <article key={destination.id} className="group overflow-hidden rounded-3xl border border-slate-100 bg-[#F8F9F7] transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative overflow-hidden">
                  <img src={destination.image} alt={destination.name} className="h-64 w-full object-cover transition duration-500 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#075675] shadow">{destination.category}</span>
                </div>

                <div className="p-6">
                  <p className="text-sm font-medium text-slate-400">{destination.country}</p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#111827]">{destination.name}</h3>
                  <p className="mt-4 min-h-[72px] text-sm leading-7 text-[#64748B]">{destination.description}</p>
                  <a href={`/destinations/${destination.slug}`} className="mt-5 inline-flex items-center gap-2 font-bold text-[#075675] transition hover:gap-4 hover:text-[#079BB5]">
                    Discover More →
                  </a>
                </div>
              </article>
            ))}
          </div>

          {filteredDestinations.length === 0 && <p className="py-12 text-center text-[#64748B]">No destinations found.</p>}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#EAF6FA] px-6 py-24 text-center">
        <p className="text-xs font-extrabold tracking-[0.3em] text-[#079BB5]">YOUR NEXT STORY STARTS HERE</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold text-[#111827] md:text-6xl">Make Every Journey Count.</h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 text-[#64748B]">Discover new places, embrace new experiences, and let the world inspire your next adventure.</p>
        <a href="#destinations" className="mt-9 inline-block rounded-full bg-[#075675] px-9 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#079BB5]">
          Start Exploring →
        </a>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-[#F8F9F7] px-6 pb-8 pt-14 text-[#111827]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h2 className="text-3xl font-extrabold">
                TripVibe<span className="text-[#079BB5]">.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-[#64748B]">Discover beautiful destinations, explore new experiences, and find inspiration for your next unforgettable journey.</p>
            </div>

            <div>
              <h3 className="mb-5 text-sm font-extrabold tracking-wider text-[#075675]">QUICK LINKS</h3>
              <div className="flex flex-col gap-3 text-sm text-[#64748B]">
                <a href="#" className="transition hover:text-[#079BB5]">
                  Home
                </a>
                <a href="#destinations" className="transition hover:text-[#079BB5]">
                  Destinations
                </a>
                <a href="#experiences" className="transition hover:text-[#079BB5]">
                  Experiences
                </a>
                <a href="#about" className="transition hover:text-[#079BB5]">
                  About Us
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-sm font-extrabold tracking-wider text-[#075675]">EXPLORE THE WORLD</h3>
              <p className="text-sm leading-7 text-[#64748B]">Your journey begins with inspiration. Discover the world and make every moment meaningful with TripVibe.</p>
              <a href="#destinations" className="mt-5 inline-block rounded-full bg-[#075675] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#079BB5]">
                Start Exploring →
              </a>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-7 text-center">
            <p className="text-xs text-[#64748B]">© 2026 TripVibe. All rights reserved.</p>
            <p className="mt-2 text-xs text-[#94A3B8]">Discover the world. Experience every moment.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
