const Data = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    duration: "09:00AM - 12:00PM",
    title: "City Visit",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly enim ipsam voluptatem quia voluptas believable.",
  },

  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    duration: "09:00AM - 12:00PM",
    title: "City Visit",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly enim ipsam voluptatem quia voluptas believable.",
  },

  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    duration: "09:00AM - 12:00PM",
    title: "City Visit",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly enim ipsam voluptatem quia voluptas believable.",
  },
];

const Itinerary = () => {
  return (
    <div>
      <h2 className="font-semibold text-2xl text-(--primary-color) text-shadow-lg text-shadow-black/10 mb-10">
        Itinerary
      </h2>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      <div className="relative border-l-2 border-(--primary-color) border-dashed pl-3 space-y-20">
        {Data.map((day) => (
          <div key={day.id} className="relative pl-17">
            <div className="absolute -left-9.5 top-0 bg-green-200 shadow-lg shadow-black/70 p-1 rounded-full">
              <div className="w-12 h-12 bg-(--primary-color) text-white rounded-full rounded-bl-none  flex items-center justify-center text-lg font-bold">
                0{day.id}
              </div>
            </div>

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            <div className="flex flex-col gap-4">
              <img
                src={day.image}
                className="w-50 h-40 rounded-4xl rounded-bl-none object-cover"
              />

              {/* //////////////////////////////////////////////////////////////// */}
              {/* //////////////////////////////////////////////////////////////// */}

              <div className="flex flex-col gap-2 text-(--primary-pera)">
                <p className="text-md font-semibold text-(--primary-color)">
                  {day.duration}
                </p>
                <h3 className="font-bold text-2xl text-shadow-md text-shadow-black/20">
                  DAY {day.id} - {day.title}
                </h3>
                <p>{day.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Itinerary;
