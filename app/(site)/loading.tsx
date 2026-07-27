export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-40 sm:px-8">
      <div className="h-4 w-32 animate-pulse rounded bg-stone" />
      <div className="mt-6 h-12 w-2/3 animate-pulse rounded bg-stone" />
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[4/5] animate-pulse bg-stone" />
            <div className="mt-4 h-5 w-1/2 animate-pulse rounded bg-stone" />
            <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-stone" />
          </div>
        ))}
      </div>
    </div>
  );
}
