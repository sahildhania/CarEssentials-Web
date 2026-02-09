import { useNavigate } from "react-router-dom";
import { categories } from "../data/categories";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold mb-5 text-gray-800">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
        {categories.map((cat) => (
          <div
            key={cat.categoryId}
            onClick={() => navigate(`/category/${cat.categoryId}`)}
            className="
              cursor-pointer bg-white rounded-xl border
              shadow-sm hover:shadow-md transition-all
              relative overflow-hidden
              active:scale-[0.99]
            "
          >
            {/* LEFT ACCENT STRIP */}
            <div className="absolute left-0 top-0 h-full w-1 bg-blue-600"></div>

            <div className="p-4 sm:p-5 pl-5 sm:pl-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                
                {/* LEFT CONTENT */}
                <div className="flex items-start gap-3">
                  <div className="text-2xl sm:text-3xl">
                    {cat.icon}
                  </div>

                  <div>
                    <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                      {cat.categoryName}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1 leading-snug">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* RIGHT COUNT */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start">
                  <p className="text-xs text-gray-400 uppercase tracking-wide">
                    Items
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-800 sm:mt-1">
                    {cat.accessories.length}
                  </p>
                </div>
              </div>

              {/* FOOTER ACTION */}
              <div className="mt-3 text-sm text-blue-600 font-medium">
                View details →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
