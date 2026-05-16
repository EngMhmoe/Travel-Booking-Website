/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection In UI == OK
import HerSection from "../../UI/HeroSection Login&signUp/HerSection";

//(2) ==> import SignUPSection == NO
import CreateNewPassword from "./Create New Password Section/CreateNewPassword";
/*===========================================================
End import Components (2)
=============================================================*/

export default function CreateNewPasswordSection() {
  /*===========================================================================
      Start Styling ContactUSHome
      =============================================================================*/
  const ContactUSHome_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "AboutUSHome xl:pt-80 lg:pt-110 md:pt-120 sm:pt-130 pt-100 mb-30",
  };

  return (
    <section className={ContactUSHome_Styling.Styling1}>
      {/* Component HerSection ==> (1)  */}
      <HerSection NamePage="Forgot Password" />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component SignUPSection ==> (2)*/}
      <section className={ContactUSHome_Styling.Styling2}>
        <CreateNewPassword />
      </section>
    </section>
  );
}
