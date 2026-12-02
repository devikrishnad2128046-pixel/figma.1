export default function Navbar() {
  return (
    <nav className="w-full h-[65px] bg-[#F5FBFD] border-2 border-[#159BE8] flex items-center justify-between px-6 md:px-10">

      {/* LOGO */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[#27B6CE] border-[3px] border-[#B8EFF5] flex items-center justify-center">
          <div className="w-3 h-3 rounded-full border-2 border-white"></div>
        </div>

        <h1 className="text-xl font-bold text-[#193449]">
          Laundrybin
        </h1>
      </div>

      {/* NAVIGATION */}
      <div className="hidden md:flex items-center gap-10">
        <a href="#" className="text-sm text-[#159FC8]">Home</a>
        <a href="#" className="text-sm text-gray-600">Features</a>
        <a href="#" className="text-sm text-gray-600">Solutions</a>
        <a href="#" className="text-sm text-gray-600">Pricing</a>
      </div>

      {/* BUTTONS */}
      <div className="flex items-center gap-3">
        <button className="px-6 py-2 rounded-full border border-gray-300 text-sm font-semibold text-[#193449]">
          Login
        </button>

        <button className="px-6 py-2 rounded-full bg-[#28B3C9] text-white text-sm font-semibold">
          Book & Demo
        </button>
      </div>

    </nav>
  );
}