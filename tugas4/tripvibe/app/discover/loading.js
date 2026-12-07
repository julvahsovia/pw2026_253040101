export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9F7]">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#DCECEF] border-t-[#079BB5]" />
        <p className="mt-5 text-lg font-semibold text-[#075675]">Loading your travel stories...</p>
        <p className="mt-2 text-sm text-slate-500">Please wait a moment.</p>
      </div>
    </div>
  );
}
