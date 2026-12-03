import {
  ClipboardCheck,
  MapPin,
  Smartphone,
} from "lucide-react";

import mobileImage from "../assets/laundry-mobile-illustration.png";

export default function ManageLaundry() {
  const features = [
    {
      icon: ClipboardCheck,
      title: "Manage Orders",
      description:
        "View and update orders anytime, anywhere.",
      style: "bg-[#29ADD0] text-white",
      iconBg: "bg-white/10",
    },
    {
      icon: MapPin,
      title: "Track Deliveries",
      description:
        "Stay updated on pickups and deliveries in real time.",
      style: "bg-[#EFFBFC] text-[#193449]",
      iconBg: "bg-[#DFF6F9]",
    },
    {
      icon: Smartphone,
      title: "Stay Connected",
      description:
        "Get important updates and manage daily operations on the go.",
      style: "bg-[#29ADD0] text-white",
      iconBg: "bg-white/10",
    },
  ];

  return (
    <section className="w-full bg-white py-5">

      <div className="max-w-[1200px] mx-auto px-4">

        {/* TOP SECTION */}

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-3">

          {/* LEFT CONTENT */}

          <div>

            <h2 className="text-[24px] md:text-[32px] font-bold leading-[1.05] tracking-tight text-[#193449]">

              Manage Your
              <br />

              Laundry Business,
              <br />

              <span className="text-[#29ADD0]">
                Wherever You Are
              </span>

            </h2>

            <p className="text-[11px] md:text-[13px] text-[#92999D] leading-[1.6] mt-3 max-w-[450px]">

              Stay connected to your daily operations with
              LaundryBin's mobile experience. Manage orders,
              track deliveries, check updates, and keep your
              business moving from anywhere.

            </p>

          </div>

          {/* RIGHT IMAGE */}

          <div className="flex justify-center items-center">

            <img
              src={mobileImage}
              alt="LaundryBin Mobile Dashboard"
              className="w-full max-w-[420px] h-auto object-contain"
            />

          </div>

        </div>

        {/* THREE CARDS */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className={`${item.style} min-h-[150px] md:min-h-[165px] rounded-[22px] flex flex-col items-center justify-center text-center px-5 py-5`}
              >

                {/* ICON */}

                <div
                  className={`${item.iconBg} w-12 h-12 rounded-full flex items-center justify-center mb-3`}
                >

                  <Icon
                    size={19}
                    strokeWidth={2}
                    className={
                      index === 1
                        ? "text-[#29ADD0]"
                        : "text-white"
                    }
                  />

                </div>

                {/* TITLE */}

                <h3 className="text-[12px] md:text-[14px] font-semibold">

                  {item.title}

                </h3>

                {/* DESCRIPTION */}

                <p
                  className={`text-[9px] md:text-[10px] leading-[1.5] mt-2 max-w-[170px] ${
                    index === 1
                      ? "text-[#92999D]"
                      : "text-white/70"
                  }`}
                >

                  {item.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}