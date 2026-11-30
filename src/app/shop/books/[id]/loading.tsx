export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f5f9f4] text-[#10392c]">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="h-9 w-32 animate-pulse rounded-lg bg-emerald-50" />
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="min-h-80 animate-pulse rounded-2xl border border-emerald-100 bg-emerald-50 sm:min-h-[420px]" />
          <div className="space-y-4 py-4">
            <div className="h-6 w-24 animate-pulse rounded-full bg-emerald-50" />
            <div className="h-9 w-3/4 animate-pulse rounded-lg bg-emerald-50" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-emerald-50" />
            <div className="h-8 w-24 animate-pulse rounded bg-emerald-50" />
            <div className="h-24 animate-pulse rounded-lg bg-emerald-50" />
          </div>
        </div>
      </div>
    </div>
  );
}
