import laundry from "../assets/my-laundry-image.png";

import {
  ClipboardCheck,
  SlidersHorizontal,
  ChartNoAxesCombined,
  Settings,
  Clock3,
  FolderCheck,
  Eye,
  Handshake,
  Lightbulb,
} from "lucide-react";

export default function Everything() {
  const cards = [
    {
      icon: ClipboardCheck,
      title: "Manage Every Order",
      description:
        "Keep orders organized from pickup to processing and final delivery.",
    },
    {
      icon: SlidersHorizontal,
      title: "Stay in Control",
      description:
        "Track customers, staff, payments, vehicles, and daily operations from one place.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Grow With Confidence",
      description:
        "Use real-time insights and reports to understand your business and make better decisions.",
    },
  ];

  const leftFeatures = [
    {
      icon: Settings,
      title: "Simplify Operations",
      description: "Manage your daily laundry workflow from one place.",
    },
    {
      icon: Clock3,
      title: "Save Time",
      description: "Reduce repetitive tasks and manual work.",
    },
    {
      icon: FolderCheck,
      title: "Stay Organized",
      description: "Keep orders, customers, staff, and services connected.",
    },
  ];

  const rightFeatures = [
    {
      icon: Eye,
      title: "Improve Visibility",
      description: "Track orders and operations in real time.",
    },
    {
      icon: Handshake,
      title: "Deliver Better Service",
      description: "Keep customers updated from pickup to delivery.",
    },
    {
      icon: Lightbulb,
      title: "Make Smarter Decisions",
      description: "Use reports and insights to understand your business.",
    },
  ];

  return (
    <main className="w-full overflow-hidden">

      {/* TOP BLUE SECTION */}
      <section className="w-full bg-[#29ADD0]">

        <div className="max-w-[1200px] mx-auto px-7 md:px-10 pt-9 pb-10">

          {/* HEADING AND DESCRIPTION */}
          <div className="flex justify-between items-start gap-4">

            <h1 className="text-white text-[20px] md:text-[22px] leading-[1.2] font-semibold">
              Everything You
              <br />
              Need to Keep Your
              <br />
              <span className="font-bold">
                Laundry Business Moving
              </span>
            </h1>

            <p className="text-white/75 text-[9px] md:text-[10px] leading-[1.6] max-w-[250px] text-right mt-3">
              From the first order to final delivery, LaundryBin brings
              your entire laundry operation together in one simple,
              connected platform.
            </p>

          </div>

          {/* THREE CARDS */}
          <div className="grid grid-cols-3 gap-3 mx-4 mt-8">

            {cards.map((card, index) => {
              const Icon = card.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-[20px] h-[153px] px-2 sm:px-4 py-4 flex flex-col items-center justify-center text-center"
                >

                  {/* FIRST AND THIRD CARD ICON */}
                  {index !== 1 && (
                    <div className="w-11 h-11 rounded-full bg-[#EFFBFD] flex items-center justify-center mb-3">
                      <Icon
                        size={18}
                        strokeWidth={2}
                        className="text-[#29ADD0]"
                      />
                    </div>
                  )}

                  <h3 className="text-[10px] sm:text-[13px] font-semibold text-[#172D43]">
                    {card.title}
                  </h3>

                  <p className="text-[8px] sm:text-[9px] leading-[1.5] text-gray-400 max-w-[175px] mt-2">
                    {card.description}
                  </p>

                  {/* SECOND CARD ICON AT BOTTOM */}
                  {index === 1 && (
                    <div className="w-11 h-11 rounded-full bg-[#EFFBFD] flex items-center justify-center mt-3">
                      <Icon
                        size={18}
                        strokeWidth={2}
                        className="text-[#29ADD0]"
                      />
                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* BOTTOM LIGHT SECTION */}
      <section className="w-full bg-[#F4FDFD]">

        <div className="max-w-[1200px] mx-auto px-5 pt-4 pb-0">

          {/* SECTION HEADING */}
          <div className="text-center mb-5">

            <h2 className="text-[20px] md:text-[22px] font-bold leading-[1.15] text-[#192F45]">
              Everything You Need to Run Your
              <br />
              <span className="text-[#39B5CC]">
                Laundry Business Better
              </span>
            </h2>

            <p className="text-[10px] text-[#999999] leading-[1.5] mt-2">
              LaundryBin brings your everyday operations together in one
              <br className="hidden md:block" />
              simple, connected platform.
            </p>

          </div>

          {/* FEATURES SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.35fr_1fr] items-center gap-3 mt-5">

            {/* LEFT FEATURES */}
            <div className="flex flex-col gap-5">

              {leftFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center justify-end gap-3"
                  >
                    <div className="text-right">
                      <h3 className="text-[10px] font-semibold text-[#172D43]">
                        {item.title}
                      </h3>

                      <p className="text-[9px] leading-[1.4] text-gray-400 max-w-[145px]">
                        {item.description}
                      </p>
                    </div>

                    <div className="min-w-[45px] h-[45px] rounded-full bg-[#EAF9FC] flex items-center justify-center">
                      <Icon
                        size={19}
                        className="text-[#29ADD0]"
                      />
                    </div>
                  </div>
                );
              })}

            </div>

            {/* CENTER IMAGE */}
            <div className="w-full flex justify-center items-end min-h-[300px]">

              <img
                src={laundry}
                alt="LaundryBin Laundry Management"
                className="w-full max-w-[370px] h-[420px] object-contain object-bottom"
              />

            </div>

            {/* RIGHT FEATURES */}
            <div className="flex flex-col gap-5">

              {rightFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center justify-start gap-3"
                  >
                    <div className="min-w-[45px] h-[45px] rounded-full bg-[#EAF9FC] flex items-center justify-center">
                      <Icon
                        size={19}
                        className="text-[#29ADD0]"
                      />
                    </div>

                    <div>
                      <h3 className="text-[10px] font-semibold text-[#172D43]">
                        {item.title}
                      </h3>

                      <p className="text-[9px] leading-[1.4] text-gray-400 max-w-[145px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}