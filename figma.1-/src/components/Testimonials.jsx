import React from "react";

import johnImage from "../assets/john.png";
import sonnyImage from "../assets/sonny.png";
import jennyImage from "../assets/jenny.png";
import davidImage from "../assets/david.png";

const reviews = [
  {
    name: "John Deal",
    role: "Working Professional",
    text: "LaundryBin has completely transformed my weekly routine. The pickup and delivery service is always on time, and my clothes come back fresh, clean, and perfectly folded.",
    image: johnImage,
  },
  {
    name: "Sonny Deel",
    role: "Business Executive",
    text: "The dry cleaning quality is exceptional. My formal suits and delicate garments always receive outstanding care and look as good as new.",
    image: sonnyImage,
  },
  {
    name: "Jenny Deal",
    role: "Frequent Customer",
    text: "Fast, reliable, and incredibly convenient. The online booking process is simple, and the service consistently exceeds my expectations.",
    image: jennyImage,
  },
  {
    name: "David Deel",
    role: "Regular Customer",
    text: "From household items to everyday laundry, everything is handled professionally. The quality, hygiene, and attention to detail are impressive.",
    image: davidImage,
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-[#f5fcfd] py-10 px-5 md:px-8">

      <div className="max-w-[900px] mx-auto">

        {/* HEADING */}
        <div className="text-center mb-7">

          <h2 className="text-[25px] md:text-[27px] font-bold text-[#142b43] leading-tight">
            Trusted by
          </h2>

          <h3 className="text-[24px] md:text-[26px] font-semibold text-[#10b4e8] leading-tight">
            Laundry Businesses
          </h3>

        </div>

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="flex items-center gap-4"
            >

              {/* PROFILE - SAME SIZE */}
              <div className="w-[65px] shrink-0 text-center">

                <img
                  src={review.image}
                  alt={review.name}
                  className="w-[52px] h-[52px] rounded-full border-2 border-[#00aeea] object-cover mx-auto"
                />

                <h4 className="text-[9px] font-bold text-[#142b43] mt-2">
                  {review.name}
                </h4>

                <p className="text-[7px] text-gray-400 mt-0.5">
                  {review.role}
                </p>

              </div>

              {/* REVIEW CARD */}
              <div className="relative bg-white p-4 flex-1 min-h-[100px] flex flex-col justify-between">

                <p className="text-[10px] md:text-[11px] text-gray-400 leading-[1.6]">
                  "{review.text}"
                </p>

                <div className="text-[#ffb900] text-[15px] tracking-[1px] mt-2">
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