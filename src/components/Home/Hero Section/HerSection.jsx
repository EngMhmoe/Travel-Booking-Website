//import Components
import Data_HerSection from "./Data_HerSection";
import Search_Plan from "./Search_Plan";

{
  /* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */
  /* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */
  /* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */
}

export default function HerSection() {
  /*===========================================================================
  Start Styling HerSection
  =============================================================================*/
  const HerSection_Styling = {
    Styling1:
      "bg-[url('../../../public/Images/Travel-the-World.jfif')] bg-no-repeat bg-cover  bg-fixed bg-center h-full absolute top-0 z-2 w-full  flex flex-col justify-center items-center",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "w-full absolute z-9 xl:-bottom-22.5 lg:-bottom-60  md:-bottom-100 sm:-bottom-175 -bottom-180  flex flex-col justify-center items-center sm:px-10 px-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3:
      "shadow-2xl shadow-gray-600 bg-transparent border-4 border-black/7 text-black sm:p-10 p-3 rounded-4xl w-full",
  };

  return (
    <>
      {/* Component Data_HerSection */}
      <section className={HerSection_Styling.Styling1}>
        <Data_HerSection />
      </section>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component Search_Plan */}
      <section className={HerSection_Styling.Styling2}>
        <div className={HerSection_Styling.Styling3}>
          <Search_Plan />
        </div>
      </section>
    </>
  );
}
