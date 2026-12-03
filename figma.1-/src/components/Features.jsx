export default function Features() {
  const leftFeatures = [
    {
      icon: "⚙",
      title: "Simplify Operations",
      description: "Manage your daily laundry workflow from one place.",
    },
    {
      icon: "◷",
      title: "Save Time",
      description: "Reduce repetitive tasks and manual work.",
    },
    {
      icon: "▣",
      title: "Stay Organized",
      description: "Keep orders, customers, staff, and services connected.",
    },
  ];

  const rightFeatures = [
    {
      icon: "◎",
      title: "Improve Visibility",
      description: "Track orders and operations in real time.",
    },
    {
      icon: "♧",
      title: "Deliver Better Service",
      description: "Keep customers updated from pickup to delivery.",
    },
    {
      icon: "♙",
      title: "Make Smarter Decisions",
      description: "Use reports and insights to understand your business.",
    },
  ];

  return (
    <section className="w-full bg-white py-8 px-4">

      <div className="max-w-[1000px] mx-auto">

        {/* TOP HEADING */}

        <div className="text-center mb-3">

          <h1 className="text-[24px] md:text-[30px] font-bold leading-[1.15] text-[#192F45]">
            Everything You Need to Run Your
            <br />

            <span className="text-[#39B5CC]">
              Laundry Business Better
            </span>
          </h1>

          <p className="text-[11px] md:text-[13px] text-[#888888] mt-2 leading-5">
            LaundryBin brings your everyday operations together in one
            <br className="hidden md:block" />
            simple, connected platform.
          </p>

        </div>

        {/* MAIN FEATURES AREA */}

        <div className="border-2 border-dotted border-[#A7DDEB] px-3 md:px-5 py-3">

          <div className="grid grid-cols-1 md:grid-cols-[1fr_190px_1fr] gap-5 md:gap-3 items-center">

            {/* LEFT SIDE */}

            <div className="flex flex-col justify-center gap-7 order-2 md:order-1">

              {leftFeatures.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center justify-center md:justify-end gap-3"
                >

                  <div className="text-center md:text-right max-w-[170px]">

                    <h3 className="text-[12px] font-bold text-[#263849]">
                      {item.title}
                    </h3>

                    <p className="text-[10px] text-[#A5A5A5] leading-[15px] mt-1">
                      {item.description}
                    </p>

                  </div>

                  <div className="w-11 h-11 shrink-0 rounded-full bg-[#EAF8FB] flex items-center justify-center text-[#35B4CF] text-xl">
                    {item.icon}
                  </div>

                </div>

              ))}

            </div>

            {/* CENTER IMAGE */}

            <div className="flex justify-center items-center order-1 md:order-2">

              <div className="w-[190px] h-[280px] border-2 border-[#35AEE0] overflow-hidden">

                <img
                  src="/laundry-center.png"
                  alt="Laundry Business"
                  className="w-full h-full object-contain object-center"
                />

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="flex flex-col justify-center gap-7 order-3">

              {rightFeatures.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center justify-center md:justify-start gap-3"
                >

                  <div className="w-11 h-11 shrink-0 rounded-full bg-[#EAF8FB] flex items-center justify-center text-[#35B4CF] text-xl">
                    {item.icon}
                  </div>

                  <div className="text-left max-w-[170px]">

                    <h3 className="text-[12px] font-bold text-[#263849]">
                      {item.title}
                    </h3>

                    <p className="text-[10px] text-[#A5A5A5] leading-[15px] mt-1">
                      {item.description}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* BOTTOM HEADING */}

        <div className="text-center mt-6">

          <h2 className="text-[23px] md:text-[28px] font-bold leading-tight text-[#192F45]">
            Everything You Need to
            <br />

            <span className="text-[#39B5CC]">
              Manage Your Laundry Business
            </span>
          </h2>

          <p className="text-[11px] md:text-[12px] text-[#888888] leading-5 mt-2">
            Manage orders, customers, pickups, deliveries, payments,
            <br className="hidden md:block" />
            staff, and daily operations - all in one simple platform.
          </p>

        </div>

      </div>

    </section>
  );
}