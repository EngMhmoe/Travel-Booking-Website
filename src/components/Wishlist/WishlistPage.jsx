/*===========================================================
Start import Cart Styling CSS (1)
=============================================================*/
import "./wishlist.css";

/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection In UI == OK
import HerSection from "../../UI/HeroSection Login&signUp/HerSection";

//(2) ==> import WishlistSection == NO
import WishlistSection from "./Wishlist Section/WishlistSection";

/*===========================================================
End import Components (2)
=============================================================*/

export default function WishlistPage() {
  /*===========================================================================
    Start Styling WishlistPage
    =============================================================================*/
  const WishlistPage_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "md:mt-105  mt-125 mb-30 sm:mx-0 mx-3",
  };

  return (
    <section className={WishlistPage_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage="My Wishlist" />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component WishlistSection ==> (2)*/}
      <section className={WishlistPage_Styling.Styling2}>
        <WishlistSection />
      </section>
    </section>
  );
}
