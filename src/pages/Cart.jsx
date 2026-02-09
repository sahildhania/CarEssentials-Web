import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, totalAmount } = useCart();

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center bg-white p-3 mb-2 rounded"
        >
          <span>{item.name}</span>
          <div className="flex items-center gap-2">
            <button onClick={() => decreaseQty(item.id)} className="px-2 bg-gray-300">-</button>
            <span>{item.qty}</span>
            <button onClick={() => increaseQty(item.id)} className="px-2 bg-gray-300">+</button>
          </div>
        </div>
      ))}

      <h3 className="mt-4 font-semibold">Total: ₹{totalAmount}</h3>
    </div>
  );
}
