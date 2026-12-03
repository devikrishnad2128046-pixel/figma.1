import {
  ClipboardCheck,
  UsersRound,
  WashingMachine,
  Truck,
  Settings,
  Wallet,
  Bell,
  ChartNoAxesColumn,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

export default function FeaturesNew() {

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
      icon: UsersRound,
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
      icon: ChartNoAxesColumn,
      title: "Reports & Analytics",
      description:
        "Monitor orders, revenue, customers, and business performance with clear insights.",
    },
  ];

  return (
    <section className="w-full bg-white py-5 px-4">

      <div className="w-full max-w-none mx-auto px-6 md:px-10">

        {/* HEADING */}

        <div className="text-center mb-5">

          <h2 className="text-[20px] md:text-[22px] font-bold leading-[1.15] text-[#192F45]">
            Everything You Need to
            <br />

            <span className="text-[#39B5CC]">
              Manage Your Laundry Business
            </span>
          </h2>

          <p className="text-[10px] text-[#999999] leading-[1.5] mt-2">
            Manage orders, customers, pickups, deliveries, payments,
            <br className="hidden sm:block" />
            staff, and daily operations - all in one simple platform.
          </p>

        </div>

        {/* 9 FEATURE CARDS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">

          {features.map((item, index) => (

            <FeatureCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
              outlined={index % 2 === 0}
            />

          ))}

        </div>

      </div>

    </section>
  );
}