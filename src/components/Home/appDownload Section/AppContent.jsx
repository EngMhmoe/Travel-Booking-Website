//import Components UI
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import Components
import FeatureItem from "./FeatureItem";

//import React Icons
import { FaGooglePlay, FaApple } from "react-icons/fa";

//import react-router-dom
import { Link } from "react-router-dom";

const AppContent = () => {
  /*===========================================================================
  Start Styling HomePage
  =============================================================================*/
  const AppContent_Styling = {
    Styling1:
      "text-(--primary-pera) mt-5 text-lg leading-relaxed font-semibold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "mt-8 space-y-4",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "flex gap-6 mt-10 flex-wrap",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "flex items-center gap-3 bg-black text-white px-5 py-2.5 rounded-xl hover:scale-105 transition duration-1000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "text-4xl text-(--primary-color2)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "text-left",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "text-sm",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8: "text-lg font-semibold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling9:
      "flex items-center gap-3 bg-black text-white px-5 py-2.5 rounded-xl hover:scale-105 transition duration-1000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling10: "text-4xl text-(--primary-color2)",
  };

  return (
    <section>
      {/* ===== Component Header_Title_MainTitle ===== */}
      <Header_Title_MainTitle
        title={"DOWNLOAD"}
        mainTitle1={"Plan Your Journey Anytime With Our Travel"}
        mainTitle2={"App Download Now"}
        mainTitle3={"& Explore The World"}
        M="none"
        text={"start"}
      />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <section>
        <p className={AppContent_Styling.Styling1}>
          Discover destinations, book trips, and manage your travel plans easily
          from your mobile device.
        </p>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Features */}
        <div className={AppContent_Styling.Styling2}>
          <FeatureItem text="Easy booking & secure payment" />
          <FeatureItem text="Real-time travel updates" />
          <FeatureItem text="Exclusive app-only offers" />
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Buttons */}
        <div className={AppContent_Styling.Styling3}>
          <Link to={"/"} className={AppContent_Styling.Styling4}>
            <FaGooglePlay className={AppContent_Styling.Styling5} />

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <div className={AppContent_Styling.Styling6}>
              <p className={AppContent_Styling.Styling7}>Get it on</p>
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

              <p className={AppContent_Styling.Styling8}>Google Play</p>
            </div>
          </Link>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          <Link to={"/"} className={AppContent_Styling.Styling9}>
            <FaApple className={AppContent_Styling.Styling10} />

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <div className={AppContent_Styling.Styling6}>
              <p className={AppContent_Styling.Styling7}>Download on the</p>
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

              <p className={AppContent_Styling.Styling8}>App Store</p>
            </div>
          </Link>
        </div>
      </section>
    </section>
  );
};

export default AppContent;
