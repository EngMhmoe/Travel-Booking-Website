export default function SectionRight() {
  const SectionRight_Styling = {
    Styling1:
      "RIGHT_IMAGES relative flex md:justify-end justify-center items-center",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "lg:w-70 md:w-60 absolute lg:-top-7 lg:left-[38%] md:-top-10 md:left-[25%] w-55 top-0 left-[38%] translate-[-50%]",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "relative",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "WhyChooseUs_img1 lg:w-65 md:w-60 w-65 object-cover rounded-full absolute xl:right-57 md:right-50 top-10 right-57 border-8 border-white",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5:
      "WhyChooseUs_img2 lg:w-73 md:w-70 w-73 md:ms-0 sm:ms-49 ms-48.5 object-cover rounded-full",
  };

  return (
    <>
      {/* ===== RIGHT IMAGES ===== */}
      <div className={SectionRight_Styling.Styling1}>
        {/* Decorative Plane + Path */}
        <section className={SectionRight_Styling.Styling2}>
          <img src="/public/Images/About5.png" alt="" />
        </section>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Main Image */}
        <div className={SectionRight_Styling.Styling3}>
          <img
            src="/public/Images/About3.jpg"
            alt="travel1"
            className={SectionRight_Styling.Styling4}
          />

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          {/* Second Image */}
          <img
            src="/public/Images/About4.jpg"
            alt="travel2"
            className={SectionRight_Styling.Styling5}
          />
        </div>
      </div>
    </>
  );
}
