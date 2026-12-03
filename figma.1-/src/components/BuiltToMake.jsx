import { Layers3, MapPin, PieChart } from "lucide-react";

import deliveryImage from "../assets/my-delivery-image.png";

export default function BuiltToMake() {
  const features = [
    {
      icon: Layers3,
      title: "All-in-One Management",
      description:
        "Keep orders, customers, staff, and payments connected.",
    },
    {
      icon: MapPin,
      title: "Real-Time Tracking",
      description:
        "Know the status of every order at every stage.",
    },
    {
      icon: PieChart,
      title: "Business Insights",
      description:
        "Use reports to understand performance and growth.",
    },
  ];

  return (
    <section className="w-full bg-white py-8 md:py-12">
      <div className="w-full max-w-[1200px] mx-auto px-5 md:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">

          {/* LEFT SINGLE IMAGE */}

          <div className="w-full max-w-[560px] mx-auto flex justify-center items-center">

            <img
              src={deliveryImage}
              alt="Laundry Delivery"
              className="w-full h-auto object-contain"
            />

          </div>

          {/* RIGHT CONTENT */}

          <div className="w-full">

            <h2 className="text-[23px] md:text-[28px] leading-[1.15] font-bold text-[#193449]">
              Built to Make
              <br />
              <span className="text-[#39B5CC]">
                Laundry Management Simpler
              </span>
            </h2>

            <p className="text-[11px] md:text-[13px] text-[#92999D] leading-[1.6] mt-2 max-w-[450px]">
              LaundryBin brings your everyday operations together,
              helping you stay organized, save time, and deliver
              better service.
            </p>

            {/* FEATURES */}

            <div className="flex flex-col gap-4 mt-5">

              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >

                    <div className="w-[48px] h-[48px] shrink-0 rounded-full border border-[#8DD8E4] bg-[#F0FBFD] flex items-center justify-center">

                      <Icon
                        size={19}
                        strokeWidth={2}
                        className="text-[#29ADD0]"
                      />

                    </div>

                    <div>

                      <h3 className="text-[11px] md:text-[12px] font-bold text-[#193449]">
                        {item.title}
                      </h3>

                      <p className="text-[9px] md:text-[10px] leading-[1.5] text-[#A1A9AC] max-w-[250px]">
                        {item.description}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}