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
      {/* Food Type */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">Food Type</h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {["fast", "italian", "sushi", "cafe"].map((Type, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
              onChange={() => handleCheck("type", Type)}
            />

            {/* /////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////// */}

            <span className="ml-2 capitalize">{Type}</span>
          </label>
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Price */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Food Price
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
          min="50"
          max="300"
          value={filters.price}
          onChange={(e) => setFilters({ ...filters, price: +e.target.value })}
          className="w-full accent-(--primary-color2)"
        />
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Rating */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Traveler Rating
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {[5, 4, 3].map((Rating, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
              onChange={() => handleCheck("rating", Rating)}
            />
            {/* /////////////////////////////////////////////////////////// */}
            <span className="ml-2">{Rating} Stars & Up</span>
          </label>
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Offers  */}
      <div className=" col-span-full">
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Special Offers
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {["popular", "trending", "featured"].map((Offers, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
              onChange={() => handleCheck("offer", Offers)}
            />
            <span className="ml-2 capitalize">{Offers}</span>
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
    </section>
  );
}
