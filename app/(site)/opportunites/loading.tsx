export default function OpportunitesLoading() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      {/* PageHero skeleton */}
      <div className="h-64 lg:h-72 bg-navy/30" />

      <div className="bg-cream py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filter bar skeleton */}
          <div className="bg-white p-4 mb-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-10 bg-gray-100 rounded" />
              ))}
            </div>
          </div>

          {/* Grid skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="bg-white overflow-hidden">
                <div className="aspect-[4/3] bg-gray-200" />
                <div className="p-4 space-y-2">
                  <div className="flex gap-2 mb-3">
                    <div className="h-5 bg-gray-100 rounded w-20" />
                    <div className="h-5 bg-gray-100 rounded w-20" />
                  </div>
                  <div className="h-5 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                  <div className="h-6 bg-gray-200 rounded w-2/3 mt-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
