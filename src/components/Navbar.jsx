export default function Navbar({ onMenuClick }) {
  return (
    <div
      className="fixed top-0 right-0 left-0 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-900 via-gray-800 to-slate-900 text-white shadow-lg z-30"
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-3 min-w-0">
        {/* HAMBURGER (MOBILE ONLY) */}
        {/* <button
          onClick={onMenuClick}
          className="lg:hidden text-2xl focus:outline-none hover:text-blue-400 transition-colors shrink-0"
          aria-label="Toggle menu"
        >
          ☰
        </button> */}

        {/* TITLE */}
        <h2 className="text-base sm:text-lg lg:text-xl font-bold tracking-wide whitespace-nowrap truncate">
          🚗 Car Accessories
          <span className="text-blue-400 ml-1 sm:ml-2 hidden sm:inline">
            Dashboard
          </span>
        </h2>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3 sm:gap-4 md:gap-6 shrink-0">
        {/* SEARCH (DESKTOP & TABLET ONLY) */}
        <div className="hidden md:block">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 sm:px-4 py-2 rounded-full bg-gray-700 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all w-40 lg:w-48"
          />
        </div>

        {/* PROFILE */}
        <div className="flex items-center gap-2 cursor-pointer group hover:text-blue-400 transition-colors">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-bold text-sm sm:text-base shadow-md group-hover:shadow-lg transition-shadow shrink-0">
            A
          </div>
          <span className="hidden md:block text-sm font-medium">Admin</span>
        </div>
      </div>
    </div>
  );
}
