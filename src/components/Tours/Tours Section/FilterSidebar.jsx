import { useState } from "react";

export default function FilterSidebar() {
  const [ValueRange, setValueRange] = useState(2500);

  return (
    <section className="filters bg-black h-fit text-white p-4 rounded-2xl shadow space-y-8">
      {/* Category */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Tour Category
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {[
          "historical",
          "romantic",
          "luxury",
          "beach",
          "city",
          "modern",
          "adventure",
          "nature",
          "festival",
        ].map((Category, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
            />

            {/* /////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////// */}

            <span className="ml-2 capitalize">{Category}</span>
          </label>
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Price */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Tour Price
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {/* <p>$ {filters.price}</p> */}
        <p>$ {ValueRange}</p>

        {/* /////////////////////////////////////////////////////////// */}

        <input
          type="range"
          min="0"
          max="5000"
          step={10}
          value={ValueRange}
          onChange={(e) => setValueRange(e.target.value)}
          className="w-full cursor-pointer accent-(--primary-color2)"
        />
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Duration */}
      <div>
        <h3 className="font-semibold mb-3 text-(--primary-color)">
          Tour Duration
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {[
          { label: "1 - 3 days", value: [1, 3] },
          { label: "4 - 6 days", value: [4, 6] },
          { label: "7 - 10 days", value: [7, 10] },
          { label: "10+ days", value: [10, 50] },
        ].map((day, index) => (
          <label key={index} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
            />
            {/* /////////////////////////////////////////////////////////// */}
            <span className="ml-2">{day.label}</span>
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
          Popular Attractions
        </h3>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <div className="bg-white/50 h-0.5 w-full mb-3"></div>

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        {[
          "eiffel tower",
          "cruise",
          "colosseum",
          "vatican",
          "desert",
          "burj khalifa",
          "beach",
          "spa",
          "mountain",
          "museum",
        ].map((a) => (
          <label key={a} className="block mb-2">
            <input
              type="checkbox"
              className="checkbox  w-5 h-5 bg-(--secondary-color) checked:border-(--primary-color2) checked:bg-(--primary-color2) checked:text-white"
            />
            <span className="ml-2 capitalize">{a}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
