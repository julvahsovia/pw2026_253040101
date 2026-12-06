const dataAwal = [
  {
    id: 1,
    name: "France",
    capital: "Paris",
    continent: "Europe",
  },
  {
    id: 2,
    name: "Indonesia",
    capital: "Jakarta",
    continent: "Asia",
  },
  {
    id: 3,
    name: "Japan",
    capital: "Tokyo",
    continent: "Asia",
  },
  {
    id: 4,
    name: "Maldives",
    capital: "Male",
    continent: "Asia",
  },
  {
    id: 5,
    name: "United Arab Emirates",
    capital: "Abu Dhabi",
    continent: "Asia",
  },
];

if (!globalThis.destinationStore) {
  globalThis.destinationStore = [...dataAwal];
}

export function getAllDestinations() {
  return globalThis.destinationStore;
}

export function setAllDestinations(newDestinations) {
  globalThis.destinationStore = newDestinations;
}
