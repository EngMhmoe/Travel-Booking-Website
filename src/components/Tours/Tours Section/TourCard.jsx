import { motion } from "framer-motion";
// import { Heart, MapPin, Clock } from "lucide-react";

//import React Icons
import { FiMapPin, FiClock } from "react-icons/fi";
import { GoArrowRight } from "react-icons/go";
import { MdFavorite } from "react-icons/md";
import {
  FaUmbrellaBeach,
  FaGlobeAmericas,
  FaShoppingCart,
} from "react-icons/fa";

//import react-router-dom
import { Link } from "react-router-dom";

//useGetCartStore
import { useGetCartStore } from "../../../Store/useGetCartStore";

export default function TourCard({ tour, AddToCart, AddToWishlist }) {
  /*===========================================================================
  Start Styling TourCard
  =============================================================================*/
  const TourCard_Styling = {
    Styling1: "grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2  gap-8",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "bg-white rounded-4xl rounded-bl-none overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-3 transition-all duration-800 group",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "relative overflow-hidden",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "h-56 w-full transition duration-1000 group-hover:scale-110",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5:
      "absolute top-4 right-4 bg-linear-to-r from-red-500 to-(--primary-color) text-white text-xs font-bold px-3 py-1 rounded-full rounded-bl-none",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6:
      "absolute top-45 border-3 font-bold left-0  bg-(--primary-color) text-lg text-[#ffffff] p-3 rounded-full rounded-bl-none  shadow cursor-pointer",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "p-5",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8:
      "flex justify-between text-sm font-semibold text-(--primary-pera)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling9:
      "mt-2 flex items-center gap-2 font-bold text-xl text-(--primary-pera) hover:text-(--primary-color2) mb-2 duration-500 group-hover:text-(--primary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling10:
      " mt-2  flex items-center gap-1 text-[15.5px] font-semibold text-(--primary-pera)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling11: "text-(--primary-color) text-xl font-bold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling12:
      "flex flex-wrap  items-center gap-2 text-md font-semibold text-(--primary-pera) my-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling13:
      "flex items-center gap-1 rounded-full rounded-bl-none bg-(--primary-color2) font-bold text-[#ffffff] w-fit py-[0.5px] px-2.5  text-sm",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling14: "text-(--primary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling15: "sm:ms-0 ms-auto",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling16:
      "flex items-center text-(--primary-pera) gap-1 text-md font-[500]",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling17: "text-(--primary-color) text-xl font-bold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling18: "flex items-center justify-between pt-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling19: "flex items-center gap-1",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling20: "text-2xl font-bold text-(--primary-color2)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling21:
      "flex items-center gap-1 text-(--primary-pera) font-bold text-[15px] hover:text-(--primary-color) duration-500",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling22: "text-(--primary-pera) text-xl font-bold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling23:
      "absolute top-45 border-3 font-bold right-0  bg-(--primary-color2) text-lg text-[#ffffff] p-3 rounded-full rounded-br-none  shadow cursor-pointer",

    Styling24:
      "absolute top-45 border-3 font-bold right-0  bg-(--primary-color) text-lg text-[#ffffff] p-3 rounded-full rounded-br-none  shadow cursor-pointer",
  };

  //setCart
  const { getCarts } = useGetCartStore();

  const Result = getCarts.map((item) => item);

  // useEffect(() => {
  //   // console.log([...Result]);
  // }, []);

  return (
    <motion.div layout className="bg-white rounded-2xl shadow overflow-hidden">
      {/* Image */}
      <div className={TourCard_Styling.Styling3}>
        <img src={tour.image} className={TourCard_Styling.Styling4} />

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Badge */}
        {tour.badge && (
          <span className={TourCard_Styling.Styling5}>{tour.badge}</span>
        )}

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* WishList */}
        <span
          className={TourCard_Styling.Styling6}
          onClick={() => AddToWishlist(tour.id)}
        >
          <MdFavorite />
        </span>

        {/* Cart */}
        <span
          onClick={() => AddToCart(tour.id)}
          className={TourCard_Styling.Styling23}
        >
          <FaShoppingCart />
        </span>
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Content */}
      <div className={TourCard_Styling.Styling7}>
        <div className={TourCard_Styling.Styling8}>
          <div className={TourCard_Styling.Styling10}>
            <FaUmbrellaBeach className={TourCard_Styling.Styling11} />

            <span>{tour.category}</span>
          </div>

          <div className={TourCard_Styling.Styling10}>
            <FaGlobeAmericas className={TourCard_Styling.Styling11} />

            <span>{tour.places} Places</span>
          </div>
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <h3 className={TourCard_Styling.Styling9}>{tour.title}</h3>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Date */}
        <div className={TourCard_Styling.Styling10}>
          <FiMapPin className={TourCard_Styling.Styling11} />
          {/*  */}
          {tour.location}
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Rating */}
        <section className={TourCard_Styling.Styling12}>
          <div className={TourCard_Styling.Styling13}>☆ {tour.rating}</div>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          <h2 className={TourCard_Styling.Styling14}>{tour.tag}</h2>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          <h2 className={TourCard_Styling.Styling15}>
            ({tour.reviews} Reviews)
          </h2>
        </section>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <div className={TourCard_Styling.Styling16}>
          <FiClock className={TourCard_Styling.Styling17} />
          {/*  */}
          {tour.durationLabel}
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Price + CTA */}
        <div className={TourCard_Styling.Styling18}>
          <section className={TourCard_Styling.Styling19}>
            <h1 className={TourCard_Styling.Styling22}>Start</h1>
            <h2 className={TourCard_Styling.Styling20}>${tour.price}</h2>
          </section>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          <Link to={"/TourDetails_page"} className={TourCard_Styling.Styling21}>
            <h1>See Details</h1>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <GoArrowRight />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
