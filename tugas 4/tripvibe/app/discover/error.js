"use client";

export default function Error({ error, reset }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9F7] px-6">
      <div className="max-w-md text-center">
        <h2 className="text-3xl font-extrabold text-[#111827]">Oops! Something went wrong.</h2>

        <p className="mt-4 text-slate-500">We couldn't load the travel stories. Please try again.</p>

        <button onClick={() => reset()} className="mt-6 rounded-full bg-[#075675] px-6 py-3 font-semibold text-white hover:bg-[#079BB5]">
          Try Again
        </button>
      </div>
    </div>
  );
}
