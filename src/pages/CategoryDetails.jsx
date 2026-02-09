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
    return <p>Category not found</p>;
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

  return (
    <div className="p-6">
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="mb-5 text-blue-600 hover:underline font-medium"
      >
        ← Back to Dashboard
      </button>

      {/* CATEGORY HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600
        text-white rounded-2xl p-6 mb-6 shadow">
        <div className="flex items-center gap-4">
          <div className="text-4xl">{category.icon}</div>
          <div>
            <h1 className="text-2xl font-bold">
              {category.categoryName}
            </h1>
            <p className="text-blue-100">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      {/* ACCESSORIES LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {category.accessories.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm border
            p-4 flex justify-between items-center"
          >
            <span className="font-medium">
              {item.name}
            </span>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decrease(item.id)}
                className="w-8 h-8 rounded-full bg-gray-200 font-bold"
              >
                –
              </button>

              <span className="w-6 text-center font-semibold">
                {itemCount[item.id] || 0}
              </span>

              <button
                onClick={() => increase(item.id)}
                className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
