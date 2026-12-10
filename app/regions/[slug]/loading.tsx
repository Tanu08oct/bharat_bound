export default function StatePageLoading() {
  return (
    <div className="min-h-screen bg-canvas">
      <div className="h-[520px] w-full animate-pulse bg-mist" />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-mist" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-mist" />
          ))}
        </div>
      </div>
    </div>
  );
}