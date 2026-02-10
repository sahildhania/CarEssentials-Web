import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { categories } from "../data/categories";

export default function CategoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const category = categories.find(
    (c) => c.categoryId === Number(id)
  );

  const [itemCount, setItemCount] = useState({});

  if (!category) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
        <p className="text-center text-gray-500 text-lg">Category not found</p>
      </div>
    );
  }

  const increase = (itemId) => {
    setItemCount((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const decrease = (itemId) => {
    setItemCount((prev) => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0),
    }));
  };

  const totalItems = Object.values(itemCount).reduce((sum, count) => sum + count, 0);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm sm:text-base transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span>
        <span className="ml-2">Back to Dashboard</span>
      </button>

      {/* CATEGORY HEADER */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600  text-white rounded-2xl p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 shadow-lg overflow-hidden relative">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 relative z-10">
          <div className="text-5xl sm:text-6xl shrink-0">{category.icon}</div>
          <div className="flex-grow min-w-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 break-words">
              {category.categoryName}
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed break-words">
              {category.description}
            </p>
            <div className="mt-4 inline-block bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold">
              {category.accessories.length} Items
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      {totalItems > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-6 flex justify-between items-center">
          <span className="text-sm sm:text-base text-blue-900 font-medium">Selected Items:</span>
          <span className="text-xl sm:text-2xl font-bold text-blue-600">{totalItems}</span>
        </div>
      )}

      {/* ACCESSORIES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {category.accessories.map((item) => {
          const count = itemCount[item.id] || 0;
          return (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-4 sm:p-5 flex flex-col gap-3"
            >
              <div className="flex-grow">
                <h3 className="font-semibold text-base sm:text-lg text-gray-800 break-words">
                  {item.name}
                </h3>
              </div>

              {/* QUANTITY CONTROLS */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="text-sm text-gray-500">Quantity:</span>
                <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1.5">
                  <button
                    onClick={() => decrease(item.id)}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold transition-colors text-sm"
                    title="Decrease quantity"
                  >
                    −
                  </button>

                  <span className="w-6 text-center font-semibold text-gray-800 text-sm">
                    {count}
                  </span>

                  <button
                    onClick={() => increase(item.id)}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors text-sm"
                    title="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* STATUS INDICATOR */}
              {count > 0 && (
                <div className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded text-center">
                  ✓ Added to selection
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
