import {
  ClipboardCheck,
  SlidersHorizontal,
  ChartNoAxesCombined,
} from "lucide-react";

export default function Features() {
  const features = [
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

  return (
    <section className="w-full bg-white px-4 py-8">

      <div className="mx-auto w-full max-w-[656px] border-4 border-[#22a9d0] bg-[#27afd1] px-7 py-9">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex min-h-[154px] flex-col items-center justify-center rounded-[20px] bg-white px-4 py-5 text-center"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf8fb]">
                  <Icon
                    size={19}
                    strokeWidth={1.8}
                    className="text-[#24accd]"
                  />
                </div>

                <h3 className="mb-1 text-[13px] font-bold text-[#172b3c]">
                  {item.title}
                </h3>

                <p className="max-w-[145px] text-[9px] leading-[14px] text-gray-400">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>

      <div className="mx-auto mt-10 max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Everything You Need to Run Your
          <span className="block text-[#24accd]">
            Laundry Business Better
          </span>
        </h2>
      </div>

    </section>
  );
}