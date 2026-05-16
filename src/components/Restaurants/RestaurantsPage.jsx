/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection UI == OK
import HerSection from "../../UI/Hero Section Tours&Hotels&Fights&Transports&Blogs/HerSection";

//(2) ==> import HotelsSection == NO
import RestaurantsSection from "./Restaurants Section/RestaurantsSection";
/*===========================================================
End import Components (2)
=============================================================*/

export default function RestaurantsPage() {
  /*===========================================================================
      Start Styling HotelsPage
      =============================================================================*/
  const HotelsPage_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "ToursPage xl:mt-0 lg:mt-0 md:pt-110 sm:pt-125 pt-125 mb-30",
  };

  return (
    <section className={HotelsPage_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage={"foods Grid"} />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component HotelsSection ==> (2)*/}
      <section className={HotelsPage_Styling.Styling2}>
        <RestaurantsSection />
      </section>
    </section>
  );
}
