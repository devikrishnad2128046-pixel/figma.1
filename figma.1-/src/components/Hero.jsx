
import heroImage from "../assets/hero bg(2).png";

export default function Hero() {
  return (
    <section className="w-full bg-white overflow-hidden">

      <div className="w-full max-w-[1250px] mx-auto px-6 md:px-10">

        {/* MAIN HERO */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 min-h-[420px]">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center">

            <h1 className="text-[42px] lg:text-[50px] font-bold leading-[1.05] tracking-tight">
              <span className="text-[#39B5CC]">
                Everything Your
              </span>
              <br />

              <span className="text-[#193449]">
                Laundry
              </span>
              <br />

              <span className="text-[#39B5CC]">
                Business Needs.
              </span>
            </h1>

            <h2 className="text-[25px] lg:text-[29px] text-[#A5A5A5] mt-2">
              All in One Place.
            </h2>

            <p className="text-[13px] text-[#999999] leading-6 mt-3 max-w-[430px]">
              Manage orders, customers, services, payments, and deliveries
              effortlessly — all from one powerful platform.
            </p>

            <div className="flex items-center gap-5 mt-5">

              <button className="bg-[#32B5CF] text-white text-[13px] px-7 py-3 rounded-full">
                Try free trial
              </button>

              <button className="flex items-center gap-2 text-[13px] text-[#193449]">
                <span className="w-6 h-6 rounded-full bg-white border border-[#193449] flex items-center justify-center text-[9px] text-[#193449]">
                  ▶
                </span>
                View Demo
              </button>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center items-center w-full">

            <img
              src={heroImage}
              alt="Laundry Dashboard"
              className="w-full max-w-[600px] h-auto object-contain"
            />

          </div>

        </div>

        {/* TRUSTED SECTION */}
        <div className="text-center mt-2 pb-10">

          <p className="text-[13px] text-[#193449] font-medium">
            Trusted by Laundry Businesses
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mt-4">

            {[1, 2, 3, 4, 5].map((item) => (
              <span
                key={item}
                className="text-[#D1D5D9] text-[17px] font-bold"
              >
                Client Logo
              </span>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
