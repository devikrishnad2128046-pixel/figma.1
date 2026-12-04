import heroImage from "../assets/hero bg(2).png";

export default function Hero() {
  return (
    <section className="w-full bg-white overflow-hidden">

      {/* MAIN HERO CONTAINER */}
      <div className="w-full max-w-[1250px] mx-auto px-6 md:px-10">

        {/* MAIN HERO */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 min-h-[420px]">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center">

            {/* MAIN HEADING */}
            <h1
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[48px] lg:text-[58px] leading-[1.08] tracking-[-2px]"
            >
              <span className="text-[#35B2C5] font-semibold">
                Everything Your
              </span>
              <br />

              <span className="text-[#142B45] font-extrabold">
                Laundry
              </span>
              <br />

              <span className="text-[#35B2C5] font-semibold">
                Business Needs.
              </span>
            </h1>

            {/* SUB HEADING */}
            <h2
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[32px] lg:text-[40px] font-normal text-[#A0A5AA] mt-3 tracking-[-1px]"
            >
              All in One Place.
            </h2>

            {/* DESCRIPTION */}
            <p
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[16px] lg:text-[18px] font-normal text-[#999999] leading-[1.6] mt-5 max-w-[500px]"
            >
              Manage orders, customers, services, payments, and deliveries
              effortlessly — all from one powerful platform.
            </p>

            {/* BUTTONS */}
            <div className="flex items-center gap-6 mt-6">

              {/* TRY FREE TRIAL BUTTON */}
              <button className="bg-[#32B5CF] text-white text-[15px] font-semibold px-9 py-4 rounded-full hover:bg-[#25A8C2] transition">
                Try free trial
              </button>

              {/* VIEW DEMO BUTTON */}
              <button className="flex items-center gap-3 text-[15px] font-semibold text-[#193449]">

                {/* PLAY BUTTON */}
                <span className="w-[58px] h-[58px] rounded-full border-[3px] border-[#142B45] bg-white flex items-center justify-center">

                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 6.5L18 12L9 17.5V6.5Z"
                      stroke="#142B45"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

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

      </div>

      {/* TRUSTED SECTION */}
      <div className="w-full text-center mt-2 pb-10">

        <p className="text-[21px] font-semibold text-[#193449] leading-tight">
          Trusted by Laundry Businesses
        </p>

        {/* CLIENT LOGOS */}
        <div className="grid grid-cols-5 items-center w-full px-3 md:px-10 mt-5">

          {[1, 2, 3, 4, 5].map((item) => (
            <span
              key={item}
              className="text-[#D1D5D9] text-[15px] sm:text-[17px] md:text-[19px] font-bold text-center"
            >
              Client Logo
            </span>
          ))}

        </div>

      </div>

    </section>
  );
}