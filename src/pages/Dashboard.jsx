import { useNavigate } from "react-router-dom";
import { categories } from "../data/categories";

export default function Dashboard() {
  const navigate = useNavigate();
  const totalItems = categories.reduce((sum, cat) => sum + cat.accessories.length, 0);

  return (
    <div className="w-full h-full min-h-[calc(100vh-4rem)]">
      <div className="w-full h-full px-4 sm:px-6 py-6 sm:py-8 overflow-y-auto">
        {/* HEADER */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Explore our {categories.length} categories with {totalItems} premium accessories
          </p>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
            <p className="text-gray-500 text-xs sm:text-sm font-medium">Categories</p>
            <p className="text-2xl sm:text-3xl font-bold text-blue-600 mt-2">{categories.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
            <p className="text-gray-500 text-xs sm:text-sm font-medium">Total Items</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-2">{totalItems}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 col-span-2 sm:col-span-1">
            <p className="text-gray-500 text-xs sm:text-sm font-medium">Status</p>
            <p className="text-2xl sm:text-3xl font-bold text-purple-600 mt-2">✓</p>
          </div>
        </div>

        {/* CATEGORIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.categoryId}
              onClick={() => navigate(`/category/${cat.categoryId}`)}
              className="cursor-pointer bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group active:scale-[0.98]"
            >
              {/* GRADIENT ACCENT TOP */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:h-2 transition-all" />
              
              {/* LEFT ACCENT STRIP */}
              <div className="absolute inset-y-0 left-0 w-1 bg-blue-600 group-hover:w-1.5 transition-all" />

              {/* CARD CONTENT */}
              <div className="p-5 sm:p-6">
                {/* TOP ROW */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3 flex-grow min-w-0">
                    <div className="text-3xl sm:text-4xl shrink-0 group-hover:scale-110 transition-transform">
                      {cat.icon}
                    </div>

                    <div className="min-w-0 flex-grow">
                      <h2 className="text-base sm:text-lg font-bold text-gray-900 break-words group-hover:text-blue-600 transition-colors">
                        {cat.categoryName}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  {/* COUNT BADGE */}
                  <div className="flex flex-col items-center justify-center bg-blue-50 rounded-lg px-3 py-2 shrink-0">
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
                      Items
                    </p>
                    <p className="text-xl sm:text-2xl font-bold text-blue-600 mt-1">
                      {cat.accessories.length}
                    </p>
                  </div>
                </div>

                {/* FOOTER ACTION */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-sm font-semibold text-blue-600 group-hover:text-blue-700 transition-all">
                  <span>View details</span>
                  <span className="ml-2">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}