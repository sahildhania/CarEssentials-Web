import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 hover:border-blue-300">
      {/* IMAGE CONTAINER */}
      <div className="relative overflow-hidden bg-gray-200 h-48 sm:h-56 w-full group">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* CONTENT CONTAINER */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        {/* CATEGORY BADGE */}
        <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full w-fit mb-2">
          {product.category}
        </span>

        {/* PRODUCT NAME */}
        <h3 className="font-semibold text-base sm:text-lg text-gray-800 line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* PRICE */}
        <p className="text-lg sm:text-xl font-bold text-blue-600 mb-4 mt-auto">
          ₹{product.price.toLocaleString('en-IN')}
        </p>

        {/* ADD TO CART BUTTON */}
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 sm:py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 active:scale-95 transition-all duration-200 font-medium text-sm sm:text-base shadow-sm hover:shadow-md"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
