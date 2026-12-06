const stories = [
  {
    id: 1,
    location: "BALI, INDONESIA",
    title: "The Beauty of Bali's Tropical Paradise",
    description: "Discover beautiful beaches, traditional temples, green rice terraces, and unforgettable sunsets on the island of Bali.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    latitude: -8.4095,
    longitude: 115.1889,
  },
  {
    id: 2,
    location: "SANTORINI, GREECE",
    title: "A Romantic Escape to Santorini",
    description: "Explore charming white buildings, blue-domed churches, and breathtaking ocean views in this beautiful Greek island.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
    latitude: 36.3932,
    longitude: 25.4615,
  },
  {
    id: 3,
    location: "SWITZERLAND",
    title: "Finding Peace in the Swiss Alps",
    description: "Experience majestic mountains, peaceful lakes, fresh air, and stunning natural landscapes in the heart of Switzerland.",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    latitude: 46.0207,
    longitude: 7.7491,
  },
  {
    id: 4,
    location: "KYOTO, JAPAN",
    title: "Discover the Timeless Beauty of Kyoto",
    description: "Walk through traditional streets, visit historic temples, and enjoy the peaceful atmosphere of Japanese culture.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
    latitude: 35.0116,
    longitude: 135.7681,
  },
  {
    id: 5,
    location: "MALDIVES",
    title: "A Dream Vacation in the Maldives",
    description: "Enjoy crystal-clear waters, beautiful tropical islands, colorful marine life, and relaxing moments by the ocean.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900",
    latitude: 4.1755,
    longitude: 73.5093,
  },
  {
    id: 6,
    location: "RAJA AMPAT, INDONESIA",
    title: "Exploring the Hidden Paradise of Raja Ampat",
    description: "Discover spectacular islands, turquoise seas, incredible coral reefs, and one of the world's most beautiful marine destinations.",
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=900",
    latitude: -0.4333,
    longitude: 130.8167,
  },
];

function getWeatherDescription(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";
  if ([71, 73, 75, 77].includes(code)) return "Snowy";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([85, 86].includes(code)) return "Snow showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Weather unavailable";
}

export default async function DiscoverPage() {
  // Mengambil data cuaca dari API publik secara bersamaan
  const discoverStories = await Promise.all(
    stories.map(async (story) => {
      const url = new URL("https://api.open-meteo.com/v1/forecast");

      url.search = new URLSearchParams({
        latitude: String(story.latitude),
        longitude: String(story.longitude),
        current: "temperature_2m,weather_code,wind_speed_10m",
        timezone: "auto",
      }).toString();

      const res = await fetch(url, { cache: "no-store" });

      if (!res.ok) {
        throw new Error("Gagal mengambil data cuaca dari Open-Meteo.");
      }

      const weather = await res.json();

      return {
        ...story,
        weather: weather.current,
      };
    }),
  );

  return (
    <main className="min-h-screen bg-[#F8F9F7] px-5 py-16 sm:px-8 lg:px-12">
      <section className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-bold tracking-[0.2em] text-[#079BB5]">EXPLORE MORE</p>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">Discover New Stories</h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#64748B]">Explore interesting stories and travel inspiration from around the world.</p>

          <p className="mt-3 text-xs font-semibold text-[#079BB5]">Live destination weather powered by Open-Meteo</p>
        </div>

        {/* STORY CARDS */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {discoverStories.map((story) => (
            <article key={story.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              {/* IMAGE */}
              <div className="h-56 overflow-hidden">
                <img src={story.image} alt={story.location} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>

              {/* CONTENT */}
              <div className="flex h-full flex-col p-6">
                <span className="mb-4 text-sm font-bold tracking-wide text-[#079BB5]">STORY {String(story.id).padStart(2, "0")}</span>

                <p className="mb-3 text-xs font-bold tracking-wider text-[#64748B]">{story.location}</p>

                <h2 className="mb-4 text-xl font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#075675]">{story.title}</h2>

                <p className="text-sm leading-7 text-[#64748B]">{story.description}</p>

                {/* LIVE WEATHER FROM API */}
                <div className="mt-5 rounded-xl bg-[#EAF6FA] p-4">
                  <p className="text-xs font-bold tracking-wider text-[#075675]">CURRENT WEATHER</p>

                  <div className="mt-2 flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-extrabold text-[#111827]">{Math.round(story.weather.temperature_2m)}°C</p>
                      <p className="mt-1 text-sm font-semibold text-[#075675]">{getWeatherDescription(story.weather.weather_code)}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-[#64748B]">Wind speed</p>
                      <p className="text-sm font-bold text-[#111827]">{story.weather.wind_speed_10m} km/h</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="text-sm font-semibold text-[#075675]">Travel Inspiration</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-14 rounded-2xl bg-[#EAF6FA] px-6 py-8 text-center sm:px-10">
          <h2 className="text-xl font-bold text-[#111827]">Your Next Journey Starts Here</h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#64748B]">Find inspiration, discover new stories, and start planning your next unforgettable adventure with TripVibe.</p>
        </div>

        <p className="mt-6 text-center text-xs text-[#94A3B8]">Weather data provided by Open-Meteo.</p>
      </section>
    </main>
  );
}
