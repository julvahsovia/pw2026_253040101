import { notFound } from "next/navigation";

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/recipes/${id}`);

  if (!response.ok) {
    notFound();
  }

  const resep = await response.json();

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-4 text-3xl font-bold">{resep.name}</h1>

        <p className="mb-4 text-gray-600">Cuisine: {resep.cuisine}</p>

        <h2 className="mb-3 text-xl font-semibold">Ingredients</h2>

        <ul className="mb-6 list-disc space-y-2 pl-6">
          {resep.ingredients.map((bahan, index) => (
            <li key={index}>{bahan}</li>
          ))}
        </ul>

        <h2 className="mb-3 text-xl font-semibold">Instructions</h2>

        <ol className="list-decimal space-y-2 pl-6">
          {resep.instructions.map((langkah, index) => (
            <li key={index}>{langkah}</li>
          ))}
        </ol>
      </div>
    </main>
  );
}
