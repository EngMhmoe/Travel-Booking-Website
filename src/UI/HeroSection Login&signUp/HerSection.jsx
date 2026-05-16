//import Components
import Data_HerSection from "./Data_HerSection";

export default function HerSection({ NamePage }) {
  /*===========================================================================
  Start Styling HerSection
  =============================================================================*/
  const HerSection_Styling = {
    Styling1: `bg-[url('/public/Images/Login&Sign_Img_HerSection.jpg')] bg-no-repeat bg-cover  bg-fixed bg-center h-120 absolute top-0 z-2 w-full  flex flex-col justify-center items-center`,

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "bg-black/55 w-full h-full absolute z-1",
  };

  return (
    <>
      {/* Component Data_HerSection */}
      <section className={HerSection_Styling.Styling1}>
        <div className={HerSection_Styling.Styling2}></div>

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        <Data_HerSection NamePage={NamePage} />
      </section>
    </>
  );
}
