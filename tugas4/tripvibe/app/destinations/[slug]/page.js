import { notFound } from "next/navigation";

export const instant = false;
const destinations = [
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    description: "Discover tropical beaches, beautiful temples, rice terraces, and unforgettable sunsets.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",

    places: [
      ["Tanah Lot", "https://commons.wikimedia.org/wiki/Special:FilePath/Tanah%20Lot%20Temple%2C%20Bali%2C%20Indonesia.jpg?width=900"],
      ["Pura Luhur Uluwatu", "https://commons.wikimedia.org/wiki/Special:FilePath/Bali%20Uluwatu%20Temple.jpg?width=900"],
      ["Tegallalang Rice Terrace", "https://commons.wikimedia.org/wiki/Special:FilePath/Tegallalang%20Rice%20Terraces%20Bali.jpg?width=900"],
      ["Pantai Kuta", "https://commons.wikimedia.org/wiki/Special:FilePath/Kuta%20Beach%20Bali.jpg?width=900"],
      ["Pantai Pandawa", "https://commons.wikimedia.org/wiki/Special:FilePath/Pandawabeach.jpg?width=900"],
      ["Pura Ulun Danu Beratan", "https://commons.wikimedia.org/wiki/Special:FilePath/Ulun%20Danu%20Beratan%20Temple.jpg?width=900"],
      ["Ubud Monkey Forest", "https://commons.wikimedia.org/wiki/Special:FilePath/Monkey%20Forest%20Ubud%20-%20Bali.jpg?width=900"],
      ["Pantai Melasti", "https://commons.wikimedia.org/wiki/Special:FilePath/Melasti%20Beach.jpg?width=900"],
    ],
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    description: "Explore beautiful white villages, blue domes, and spectacular Mediterranean views.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200",

    places: [
      ["Oia Village", "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900"],

      ["Fira Town", "https://commons.wikimedia.org/wiki/Special:FilePath/Fira%20town.jpg?width=900"],

      ["Red Beach", "https://commons.wikimedia.org/wiki/Special:FilePath/Red%20Beach%2C%20Santorini.jpg?width=900"],

      ["Perissa Beach", "https://commons.wikimedia.org/wiki/Special:FilePath/Beach%20-%20Perissa%20-%20Santorini%20-%20Greece%20-%2001.jpg?width=900"],

      ["Imerovigli", "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900"],

      ["Akrotiri Archaeological Site", "https://commons.wikimedia.org/wiki/Special:FilePath/Akrotiri%20Archeological%20Excavation%2001.jpg?width=900"],

      ["Pyrgos Village", "https://commons.wikimedia.org/wiki/Special:FilePath/Village%20of%20Pyrgos.jpg?width=900"],

      ["Amoudi Bay", "https://commons.wikimedia.org/wiki/Special:FilePath/Ammoudi%20Bay.jpg?width=900"],
    ],
  },
  {
    slug: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    description: "Enjoy breathtaking mountain scenery, alpine villages, and unforgettable outdoor adventures.",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200",

    places: [
      ["Matterhorn", "https://commons.wikimedia.org/wiki/Special:FilePath/Matterhorn.jpg?width=900"],

      ["Jungfraujoch", "https://commons.wikimedia.org/wiki/Special:FilePath/View%20from%20the%20Jungfraujoch.jpg?width=900"],

      ["Lauterbrunnen Valley", "https://commons.wikimedia.org/wiki/Special:FilePath/Lauterbrunnen-Valley.jpg?width=900"],

      ["Grindelwald", "https://commons.wikimedia.org/wiki/Special:FilePath/Grindelwald%2C%20Switzerland.jpg?width=900"],

      ["Lake Oeschinen", "https://commons.wikimedia.org/wiki/Special:FilePath/Oeschinensee%20lake.jpg?width=900"],

      ["Mount Titlis", "https://commons.wikimedia.org/wiki/Special:FilePath/Mount%20Titlis.jpg?width=900"],

      ["Zermatt Village", "https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20the%20Matterhorn%20from%20Zermatt%20village.jpg?width=900"],

      ["Lake Brienz", "https://commons.wikimedia.org/wiki/Special:FilePath/Lake%20Brienz.jpg?width=900"],
    ],
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    description: "Experience traditional temples, peaceful gardens, and beautiful Japanese streets.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200",

    places: [
      ["Fushimi Inari Taisha", "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=900"],

      ["Arashiyama Bamboo Grove", "https://commons.wikimedia.org/wiki/Special:FilePath/Arashiyama%20Bamboo%20Grove.jpg?width=900"],

      ["Kinkaku-ji", "https://commons.wikimedia.org/wiki/Special:FilePath/Kinkaku-ji%2C%20Ky%C5%8Dto.jpg?width=900"],

      ["Kiyomizu-dera", "https://commons.wikimedia.org/wiki/Special:FilePath/Kiyomizu%20Temple%20in%20Kyoto.jpg?width=900"],

      ["Gion District", "https://commons.wikimedia.org/wiki/Special:FilePath/Street%20in%20Gion%2C%20Kyoto%2C%202024.jpg?width=900"],

      ["Nishiki Market", "https://images.unsplash.com/photo-1554797589-7241bb691973?w=900"],

      ["Philosopher's Path", "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Philosopher%27s%20Walk%20in%20Kyoto.jpg?width=900"],

      ["Nijo Castle", "https://commons.wikimedia.org/wiki/Special:FilePath/Nijo%20Castle%2C%20Kyoto.jpg?width=900"],
    ],
  },
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    description: "Discover romantic streets, iconic architecture, museums, and charming cafes.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",

    places: [
      ["Eiffel Tower", "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900"],

      ["Louvre Museum", "https://commons.wikimedia.org/wiki/Special:FilePath/Museum%20of%20the%20Louvre%2C%20Paris%2C%20exterior.jpg?width=900"],

      ["Arc de Triomphe", "https://commons.wikimedia.org/wiki/Special:FilePath/Arc%20de%20Triomphe%20in%20Paris.jpg?width=900"],

      ["Notre-Dame Cathedral", "https://commons.wikimedia.org/wiki/Special:FilePath/Notre%20dame%20cathedral%2C%20Paris.jpg?width=900"],

      ["Montmartre", "https://commons.wikimedia.org/wiki/Special:FilePath/Paris%2C%20Sacr%C3%A9%20Coeur%2C%20Au%C3%9Fenansicht%20%283%29.jpg?width=900"],

      ["Palace of Versailles", "https://commons.wikimedia.org/wiki/Special:FilePath/Gardens%20at%20the%20Palace%20of%20Versailles.jpg?width=900"],

      ["Luxembourg Gardens", "https://commons.wikimedia.org/wiki/Special:FilePath/Luxembourg%20Gardens%2C%20Paris.jpg?width=900"],

      ["Seine River", "https://commons.wikimedia.org/wiki/Special:FilePath/Seine%20River%2C%20Paris.jpg?width=900"],
    ],
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    description: "Relax in crystal-clear waters, tropical islands, and beautiful ocean surroundings.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200",

    places: [
      ["Maafushi Island", "https://commons.wikimedia.org/wiki/Special:FilePath/Maafushi%20island.jpg?width=900"],

      ["Biyadhoo Island", "https://commons.wikimedia.org/wiki/Special:FilePath/Biyadhoo-Maldives.jpg?width=900"],

      ["Banana Reef", "https://commons.wikimedia.org/wiki/Special:FilePath/Banana%20Reef.jpg?width=900"],

      ["Hulhumale Beach", "https://commons.wikimedia.org/wiki/Special:FilePath/Maldives%20beach.jpg?width=900"],

      ["Vaadhoo Island", "https://commons.wikimedia.org/wiki/Special:FilePath/Vaadhoo.jpg?width=900"],
      ["Fulidhoo Island", "https://images.pexels.com/photos/3855951/pexels-photo-3855951.jpeg?auto=compress&dpr=1&h=750&w=1260"],
      ["Alimatha Island", "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900"],
      ["Male City", "https://commons.wikimedia.org/wiki/Special:FilePath/Male%20city.jpg?width=900"],
    ],
  },
  {
    slug: "raja-ampat",
    name: "Raja Ampat",
    country: "Indonesia",
    description: "Explore extraordinary islands, turquoise lagoons, and colorful underwater life.",
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200",

    places: [
      ["Piaynemo", "https://commons.wikimedia.org/wiki/Special:FilePath/Piaynemo%20Raja%20Ampat.jpg?width=900"],

      ["Wayag Islands", "https://commons.wikimedia.org/wiki/Special:FilePath/Wayag%20Island.jpg?width=900"],

      ["Arborek Village", "https://commons.wikimedia.org/wiki/Special:FilePath/Kampung%20Arborek.jpg?width=900"],

      ["Pasir Timbul", "https://commons.wikimedia.org/wiki/Special:FilePath/Pasir%20timbul%20raja%20ampat.jpg?width=900"],

      ["Friwen Island", "https://commons.wikimedia.org/wiki/Special:FilePath/Corals%20near%20Pulau%20Friwen%2C%20Raja%20Ampat.jpg?width=900"],

      ["Misool", "https://commons.wikimedia.org/wiki/Special:FilePath/Misool.jpg?width=900"],

      ["Manta Sandy", "https://commons.wikimedia.org/wiki/Special:FilePath/Manta%20ray.jpg?width=900"],

      ["Kabui Bay", "https://commons.wikimedia.org/wiki/Special:FilePath/Kabui%20Bay%20-%20Gam%20Island%20view%20-%20Raja%20Ampat.jpg?width=900"],
    ],
  },
  {
    slug: "mount-fuji",
    name: "Mount Fuji",
    country: "Japan",
    description: "Admire the iconic mountain, peaceful lakes, and beautiful natural surroundings.",
    image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=1200",

    places: [
      ["Chureito Pagoda", "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=900"],

      ["Lake Kawaguchiko", "https://commons.wikimedia.org/wiki/Special:FilePath/Mt%20Fuji%20At%20Lake%20Kawaguchi%20%28109762227%29.jpeg?width=900"],

      ["Oshino Hakkai", "https://commons.wikimedia.org/wiki/Special:FilePath/Oshino-Hakkai-Nakaike.jpg?width=900"],

      ["Fuji Subaru Line 5th Station", "https://commons.wikimedia.org/wiki/Special:FilePath/Mount%20fuji%205th%20station.jpg?width=900"],

      ["Aokigahara Forest", "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"],

      ["Lake Yamanakako", "https://commons.wikimedia.org/wiki/Special:FilePath/Lake%20Yamanaka%20and%20Mount%20Fuji.JPG?width=900"],

      ["Oishi Park", "https://commons.wikimedia.org/wiki/Special:FilePath/Mount%20Fuji%20from%20Oishi%20Park.jpg?width=900"],

      ["Arakurayama Sengen Park", "https://commons.wikimedia.org/wiki/Special:FilePath/Arakurayama%20Sengen%20Park%2001.jpg?width=900"],
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    description: "Experience impressive skyscrapers, modern attractions, and desert adventures.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200",

    places: [
      ["Burj Khalifa", "https://images.unsplash.com/photo-1546412414-272690cb5cb3?w=900"],
      ["Palm Jumeirah", "https://images.pexels.com/photos/36134146/pexels-photo-36134146.jpeg?auto=compress&cs=tinysrgb&w=900"],
      ["Dubai Marina", "https://images.unsplash.com/photo-1723642502508-f4e01cc325d5?w=900"],
      ["Dubai Frame", "https://commons.wikimedia.org/wiki/Special:FilePath/190410_Dubai_Frame.jpg?width=900"],
      ["Museum of the Future", "https://images.unsplash.com/photo-1667592441284-b590021411e3?w=900"],
      ["Dubai Miracle Garden", "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"],
      ["Dubai Desert Conservation Reserve", "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900"],
      ["Jumeirah Beach", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900"],
    ],
  },
  {
    slug: "karimunjawa",
    name: "Karimunjawa",
    country: "Indonesia",
    description: "Discover peaceful islands, white sandy beaches, and clear blue waters.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200",

    places: [
      ["Pantai Tanjung Gelam", "https://commons.wikimedia.org/wiki/Special:FilePath/Pantai%20tanjung%20gelam%20Taman%20Nasional%20Karimunjawa.jpg?width=900"],
      ["Pantai Bobby", "https://commons.wikimedia.org/wiki/Special:FilePath/Karimunjawa%20beach.jpg?width=900"],
      ["Pantai Barakuda", "https://commons.wikimedia.org/wiki/Special:FilePath/Barakuda%20Beach%201%20Karimun%20Jawa.JPG?width=900"],
      ["Pantai Annora", "https://commons.wikimedia.org/wiki/Special:FilePath/Karimun%20Jawa%20Beach.jpg?width=900"],
      ["Pantai Batu Topeng", "https://commons.wikimedia.org/wiki/Special:FilePath/Pantai%20di%20Pulau%20Ujung%20Gelam.jpg?width=900"],
      ["Pantai Nirwana", "https://commons.wikimedia.org/wiki/Special:FilePath/Nirwana%20Beach%20Karimun%20Jawa%201.JPG?width=900"],
      ["Pantai Legon Lele", "https://commons.wikimedia.org/wiki/Special:FilePath/Legon%20Lele%20Beach%20Karimun%20Jawa%201.JPG?width=900"],
      ["Pantai Sunset", "https://commons.wikimedia.org/wiki/Special:FilePath/Sunset%20Pantai%20Ujung%20Gelam%20Karimunjawa.jpg?width=900"],
    ],
  },
];

export default async function DestinationDetail({ params }) {
  const { slug } = await params;

  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F8F9F7] text-[#111827]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-extrabold tracking-tight text-[#111827]">
            TripVibe<span className="text-[#079BB5]">.</span>
          </a>

          <a href="/" className="rounded-full bg-[#075675] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#079BB5]">
            ← Back to Home
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[480px] overflow-hidden">
        <img src={destination.image} alt={destination.name} className="absolute inset-0 h-full w-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/25 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 md:px-10">
          <p className="mb-4 text-sm font-bold tracking-[0.3em] text-[#67E8F9]">EXPLORE DESTINATION</p>

          <h1 className="text-5xl font-extrabold text-white md:text-7xl">{destination.name}</h1>

          <p className="mt-4 text-lg font-medium text-slate-200">{destination.country}</p>

          <p className="mt-3 max-w-xl leading-8 text-slate-200">{destination.description}</p>
        </div>
      </section>

      {/* POPULAR PLACES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-12">
          <p className="text-xs font-extrabold tracking-[0.3em] text-[#079BB5]">DISCOVER THE DESTINATION</p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] md:text-4xl">Popular Places in {destination.name}</h2>

          <p className="mt-4 max-w-xl leading-8 text-[#64748B]">Explore beautiful places and discover unforgettable experiences in {destination.name}.</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destination.places.map(([place, image], index) => (
            <article key={place} className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-64 overflow-hidden">
                <img src={image} alt={place} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-[#075675] shadow-md">PLACE {String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold text-[#111827] transition group-hover:text-[#075675]">{place}</h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B]">Discover the beauty and unique experience of {place}.</p>

                <div className="mt-5 h-1 w-12 rounded-full bg-[#079BB5] transition-all duration-300 group-hover:w-20" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-[#F8F9F7] px-6 py-12 text-center text-[#111827]">
        <h2 className="text-3xl font-extrabold">
          TripVibe<span className="text-[#079BB5]">.</span>
        </h2>

        <p className="mt-3 text-sm text-[#64748B]">Discover the world. Experience every moment.</p>

        <div className="mx-auto my-8 max-w-5xl border-t border-slate-200" />

        <p className="text-xs text-[#64748B]">© 2026 TripVibe. All rights reserved.</p>
      </footer>
    </main>
  );
}
