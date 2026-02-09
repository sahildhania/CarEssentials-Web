import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded shadow hover:shadow-lg transition">
      <img
        src={product.image}
        className="h-40 w-full object-cover rounded-t"
      />
      <div className="p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="font-bold mt-1">₹{product.price}</p>
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
