//import Hooks React
import { useState } from "react";

//import Components UI
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import Components
import FilterTabs from "./FilterTabs";
import TourCard from "./TourCard";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function TourSection() {
  //Data tours
  const Data_tours = [
    {
      id: uuiDv4(),
      title: "Canada Historical Tour",
      category: "Historical",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours1.jfif",
      badge: "Featured",
    },

    {
      id: uuiDv4(),
      title: "Canada Weekend Tour",
      category: "Weekend",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours2.jfif",
    },

    {
      id: uuiDv4(),
      title: "Canada Special Tour",
      category: "Special",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours3.jfif",
    },

    {
      id: uuiDv4(),
      title: "Canada Holiday Tour",
      category: "Holiday",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours4.jfif",
      badge: "25% SAVE",
    },

    {
      id: uuiDv4(),
      title: "Canada Historical Tour",
      category: "Historical",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours1.jfif",
      badge: "Featured",
    },

    {
      id: uuiDv4(),
      title: "Canada Weekend Tour",
      category: "Weekend",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours2.jfif",
    },

    {
      id: uuiDv4(),
      title: "Canada Special Tour",
      category: "Special",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours3.jfif",
    },

    {
      id: uuiDv4(),
      title: "Canada Holiday Tour",
      category: "Holiday",
      location: "25/B Milford Road, New York",
      price: 500,
      rating: 5.0,
      reviews: "2.5",
      tag: "Excellent",
      days: "5 Days 4 Nights Trip",
      places: "10 Places",
      image: "/public/Images/Tours4.jfif",
      badge: "25% SAVE",
    },
  ];

  //state active
  const [active, setActive] = useState("All Tour");

  //Check is active
  const filtered =
    active === "All Tour"
      ? Data_tours
      : Data_tours.filter((t) => active.includes(t.category));

  /*===========================================================================
  Start Styling TourSection
  =============================================================================*/
  const TourSection_Styling = {
    Styling1: "max-w-7xl mx-auto px-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "flex justify-between items-center mb-15 flex-wrap gap-4",
  };

  return (
    <section>
      <div className={TourSection_Styling.Styling1}>
        {/* Header */}
        <div className={TourSection_Styling.Styling2}>
          {/* ===== Component Header_Title_MainTitle ===== */}
          <Header_Title_MainTitle
            title={"Tours"}
            mainTitle1={"Explore Our Best"}
            mainTitle2={"Tours"}
            M="none"
            text={"start"}
          />

          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

          {/* Filters */}
          <FilterTabs active={active} setActive={setActive} />
        </div>

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Cards */}
        <TourCard filtered={filtered} />
      </div>
    </section>
  );
}
