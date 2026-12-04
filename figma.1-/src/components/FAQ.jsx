import { useState } from "react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: "What is LaundryBin?",
      answer:
        "LaundryBin is a complete laundry management platform that helps businesses manage orders, customers, services, pickups, deliveries, payments, and daily operations from one place.",
    },
    {
      question: "Who can use LaundryBin?",
      answer:
        "LaundryBin can be used by laundry shops, dry cleaners, and laundry service providers.",
    },
    {
      question: "Can I manage pickup and delivery?",
      answer:
        "Yes, you can easily manage pickup and delivery operations.",
    },
    {
      question: "Can I manage multiple branches?",
      answer:
        "Yes, you can manage multiple branches from one platform.",
    },
    {
      question: "Can I track orders in real time?",
      answer:
        "Yes, you can track your laundry orders in real time.",
    },
  ];

  return (
    <section className="w-full bg-white py-4 px-5">

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[40%_minmax(0,1fr)] gap-5">

        {/* LEFT SIDE */}

        <div>
          <h2 className="text-[#192F45] text-[22px] md:text-[22px] font-bold leading-[1.05]">
            Frequently
            <br />
            <span className="text-[#29ACCA]">
              Asked Questions
            </span>
          </h2>

          <p className="text-[#888888] text-[11px] leading-[1.6] mt-3 max-w-[340px]">
            Everything you need to know about LaundryBin
            and managing your laundry business.
          </p>
        </div>

        {/* RIGHT SIDE */}

        <div className="w-full min-w-0">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`w-full transition-all duration-200 ${
                  isOpen
                    ? "bg-[#EAF9FB] mb-[5px]"
                    : "bg-white"
                }`}
              >

                {/* QUESTION */}

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? -1 : index)
                  }
                  className="w-full min-h-[34px] flex items-center text-left px-3 gap-3"
                >

                  <span className="text-[#263849] text-[8px] font-medium w-[10px] shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 text-[#192F45] text-[10px] font-semibold">
                    {faq.question}
                  </span>

                  <span
                    className={`w-[16px] h-[16px] shrink-0 rounded-[2px] flex items-center justify-center text-[13px] ${
                      isOpen
                        ? "bg-[#29ACCA] text-white"
                        : "bg-[#EAF9FB] text-[#263849]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>

                </button>

                {/* ANSWER */}

                {isOpen && (
                  <div className="pl-[41px] pr-5 pb-[12px]">
                    <p className="text-[#888888] text-[9px] leading-[1.6]">
                      {faq.answer}
                    </p>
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