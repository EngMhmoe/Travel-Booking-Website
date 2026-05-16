export default function FilterSidebar({ filters, setFilters }) {
  const handleCheck = (type, value) => {
    const list = filters[type];
    if (list.includes(value)) {
      setFilters({ ...filters, [type]: list.filter((i) => i !== value) });
    } else {
      setFilters({ ...filters, [type]: [...list, value] });
    }
  };

  return (
    <section className="filters bg-black h-fit text-white p-4 rounded-2xl shadow space-y-8">
      {/* Facilities */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Facilities
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {[
          "parking",
          "restaurant",
          "Pet Friendly",
          "Air Conditioning",
          "Airport Transport",
          "Fitness Center",
          "Internet – Wifi",
          "Flat Tv",
        ].map((Facility, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
            />

            {/* /////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////// */}

            <span className="ml-2 capitalize">{Facility}</span>
          </label>
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Price */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Hotel Price
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <p>$ {filters.price}</p>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <input
          type="range"
          min="100"
          max="5000"
          value={filters.price}
          onChange={(e) => setFilters({ ...filters, price: +e.target.value })}
          className="w-full accent-(--primary-color2)"
        />
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Hotel Star */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Hotel Star
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {[5, 4, 3, 2, 1].map((Star, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
              onChange={() => handleCheck("duration", Star)}
            />
            {/* /////////////////////////////////////////////////////////// */}
            <span className="ml-2">{Star} Star</span>
          </label>
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Language */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">Languages</h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {["english", "spanish", "french", "turkish"].map((l) => (
          <label key={l} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
              onChange={() => handleCheck("language", l)}
            />
            <span className="ml-2 capitalize">{l}</span>
          </label>
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Attractions */}
      <div className=" col-span-full">
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Review Score
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {["excellent", "Very GoodK", "Average", "Poor"].map((Review, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
              onChange={() => handleCheck("attractions", Review)}
            />
            <span className="ml-2 capitalize">{Review}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
