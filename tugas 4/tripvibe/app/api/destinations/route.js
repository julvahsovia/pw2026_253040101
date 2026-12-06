import { getAllDestinations } from "@/lib/destinationStore";

// GET: Mengambil seluruh data destinasi
export async function GET() {
  return Response.json({
    success: true,
    message: "Data destinasi berhasil diambil",
    data: getAllDestinations(),
  });
}

// POST: Menambahkan destinasi baru
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, capital, continent } = body;

    if (typeof name !== "string" || !name.trim() || typeof capital !== "string" || !capital.trim() || typeof continent !== "string" || !continent.trim()) {
      return Response.json(
        {
          success: false,
          message: "Nama, ibu kota, dan benua wajib diisi",
        },
        { status: 400 },
      );
    }

    const destinations = getAllDestinations();

    const newDestination = {
      id: Math.max(0, ...destinations.map((item) => item.id)) + 1,
      name: name.trim(),
      capital: capital.trim(),
      continent: continent.trim(),
    };

    destinations.push(newDestination);

    return Response.json(
      {
        success: true,
        message: "Destinasi berhasil ditambahkan",
        data: newDestination,
      },
      { status: 201 },
    );
  } catch {
    return Response.json(
      {
        success: false,
        message: "Format JSON tidak valid",
      },
      { status: 400 },
    );
  }
}
