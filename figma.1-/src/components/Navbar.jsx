export default function Navbar() {
  return (
    <nav className="w-[96%] mx-auto mt-2 h-[70px] rounded-2xl bg-[#F3FAFC] flex items-center justify-between px-5 md:px-10">

      {/* LOGO */}
      <div className="flex items-center gap-2 shrink-0">

        {/* LAUNDRY LOGO ICON */}
        <div className="w-[38px] h-[38px] rounded-full bg-[#20B9D8] border-[3px] border-[#B9EDF2] flex items-center justify-center">

          <div className="w-[27px] h-[27px] rounded-full border-[2px] border-white flex items-center justify-center">

            <div className="relative w-[18px] h-[13px] bg-white rounded-b-full overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-[#20B9D8]"></div>
            </div>

          </div>
        </div>

        {/* BRAND NAME */}
        <h1 className="text-[32px] font-black text-[#142B45] tracking-[-1px] leading-none">
          Laundrybin
        </h1>

      </div>

      {/* NAVIGATION */}
      <div className="hidden md:flex items-center gap-9">

        <a
          href="#"
          className="text-[14px] font-normal text-[#159FC8]"
        >
          Home
        </a>

        <a
          href="#"
          className="text-[14px] font-normal text-[#394653] hover:text-[#159FC8]"
        >
          Features
        </a>

        <a
          href="#"
          className="text-[14px] font-normal text-[#394653] hover:text-[#159FC8]"
        >
          Solutions
        </a>

        <a
          href="#"
          className="text-[14px] font-normal text-[#394653] hover:text-[#159FC8]"
        >
          Pricing
        </a>

      </div>

      {/* BUTTONS */}
      <div className="flex items-center gap-3 shrink-0">

        <button className="h-[38px] px-6 rounded-full border border-[#CBD5DA] bg-white text-[14px] font-bold text-[#193449] hover:bg-gray-50">
          Login
        </button>

        <button className="h-[38px] px-6 rounded-full bg-[#28B3C9] text-white text-[14px] font-bold hover:bg-[#159FC8]">
          Book & Demo
        </button>

      </div>

    </nav>
  );
}