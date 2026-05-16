/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection In UI == OK
import HerSection from "../../UI/HeroSection Login&signUp/HerSection";

//(2) ==> import ResetYourPasswordSection == NO
import ResetYourPassword from "./Reset your password Section/ResetYourPassword";
/*===========================================================
End import Components (2)
=============================================================*/

export default function ResetYourPasswordSection() {
  /*===========================================================================
    Start Styling ForgotPasswordPage
    =============================================================================*/
  const ForgotPasswordPage_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "md:mt-65 mt-125  sm:mx-0 mx-3",
  };

  return (
    <section className={ForgotPasswordPage_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage="Forgot Password" />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component ForgotPasswordSection ==> (2)*/}
      <section className={ForgotPasswordPage_Styling.Styling2}>
        <ResetYourPassword />
      </section>
    </section>
  );
}
