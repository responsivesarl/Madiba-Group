export default function ActualitesLoading() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      {/* PageHero skeleton */}
      <div className="h-64 lg:h-72 bg-navy/30" />

      <div className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[60, 96, 100, 112, 80].map((w, i) => (
              <div key={i} className="h-9 bg-gray-100 rounded" style={{ width: w }} />
            ))}
          </div>

          {/* Featured article skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-5 mb-10 overflow-hidden bg-gray-50">
            <div className="lg:col-span-3 aspect-[16/9] lg:aspect-auto bg-gray-200" />
            <div className="lg:col-span-2 p-8 space-y-4">
              <div className="h-3 bg-gray-200 rounded w-1/4" />
              <div className="h-7 bg-gray-200 rounded w-full" />
              <div className="h-5 bg-gray-100 rounded w-5/6" />
              <div className="h-3 bg-gray-100 rounded w-full" />
              <div className="h-3 bg-gray-100 rounded w-4/5" />
              <div className="h-4 bg-gray-200 rounded w-24 mt-4" />
            </div>
          </div>

          {/* Grid skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-gray-50 overflow-hidden">
                <div className="aspect-[16/9] bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-100 rounded w-1/4" />
                  <div className="h-5 bg-gray-200 rounded w-5/6" />
                  <div className="h-3 bg-gray-100 rounded w-full" />
                  <div className="h-3 bg-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-20 mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
