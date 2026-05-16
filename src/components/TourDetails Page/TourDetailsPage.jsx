/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection UI == OK
import HerSection from "../../UI/Hero Section Tours&Hotels&Fights&Transports&Blogs/HerSection";

//(2) ==> import HotelsSection == NO
import TourDetailsSection from "./TourDetails Section/TourDetailsSection";
/*===========================================================
End import Components (2)
=============================================================*/

export default function TourDetailsPage() {
  /*===========================================================================
      Start Styling HotelsPage
      =============================================================================*/
  const HotelsPage_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "lg:pt-105 md:pt-110 pt-125 mb-35",
  };

  return (
    <section className={HotelsPage_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage={"Tour Details"} />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component HotelsSection ==> (2)*/}
      <section className={HotelsPage_Styling.Styling2}>
        <TourDetailsSection />
      </section>
    </section>
  );
}
