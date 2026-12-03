import {
  ClipboardCheck,
  WashingMachine,
  Truck,
  CircleCheck,
} from "lucide-react";

export default function ProcessSteps() {
  const steps = [
    {
      icon: ClipboardCheck,
      number: "1",
      title: "Receive Orders",
      description:
        "Create and manage customer orders with all service details.",
    },
    {
      icon: WashingMachine,
      number: "2",
      title: "Process Laundry",
      description:
        "Track every order through pickup, washing, processing, and completion.",
    },
    {
      icon: Truck,
      number: "3",
      title: "Manage Delivery",
      description:
        "Schedule pickups and deliveries while keeping every order on track.",
    },
    {
      icon: CircleCheck,
      number: "4",
      title: "Complete & Track",
      description:
        "Confirm delivery, manage payments, and keep complete order history.",
    },
  ];

  return (
    <section className="w-full bg-[#F4FDFD] px-4 py-8">

      {/* MAIN BOX */}
      <div className="w-full max-w-none mx-auto border border-dashed border-[#8DD8E4] rounded-[22px] px-5 md:px-12 pt-8 pb-8">

        {/* HEADING */}
        <div className="text-center mb-8">

          <h2 className="text-[23px] md:text-[24px] font-semibold leading-[1.15] text-[#193449]">
            From Order to Delivery
            <br />

            <span className="text-[#39B5CC]">
              Made Simple
            </span>
          </h2>

        </div>

        {/* PROCESS STEPS */}
        <div className="relative">

          {/* CONNECTING DOTTED LINE */}
          <svg
            className="absolute top-[12px] left-[8%] w-[84%] h-[42px] hidden sm:block z-0"
            viewBox="0 0 480 42"
            preserveAspectRatio="none"
          >
            <path
              d="M 0 15 C 60 -5, 85 -5, 120 15 S 200 35, 240 15 S 320 -5, 360 15 S 440 35, 480 15"
              fill="none"
              stroke="#D9E7EB"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </svg>

          {/* FOUR COLUMNS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-8 relative z-10">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center"
                >

                  {/* ICON CIRCLE */}
                  <div className="relative w-11 h-11 rounded-full bg-white flex items-center justify-center">

                    <Icon
                      size={20}
                      strokeWidth={2}
                      className="text-[#35B3CD]"
                    />

                    {/* NUMBER */}
                    <span className="absolute -right-1 -top-1 w-[12px] h-[12px] rounded-full bg-[#F5C400] text-[#8A7100] text-[7px] font-bold flex items-center justify-center">
                      {step.number}
                    </span>

                  </div>

                  {/* TITLE */}
                  <h3 className="text-[10px] md:text-[11px] font-semibold text-[#193449] mt-5 whitespace-nowrap">
                    {step.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-[8px] md:text-[9px] leading-[1.5] text-[#A1A9AC] mt-3 max-w-[135px]">
                    {step.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}