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
    title: "Order Management",
    description:
      "Keep orders organized from pickup to processing and final delivery.",
    icon: ClipboardCheck,
    position: "top",
  },
  {
    title: "Customer Management",
    description:
      "Keep customer details, preferences, and order history organized in one place.",
    icon: UsersRound,
    position: "bottom",
  },
  {
    title: "Laundry Management",
    description:
      "Track every laundry order through each stage of the cleaning process.",
    icon: WashingMachine,
    position: "top",
  },
  {
    title: "Pickup & Delivery",
    description:
      "Schedule pickups and deliveries while keeping every order on track.",
    icon: Truck,
    position: "bottom",
  },
  {
    title: "Service Management",
    description:
      "Manage laundry services, pricing, and service details with ease.",
    icon: Settings,
    position: "top",
  },
  {
    title: "Payment Management",
    description:
      "Track payments, transactions, invoices, and outstanding balances effortlessly.",
    icon: Wallet,
    position: "bottom",
  },
  {
    title: "Staff Management",
    description:
      "Organize staff, assign tasks, and keep daily operations running smoothly.",
    icon: Users,
    position: "top",
  },
  {
    title: "Notifications",
    description:
      "Keep customers and staff updated with timely order and delivery notifications.",
    icon: Bell,
    position: "bottom",
  },
  {
    title: "Reports & Analytics",
    description:
      "Monitor orders, revenue, customers, and business performance with clear insights.",
    icon: BarChart3,
    position: "top",
  },
];

export default function Features() {
  return (
    <section className="w-full bg-white py-10 px-5">
      <div className="max-w-[1140px] mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className={`min-h-[155px] rounded-[22px] border border-[#B8D9D9] 
                px-6 py-5 flex flex-col items-center justify-center text-center
                transition-all duration-300
                ${
                  index % 2 === 1
                    ? "bg-[#F0FAFA] border-transparent"
                    : "bg-white"
                }`}
              >

                {/* TOP ICON */}
                {feature.position === "top" && (
                  <div className="w-11 h-11 rounded-full bg-[#E8F8F9] flex items-center justify-center mb-3">
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className="text-[#35AFC3]"
                    />
                  </div>
                )}

                {/* TITLE */}
                <h3 className="text-[14px] font-semibold text-[#243746] mb-1">
                  {feature.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-[11px] leading-[16px] text-gray-400 max-w-[230px]">
                  {feature.description}
                </p>

                {/* BOTTOM ICON */}
                {feature.position === "bottom" && (
                  <div className="w-11 h-11 rounded-full bg-[#E8F8F9] flex items-center justify-center mt-3">
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className="text-[#35AFC3]"
                    />
                  </div>
                )}

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}