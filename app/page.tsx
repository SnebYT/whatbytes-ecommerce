export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">All Products</h1>
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-[#003366] text-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Filters</h2>
            <p className="text-sm text-gray-300">Filters will be implemented in the next step.</p>
          </div>
        </aside>
        <div className="flex-1">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex items-center justify-center min-h-[400px]">
            <p className="text-gray-500">Product grid will be implemented in the next step.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
