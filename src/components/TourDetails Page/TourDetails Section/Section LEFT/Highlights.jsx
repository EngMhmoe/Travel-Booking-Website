const Highlights = () => {
  const data = [
    "Contrary To Popular Belief",
    "Sed Perspiciatis Unde Omnis",
    "Quasi Architecto Beatae Vitae Dicta",
    "Nemo Enim Ipsam Voluptatem Quia",
    "Ratione quia Magni Dolores Eos",
    "Contrary To Popular Belief",
    "Sed Perspiciatis Unde Omnis",
    "Quasi Architecto Beatae Vitae Dicta",
    "Nemo Enim Ipsam Voluptatem Quia",
    "Ratione quia Magni Dolores Eos",
  ];

  return (
    <div>
      <h2 className="font-semibold text-2xl text-(--primary-color) text-shadow-lg text-shadow-black/10 mb-3">
        Highlights
      </h2>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.map((item, i) => (
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-(--primary-color2) mt-1"></div>
            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}
            <p key={i} className="text-(--primary-pera)">
              {" "}
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Highlights;
