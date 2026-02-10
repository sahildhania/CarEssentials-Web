import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, totalAmount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
        <div className="flex flex-col items-center justify-center min-h-[400px] bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <div className="text-5xl mb-4">🛒</div>
          <p className="text-lg sm:text-xl text-gray-600 font-medium">Your cart is empty</p>
          <p className="text-sm sm:text-base text-gray-500 mt-2">Add some accessories to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CART ITEMS */}
        <div className="lg:col-span-2">
          <div className="space-y-3 sm:space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white p-4 sm:p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow gap-3 sm:gap-4"
              >
                {/* ITEM INFO */}
                <div className="flex-grow min-w-0">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-800 mb-1 break-words">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500">₹{item.price.toLocaleString('en-IN')} each</p>
                </div>

                {/* QUANTITY CONTROLS */}
                <div className="flex items-center gap-3 justify-between sm:justify-start">
                  <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="w-8 h-8 rounded flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold transition-colors text-sm"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold text-gray-800">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="w-8 h-8 rounded flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors text-sm"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-semibold text-gray-800 text-sm sm:text-base">
                    ₹{(item.price * item.qty).toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SUMMARY CARD */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4 sm:p-6 sticky top-20">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span className="text-sm sm:text-base">Items ({cart.length})</span>
                <span className="font-medium">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span className="text-sm sm:text-base">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-bold text-gray-800">Total</span>
              <span className="text-2xl font-bold text-blue-600">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>

            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 active:scale-95 transition-all duration-200 font-semibold shadow-md hover:shadow-lg">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
