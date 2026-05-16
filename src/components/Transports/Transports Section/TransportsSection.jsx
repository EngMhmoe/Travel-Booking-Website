//import Tours Styling css
import "./Transports.css";

//import Hook React
import { useState } from "react";

//import Components
import FilterSidebar from "./FilterSidebar";
import TransportsGrid from "./TransportsGrid";
import Pagination from "./Pagination";
import TopBar from "./TopBar";

//Data Tours
import { Transports as data } from "./Transports";

export default function TransportsSection() {
  //
  const [filters, setFilters] = useState({
    category: "",
    price: 5000,
    duration: [],
    language: [],
    attractions: [],
  });

  //
  const [sort, setSort] = useState("default");

  //
  const [page, setPage] = useState(1);

  //
  const perPage = 6;

  //
  const filtered = data.filter((t) => {
    return (
      (!filters.category || t.category === filters.category) &&
      t.price <= filters.price &&
      (filters.duration.length === 0 ||
        filters.duration.includes(t.duration)) &&
      (filters.language.length === 0 ||
        filters.language.includes(t.language)) &&
      (filters.attractions.length === 0 ||
        t.attractions.some((a) => filters.attractions.includes(a)))
    );
  });

  //
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  //
  const start = (page - 1) * perPage;

  //
  const paginated = sorted.slice(start, start + perPage);

  return (
    <section className="tours max-w-7xl xl:m-auto mx-3 grid md:grid-cols-4 grid-cols-3 sm:gap-8 gap-5">
      {/* Section LEft */}
      <FilterSidebar filters={filters} setFilters={setFilters} />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Section Right */}
      <div className="md:col-span-3 col-span-2  space-y-9">
        {/* Top Bar */}
        <TopBar filtered={filtered} setSort={setSort} />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        <TransportsGrid tours={paginated} />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        <Pagination
          total={filtered.length}
          perPage={perPage}
          currentPage={page}
          setCurrentPage={setPage}
        />
      </div>
    </section>
  );
}
