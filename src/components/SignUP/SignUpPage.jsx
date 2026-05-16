//SignUp styling css
import "./signUp.css";

/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection In UI == OK
import HerSection from "../../UI/HeroSection Login&signUp/HerSection";

//(2) ==> import SignUPSection == NO
import SignUPSection from "./SignUP Section/SignUPSection";
/*===========================================================
End import Components (2)
=============================================================*/

export default function SignUpPage() {
  /*===========================================================================
      Start Styling ContactUSHome
      =============================================================================*/
  const ContactUSHome_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "SignUpPage xl:mt-110  md:mt-110 sm:mt-125 mt-60 mb-30 sm:mx-0 mx-3",
  };

  return (
    <section className={ContactUSHome_Styling.Styling1}>
      {/* Component HerSection ==> (1)  */}
      <HerSection NamePage="Sign Up" />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component SignUPSection ==> (2)*/}
      <section className={ContactUSHome_Styling.Styling2}>
        <SignUPSection />
      </section>
    </section>
  );
}
