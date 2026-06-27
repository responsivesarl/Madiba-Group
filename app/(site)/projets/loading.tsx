export default function ProjetsLoading() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      {/* PageHero skeleton */}
      <div className="h-64 lg:h-72 bg-navy/30" />

      <div className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filter tabs skeleton */}
          <div className="flex flex-wrap gap-3 mb-10">
            {[80, 96, 72, 88].map((w) => (
              <div key={w} className={`h-9 bg-gray-100 rounded`} style={{ width: w }} />
            ))}
          </div>

          {/* Grid skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden bg-gray-50">
                <div className="aspect-[4/3] bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                  <div className="h-5 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-2 bg-gray-100 rounded-full w-full mt-4" />
                  <div className="h-9 bg-gray-100 rounded w-full mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
