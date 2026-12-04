import {
  ClipboardCheck,
  UsersRound,
  WashingMachine,
  Truck,
  Settings,
  Wallet,
  Users,
  Bell,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: ClipboardCheck,
    title: "Order Management",
    description:
      "Keep orders organized from pickup to processing and final delivery.",
  },
  {
    icon: UsersRound,
    title: "Customer Management",
    description:
      "Keep customer details, preferences, and order history organized in one place.",
  },
  {
    icon: WashingMachine,
    title: "Laundry Management",
    description:
      "Track every laundry order through each stage of the cleaning process.",
  },
  {
    icon: Truck,
    title: "Pickup & Delivery",
    description:
      "Schedule pickups and deliveries while keeping every order on track.",
  },
  {
    icon: Settings,
    title: "Service Management",
    description:
      "Manage laundry services, pricing, and service details with ease.",
  },
  {
    icon: Wallet,
    title: "Payment Management",
    description:
      "Track payments, transactions, invoices, and outstanding balances effortlessly.",
  },
  {
    icon: Users,
    title: "Staff Management",
    description:
      "Organize staff, assign tasks, and keep daily operations running smoothly.",
  },
  {
    icon: Bell,
    title: "Notifications",
    description:
      "Keep customers and staff updated with timely order and delivery notifications.",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description:
      "Monitor orders, revenue, customers, and business performance with clear insights.",
  },
];

export default function FeaturesNew() {
  return (
    <section className="w-full bg-white px-4 py-12">

      {/* Heading and Subtitle */}
      <div className="mx-auto mb-7 max-w-[590px] text-center">

        <h2 className="text-[22px] font-bold leading-[1.2] tracking-tight text-[#172A40] md:text-[24px]">
          Everything You Need to Run Your
          <br />
          <span className="text-[#36AEC5]">
            Laundry Business Better
          </span>
        </h2>

        <p className="mx-auto mt-2 max-w-[380px] text-[11px] leading-[16px] text-[#7D858C]">
          LaundryBin brings your everyday operations together in one
          simple, connected platform.
        </p>

      </div>

      {/* Feature Cards */}
      <div className="mx-auto grid max-w-[590px] grid-cols-3 gap-3">

        {features.map((feature, index) => {
          const Icon = feature.icon;
          const filled = index % 2 === 1;

          return (
            <div
              key={feature.title}
              className={`flex min-h-[153px] flex-col items-center justify-center rounded-[22px] px-4 py-5 text-center transition-all duration-300 ${
                filled
                  ? "border border-transparent bg-[#EFFBFC]"
                  : "border border-[#A9D7DC] bg-white"
              }`}
            >

              {filled ? (
                <>
                  <h3 className="text-[11px] font-semibold text-[#182B3B]">
                    {feature.title}
                  </h3>

                  <p className="mt-1 max-w-[145px] text-[9px] leading-[14px] text-gray-400">
                    {feature.description}
                  </p>

                  <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E1F7F9]">
                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="text-[#35ADC0]"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E1F7F9]">
                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="text-[#35ADC0]"
                    />
                  </div>

                  <h3 className="text-[11px] font-semibold text-[#182B3B]">
                    {feature.title}
                  </h3>

                  <p className="mt-1 max-w-[145px] text-[9px] leading-[14px] text-gray-400">
                    {feature.description}
                  </p>
                </>
              )}

            </div>
          );
        })}

      </div>
    </section>
  );
}