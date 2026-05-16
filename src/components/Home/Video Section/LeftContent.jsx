//import Components UI
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";
import Btn from "../../../UI/btn";

//import react-icons
import { GoArrowRight } from "react-icons/go";

//import react-router-dom
import { Link } from "react-router-dom";

export default function LeftContent() {
  /*===========================================================================
  Start Styling LeftContent
  =============================================================================*/
  const LeftContent_Styling = {
    Styling1: "md:px-0 px-6",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "sm:text-4xl text-3xl sm:text-start text-center  font-bold mt-4 leading-snug text-(--primary-pera) text-shadow-lg text-shadow-black/15",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "text-(--primary-color) text-shadow-lg text-shadow-white",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "text-(--primary-pera)  mt-5 leading-relaxed",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "mt-5",
  };

  return (
    <div className={LeftContent_Styling.Styling1}>
      {/* ===== Component Header_Title_MainTitle ===== */}
      <Header_Title_MainTitle
        title={"Discover Tripelo"}
        mainTitle1={""}
        mainTitle2={""}
        M="none"
        text={"start"}
      />

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      <h2 className={LeftContent_Styling.Styling2}>
        Explore The World With Confidence And Comfort
        <br />
        <span className={LeftContent_Styling.Styling3}>
          Your Journey Starts With Us
        </span>
      </h2>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      <p className={LeftContent_Styling.Styling4}>
        At Tripelo, we create unforgettable travel experiences tailored just for
        you. From booking flights and luxury hotels to curated tours and
        seamless transportation, we handle every detail so you can focus on
        enjoying the adventure. Travel smarter, travel easier, travel with
        Tripelo.
      </p>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      {/* Component btn  */}
      <section className={LeftContent_Styling.Styling5}>
        <Btn title={"Discover More"} href={"aboutUs_page"} />
      </section>
    </div>
  );
}
