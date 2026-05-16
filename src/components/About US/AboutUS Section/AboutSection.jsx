//import Components
import AboutImages from "./AboutImages";
import AboutContent from "./AboutContent";

const AboutSection = () => {
  /*===========================================================================
  Start Styling AboutSection
  =============================================================================*/
  const AboutSection_Styling =
    "max-w-7xl  mx-auto xl:px-0 px-6 grid md:grid-cols-2 xl:gap-0 gap-10  items-center";

  return (
    <section>
      <div className={AboutSection_Styling}>
        {/* Component AboutImages */}
        <AboutImages />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Component AboutContent */}
        <AboutContent />
      </div>
    </section>
  );
};

export default AboutSection;
