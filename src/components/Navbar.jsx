export default function Navbar({ onMenuClick }) {
  return (
    <div
      className="
        h-16 flex items-center justify-between
        px-4 sm:px-6 lg:px-8
        bg-gradient-to-r from-slate-900 via-gray-800 to-slate-900
        text-white shadow-lg
        lg:ml-64
      "
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-3">
        {/* HAMBURGER (MOBILE ONLY) */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-2xl focus:outline-none"
        >
          ☰
        </button>

        {/* TITLE */}
        <h2 className="text-lg sm:text-xl font-bold tracking-wide whitespace-nowrap">
          🚗 Car Accessories
          <span className="text-blue-400 ml-2 hidden sm:inline">
            Dashboard
          </span>
        </h2>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4 sm:gap-6">
        {/* SEARCH (DESKTOP & TABLET ONLY) */}
        <div className="hidden md:block">
          <input
            type="text"
            placeholder="Search accessories..."
            className="
              px-4 py-1.5 rounded-full bg-gray-700 text-sm
              text-white placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          />
        </div>

        {/* PROFILE */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-600 flex items-center justify-center font-bold">
            A
          </div>
          <span className="hidden md:block text-sm group-hover:text-blue-400 transition">
            Admin
          </span>
        </div>
      </div>
    </div>
  );
}
