//import Components UI
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import Component
import Offers_Card from "./Offers_Card";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function OffersSection() {
  //Data offers (1)
  const Data_offers = [
    {
      id: uuiDv4(),
      image: "/public/Images/About1.jpg",
      title: "Maldives Luxury Package!",
      desc: "5 Nights resort stay + Round flight ticket with 40% discount.",
    },
    {
      id: uuiDv4(),
      image: "/public/Images/About2.jpg",
      title: "Paris Romantic Trip!",
      desc: "Hotel + Guided city tour + Airport pickup included.",
    },
    {
      id: uuiDv4(),
      image: "/public/Images/About3.jpg",
      title: "Dubai Adventure Deal!",
      desc: "Desert safari + Burj Khalifa + 4 Star Hotel package.",
    },
  ];

  /*===========================================================================
  Start Styling OffersSection
  =============================================================================*/
  const OffersSection_Styling = {
    Styling1: "py-10 bg-(--secondary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "max-w-7xl mx-auto",
  };

  return (
    <section className={OffersSection_Styling.Styling1}>
      <div className={OffersSection_Styling.Styling2}>
        {/* ===== Component Header_Title_MainTitle ===== */}
        <Header_Title_MainTitle
          title={"Special Deals"}
          mainTitle1={"Discover Our Latest Travel"}
          mainTitle2={"Offers"}
          M="auto"
          text={"center"}
        />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Card */}
        <Offers_Card Data_offers={Data_offers} />
      </div>
    </section>
  );
}
