//import component UI
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import component
import DestinationsCard from "./DestinationsCard";
import Pagination from "./Pagination";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function DestinationsSection() {
  //Start Data destinations
  const Data_destinations = [
    {
      id: uuiDv4(),
      title: "London City Discovery",
      location: "London, UK",
      image: "/public/Images/destinations6.webp",
      rating: 4.6,
      reviews: "2.9k",
      price: 1100,
      tours: 26,
      hotels: 35,
      transports: 17,
    },

    {
      id: uuiDv4(),
      title: "Dubai Luxury Experience",
      location: "Dubai, UAE",
      image: "/public/Images/destination1.avif",
      rating: 4.8,
      reviews: "3.2k",
      price: 850,
      tours: 24,
      hotels: 40,
      transports: 15,
    },

    {
      id: uuiDv4(),
      title: "Paris Romantic Escape",
      location: "Paris, France",
      image: "/public/Images/destination2.jpg",
      rating: 4.7,
      reviews: "2.8k",
      price: 1200,
      tours: 18,
      hotels: 32,
      transports: 12,
    },

    {
      id: uuiDv4(),
      title: "Maldives Beach Retreat",
      location: "Maldives",
      image: "/public/Images/destination4.webp",
      rating: 4.9,
      reviews: "4.5k",
      price: 2100,
      tours: 10,
      hotels: 18,
      transports: 8,
    },

    {
      id: uuiDv4(),
      title: "Istanbul Cultural Trip",
      location: "Istanbul, Turkey",
      image: "/public/Images/destination3.webp",
      rating: 4.6,
      reviews: "2.1k",
      price: 540,
      tours: 30,
      hotels: 25,
      transports: 20,
    },

    {
      id: uuiDv4(),
      title: "Rome Historical Journey",
      location: "Rome, Italy",
      image: "/public/Images/destinations5.webp",
      rating: 4.7,
      reviews: "3k",
      price: 980,
      tours: 22,
      hotels: 27,
      transports: 14,
    },
  ];

  /*===========================================================================
  Start Styling BlogSection (2)
  =============================================================================*/
  const BlogSection_Styling = {
    Styling1: "max-w-7xl mx-auto xl:px-0 sm:px-6 px-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "grid lg:grid-cols-4 sm:grid-cols-3 gap-x-7 gap-y-50 mt-20 mb-50",
  };

  return (
    <section className={BlogSection_Styling.Styling1}>
      {/* ===== Component Header_Title_MainTitle ===== */}
      <Header_Title_MainTitle
        title={"Destination"}
        mainTitle1={"Explore Our Top Experiences"}
        mainTitle2={" Travel "}
        M="auto"
        text="center"
      />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Cards */}
      <div className={BlogSection_Styling.Styling2}>
        {Data_destinations.map((item) => (
          <DestinationsCard key={item.id} item={item} />
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <Pagination />
    </section>
  );
}
