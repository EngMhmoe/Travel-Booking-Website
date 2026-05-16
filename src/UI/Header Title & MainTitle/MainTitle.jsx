export default function MainTitle({ mainTitle1, mainTitle2, mainTitle3 }) {
  /*===========================================================================
  Start Styling MainTitle
  =============================================================================*/
  const MainTitle_Styling = {
    Styling1: `MainTitle text-(--primary-pera) mt-2 font-bold lg:text-3xl md:text-2xl text-3xl text-shadow-lg text-shadow-black/15`,

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "text-(--primary-color) text-shadow-lg text-shadow-white",
  };

  return (
    <section>
      <h2 className={MainTitle_Styling.Styling1}>
        {mainTitle1}
        <span className={MainTitle_Styling.Styling2}> {mainTitle2} </span>
        {mainTitle3}
      </h2>
    </section>
  );
}
