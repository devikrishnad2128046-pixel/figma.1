export default function FinalCTA() {
  return (
    <section className="w-full bg-white px-4 md:px-6 py-8">

      {/* FULL WIDTH CTA */}
      <div
        className="relative w-full min-h-[270px] md:min-h-[300px] 
        rounded-[24px] overflow-hidden
        bg-gradient-to-r from-[#DDF8FC] via-[#FFFFFF] to-[#DDF8FC]
        flex items-center justify-center"
      >

        {/* WATER BUBBLES */}
        <div className="absolute inset-0 pointer-events-none">

          {/* LEFT BUBBLES */}
          <span className="absolute left-[5%] top-[12%] w-12 h-12 rounded-full border border-white/90 bg-gradient-to-br from-white/90 to-[#8DE4F3]/40 shadow-inner" />

          <span className="absolute left-[9%] bottom-[15%] w-16 h-16 rounded-full border border-white bg-gradient-to-br from-white/90 to-[#65D6ED]/50 shadow-inner" />

          <span className="absolute left-[22%] top-[45%] w-4 h-4 rounded-full border border-white bg-[#A5EAF5]/60" />

          <span className="absolute left-[13%] top-[30%] w-3 h-3 rounded-full bg-white/80" />

          <span className="absolute left-[3%] bottom-[35%] w-5 h-5 rounded-full border border-white bg-[#A5EAF5]/40" />

          {/* RIGHT BUBBLES */}
          <span className="absolute right-[7%] top-[10%] w-12 h-12 rounded-full border border-white bg-gradient-to-br from-white to-[#7DDEF0]/50 shadow-inner" />

          <span className="absolute right-[10%] bottom-[15%] w-16 h-16 rounded-full border border-white bg-gradient-to-br from-white to-[#8DE4F3]/50 shadow-inner" />

          <span className="absolute right-[23%] top-[45%] w-5 h-5 rounded-full border border-white bg-[#A5EAF5]/50" />

          <span className="absolute right-[15%] top-[25%] w-3 h-3 rounded-full bg-white/80" />

          <span className="absolute right-[3%] bottom-[40%] w-6 h-6 rounded-full border border-white bg-[#A5EAF5]/40" />

          {/* SMALL BUBBLES */}
          <span className="absolute left-[35%] bottom-[12%] w-3 h-3 rounded-full bg-white/80" />

          <span className="absolute right-[35%] top-[12%] w-3 h-3 rounded-full bg-white/80" />

        </div>

        {/* CONTENT */}
        <div className="relative z-10 w-full text-center px-4 py-10">

          {/* HEADING */}
          <h2 className="text-[#172D43] text-[27px] md:text-[34px] 
            leading-[1.02] font-bold tracking-[-1.5px]">

            Ready to Simplify Your

            <br />

            <span className="text-[#29ADD0]">
              Laundry Business?
            </span>

          </h2>

          {/* DESCRIPTION */}
          <p className="text-[#7D8991] text-[11px] md:text-[13px] 
            leading-[1.6] mt-4">

            Bring orders, customers, pickups, deliveries, payments, and daily

            <br className="hidden sm:block" />

            operations together with LaundryBin.

          </p>

          {/* BUTTONS */}
          <div className="flex items-center justify-center gap-3 mt-5">

            <button
              className="w-[82px] h-[30px] rounded-full 
              border border-[#172D43] bg-white/70
              text-[#172D43] text-[10px] font-medium
              hover:bg-[#172D43] hover:text-white transition"
            >
              Login
            </button>

            <button
              className="w-[110px] h-[30px] rounded-full 
              bg-[#29ADD0] text-white text-[10px] font-medium
              hover:bg-[#1999BC] transition"
            >
              Book a Demo
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}