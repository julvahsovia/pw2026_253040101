import { getAllDestinations, setAllDestinations } from "@/lib/destinationStore";

export async function GET(request, { params }) {
  const { id } = await params;
  const destinationId = Number(id);

  if (!Number.isInteger(destinationId) || destinationId <= 0) {
    return Response.json({ success: false, message: "ID tidak valid" }, { status: 400 });
  }

  const destinations = getAllDestinations();
  const destination = destinations.find((item) => item.id === destinationId);

  if (!destination) {
    return Response.json({ success: false, message: "Destinasi tidak ditemukan" }, { status: 404 });
  }

  return Response.json({
    success: true,
    message: "Detail destinasi berhasil diambil",
    data: destination,
  });
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const destinationId = Number(id);

    if (!Number.isInteger(destinationId) || destinationId <= 0) {
      return Response.json({ success: false, message: "ID tidak valid" }, { status: 400 });
    }

    const body = await request.json();
    const { name, capital, continent } = body;

    const destinations = getAllDestinations();
    const destination = destinations.find((item) => item.id === destinationId);

    if (!destination) {
      return Response.json({ success: false, message: "Destinasi tidak ditemukan" }, { status: 404 });
    }

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      return Response.json({ success: false, message: "Nama destinasi tidak valid" }, { status: 400 });
    }

    if (capital !== undefined && (typeof capital !== "string" || !capital.trim())) {
      return Response.json({ success: false, message: "Ibu kota tidak valid" }, { status: 400 });
    }

    if (continent !== undefined && (typeof continent !== "string" || !continent.trim())) {
      return Response.json({ success: false, message: "Benua tidak valid" }, { status: 400 });
    }

    if (name !== undefined) destination.name = name.trim();
    if (capital !== undefined) destination.capital = capital.trim();
    if (continent !== undefined) destination.continent = continent.trim();

    return Response.json({
      success: true,
      message: "Destinasi berhasil diperbarui",
      data: destination,
    });
  } catch {
    return Response.json({ success: false, message: "Format JSON tidak valid" }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const destinationId = Number(id);

  if (!Number.isInteger(destinationId) || destinationId <= 0) {
    return Response.json({ success: false, message: "ID tidak valid" }, { status: 400 });
  }

  const destinations = getAllDestinations();
  const destination = destinations.find((item) => item.id === destinationId);

  if (!destination) {
    return Response.json({ success: false, message: "Destinasi tidak ditemukan" }, { status: 404 });
  }

  const updatedDestinations = destinations.filter((item) => item.id !== destinationId);

  setAllDestinations(updatedDestinations);

  return Response.json({
    success: true,
    message: "Destinasi berhasil dihapus",
    data: destination,
  });
}
