import "./BookingConfirmation.css";

/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection UI == OK
import HerSection from "../../UI/Hero Section Tours&Hotels&Fights&Transports&Blogs/HerSection";

//(2) ==> import BookingConfirmationSection == NO
import BookingConfirmationSection from "./BookingConfirmation Section/BookingConfirmationSection";
/*===========================================================
End import Components (2)
=============================================================*/

export default function BookingConfirmationPage() {
  /*===========================================================================
      Start Styling HotelsPage
      =============================================================================*/
  const HotelsPage_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "lg:pt-105 md:pt-110 pt-125 mb-40 xl:mx-0 sm:mx-6 mx-3",
  };

  return (
    <section className={HotelsPage_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage={"Booking Confirm"} />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component BookingConfirmationSection ==> (2)*/}
      <section className={HotelsPage_Styling.Styling2}>
        <BookingConfirmationSection />
      </section>
    </section>
  );
}
