//import react-icons
import { GoArrowRight } from "react-icons/go";

//import react-router-dom
import { Link } from "react-router-dom";

export default function Offers_Card({ Data_offers }) {
  /*===========================================================================
  Start Styling Offers_Card
  =============================================================================*/
  const OffersCard_Styling = {
    Styling1:
      "grid xl:grid-cols-3 lg:grid-cols-2 xl:gap-5 lg:gap-10 xl:mx-0 lg:mx-20 gap-10 md:mx-0 sm:mx-10 mx-3  sm:justify-center mt-15",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "offer bg-white rounded-4xl shadow-md  flex sm:flex-row gap-3 items-center hover:shadow-xl transition",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "img h-45 w-80 rounded-4xl rounded-tr-none rounded-br-none",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "Content",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "font-semibold text-lg text-(--primary-pera)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "text-(--primary-pera) text-[14.7px] leading-relaxed my-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7:
      "group text-center  flex items-center justify-center gap-2 bg-(--primary-color2) hover:bg-(--primary-pera) duration-800 text-white w-fit px-2 py-1.5 rounded-2xl transition text-lg",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8:
      "bg-white text-(--primary-color) p-0.5 group-hover:text-(--primary-color2) rounded-full flex justify-center items-center",
  };

  return (
    <div className={OffersCard_Styling.Styling1}>
      {Data_offers.map((offer) => (
        <div key={offer.id} className={OffersCard_Styling.Styling2}>
          {/* Image */}
          <img src={offer.image} className={OffersCard_Styling.Styling3} />

          {/* Content */}
          <div className={OffersCard_Styling.Styling4}>
            <h3 className={OffersCard_Styling.Styling5}>{offer.title}</h3>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <p className={OffersCard_Styling.Styling6}>{offer.desc}</p>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <Link
              to={"/TourDetails_page"}
              className={OffersCard_Styling.Styling7}
            >
              View Details
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              <div className={OffersCard_Styling.Styling8}>
                <GoArrowRight />
              </div>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
