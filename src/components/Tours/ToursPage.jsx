/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection UI == OK
import HerSection from "../../UI/Hero Section Tours&Hotels&Fights&Transports&Blogs/HerSection";

//(2) ==> import ToursSection == NO
import ToursSection from "./Tours Section/ToursSection";
/*===========================================================
End import Components (2)
=============================================================*/

export default function ToursPage() {
  /*===========================================================================
      Start Styling ToursPage
      =============================================================================*/
  const ToursPage_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "ToursPage xl:mt-0 lg:mt-0 md:pt-110 sm:pt-125 pt-125 mb-30",
  };

  return (
    <section className={ToursPage_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage={"Tour Grid"} />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component ToursSection ==> (2)*/}
      <section className={ToursPage_Styling.Styling2}>
        <ToursSection />
      </section>
    </section>
  );
}
