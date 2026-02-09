import { Link } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* BACKDROP (MOBILE ONLY) */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white z-50
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <h1 className="text-xl font-bold p-5 border-b border-gray-700">
          Menu
        </h1>

        <nav className="p-4 space-y-3">
          <Link
            to="/"
            onClick={onClose}
            className="block hover:bg-gray-700 p-2 rounded"
          >
            Dashboard
          </Link>
          <Link
            to="/products"
            onClick={onClose}
            className="block hover:bg-gray-700 p-2 rounded"
          >
            Products
          </Link>
          <Link
            to="/cart"
            onClick={onClose}
            className="block hover:bg-gray-700 p-2 rounded"
          >
            Cart
          </Link>
        </nav>
      </div>
    </>
  );
}
