const reviews = [
  {
    name: "John Deal",
    image: "/images/john.jpg",
  },
  {
    name: "Sonny Deel",
    image: "/images/sonny.jpg",
  },
  {
    name: "Jenny Deal",
    image: "/images/jenny.jpg",
  },
  {
    name: "David Deel",
    image: "/images/davia.jpg",
  },
];

function Reviews() {
  return (
    <section className="py-10 px-5">

      <div className="max-w-4xl mx-auto">

        <h2 className="text-2xl font-bold text-center mb-8">
          Our Reviews
        </h2>

        <div className="grid grid-cols-2 gap-8">

          {reviews.map((review, index) => (

            <div
              key={index}
              className="flex items-center gap-4"
            >

              <div className="w-16 h-16 rounded-full border-2 border-sky-500 overflow-hidden shrink-0">

                <img
                  src={review.image}
                  alt={review.name}
                  className="w-full h-full object-cover"
                />

              </div>

              <h3 className="font-semibold text-gray-800">
                {review.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Reviews;
