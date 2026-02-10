import { Link } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
  const links = [
    { to: "/", label: "Dashboard", icon: "📊" },
    { to: "/products", label: "Products", icon: "🛍️" },
    { to: "/cart", label: "Shopping Cart", icon: "🛒" },
  ];

  return (
    <>
      {/* BACKDROP (MOBILE ONLY) */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white z-40 transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 shadow-2xl overflow-hidden flex flex-col will-change-transform
        `}
      >
        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-5 border-b border-gray-700 shrink-0">
          <h1 className="text-xl font-bold tracking-wide flex items-center gap-2">
            <span>🚗</span>
            <span>Menu</span>
          </h1>
        </div>

        {/* NAVIGATION */}
        <nav className="p-4 space-y-2 flex-grow overflow-y-auto">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-200 hover:bg-gray-700 hover:text-white transition-all duration-200 group whitespace-nowrap"
            >
              <span className="text-xl group-hover:scale-110 transition-transform shrink-0">{link.icon}</span>
              <span className="font-medium truncate">{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* FOOTER INFO */}
        <div className="bg-gradient-to-t from-gray-900 to-gray-800 p-4 border-t border-gray-700 shrink-0">
          <p className="text-xs text-gray-400 text-center">
            © 2026 Car Dashboard
          </p>
        </div>
      </div>
    </>
  );
}
