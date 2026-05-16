//import ReactBits Animations
import TextType from "../../../ReactBits/TextType";

export default function Data_HerSection() {
  /*===========================================================================
  Start Styling Data_HerSection
  =============================================================================*/
  const DataHerSection_Styling = {
    Styling1:
      "text-center h-full flex flex-col justify-center items-center w-full",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "Title lg:text-7xl md:text-7xl sm:text-5xl text-4xl font-bold  w-fit text-center",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3:
      "lg:text-2xl md:text-xl mt-5 max-w-180 text-white text-shadow-lg text-shadow-black font-semibold",
  };

  return (
    <section className={DataHerSection_Styling.Styling1}>
      <h1 className={DataHerSection_Styling.Styling2}>
        <TextType
          text={["Explore The World Together"]}
          typingSpeed={200}
          pauseDuration={2500}
          showCursor
          cursorCharacter="_"
          deletingSpeed={100}
          variableSpeedEnabled
          variableSpeedMin={150}
          variableSpeedMax={300}
          cursorBlinkDuration={1}
        />
      </h1>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <p className={DataHerSection_Styling.Styling3}>
        Travel is a transformative and enriching experience the allows
        individuals to explore new destination, cultures, and landscapes.
      </p>
    </section>
  );
}
