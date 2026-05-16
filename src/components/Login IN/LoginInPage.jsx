/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection In UI == OK
import HerSection from "../../UI/HeroSection Login&signUp/HerSection";

//(2) ==> import LoginINSection == NO
import LoginINSection from "./LoginIN Section/LoginINSection";
/*===========================================================
End import Components (2)
=============================================================*/

export default function LoginInPage() {
  /*===========================================================================
    Start Styling LoginINHome
    =============================================================================*/
  const LoginINHome_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "md:mt-105  mt-125 mb-30 sm:mx-0 mx-3",
  };

  return (
    <section className={LoginINHome_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage="Login In" />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component LoginINSection ==> (2)*/}
      <section className={LoginINHome_Styling.Styling2}>
        <LoginINSection />
      </section>
    </section>
  );
}
