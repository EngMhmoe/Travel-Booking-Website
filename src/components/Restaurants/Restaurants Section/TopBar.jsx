export default function TopBar({ filtered, setSort }) {
  return (
    <section className="flex justify-between items-center bg-black h-fit text-white sm:p-4 p-3 rounded-tr-3xl rounded-bl-3xl shadow-2xl shadow-orange-950">
      <h2 className="font-bold flex gap-1 items-center">
        <span className="text-(--primary-color2) text-2xl">
          {filtered.length}
        </span>
        Results Found
      </h2>

      {/* /////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////// */}

      <select
        className="bg-(--primary-color2) sm:p-2 p-1 rounded-full cursor-pointer hover:bg-red-500"
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="default">Sort By Default</option>
        <option value="low">Price Low</option>
        <option value="high">Price High</option>
        <option value="rating">Top Rated</option>
      </select>
    </section>
  );
}
