export default function Navbar() {
  return (
    <nav className="w-[96%] mx-auto mt-3 h-[65px] rounded-2xl bg-[#F5FBFD] shadow-sm flex items-center justify-between px-5 md:px-10">
      {/* LOGO */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded-full bg-[#27B6CE] border-[3px] border-[#B8EFF5] flex items-center justify-center">
          <div className="w-3 h-3 rounded-full border-2 border-white"></div>
        </div>

        <h1 className="text-xl font-bold text-[#193449]">
          Laundrybin
        </h1>
      </div>

      {/* NAVIGATION */}
      <div className="hidden md:flex items-center gap-8 lg:gap-10">
        <a href="#" className="text-sm font-medium text-[#159FC8]">Home</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#159FC8]">Features</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#159FC8]">Solutions</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#159FC8]">Pricing</a>
      </div>

      {/* BUTTONS */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0">
        <button className="px-4 md:px-6 py-2 rounded-full border border-gray-300 text-xs md:text-sm font-semibold text-[#193449]">
          Login
        </button>

        <button className="px-4 md:px-6 py-2 rounded-full bg-[#28B3C9] text-white text-xs md:text-sm font-semibold hover:bg-[#159FC8]">
          Book & Demo
        </button>
      </div>

    </nav>
  );
}