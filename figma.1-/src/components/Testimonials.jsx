import React from "react";

const reviews = [
  {
    name: "John Deal",
    role: "Working Professional",
    text: "LaundryBin has completely transformed my weekly routine. The pickup and delivery service is always on time, and my clothes come back fresh, clean, and perfectly folded.",
    image: "/john.png",
  },
  {
    name: "Sonny Deel",
    role: "Business Executive",
    text: "The dry cleaning quality is exceptional. My formal suits and delicate garments always receive outstanding care and look as good as new.",
    image: "/sonny.png",
  },
  {
    name: "Jenny Deal",
    role: "Frequent Customer",
    text: "Fast, reliable, and incredibly convenient. The online booking process is simple, and the service consistently exceeds my expectations.",
    image: "/jenny.png",
  },
  {
    name: "David Deel",
    role: "Regular Customer",
    text: "From household items to everyday laundry, everything is handled professionally. The quality, hygiene, and attention to detail are impressive.",
    image: "/david.png",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-[#f5fcfd] py-6 px-4">
      <div className="max-w-[580px] mx-auto">

        <div className="text-center mb-5">
          <h2 className="text-[21px] font-bold text-[#142b43] leading-tight">
            Trusted by
          </h2>

          <h3 className="text-[20px] font-semibold text-[#10b4e8] leading-tight">
            Laundry Businesses
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-x-7 gap-y-7">

          {reviews.map((review, index) => (
            <div key={index} className="flex items-center gap-2">

              <div className="w-[65px] shrink-0 text-center">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-[52px] h-[52px] rounded-full border-2 border-[#00aeea] object-cover mx-auto"
                />

                <h4 className="text-[8px] font-bold text-[#142b43] mt-1">
                  {review.name}
                </h4>

                <p className="text-[6px] text-gray-400">
                  {review.role}
                </p>
              </div>

              <div className="relative bg-white p-2 flex-1 min-h-[70px]">
                <p className="text-[8px] text-gray-400 leading-[1.5]">
                  "{review.text}"
                </p>

                <div className="text-[#ffb900] text-[13px] tracking-[1px]">
                  ★★★★★
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
