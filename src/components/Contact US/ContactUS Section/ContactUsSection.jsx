//import Components
import SectionLeft from "./sectionLeft";
import SectionRight from "./sectionRight";

export default function ContactUsSection() {
  /*===========================================================================
    Start Styling ContactUSHome
    =============================================================================*/
  const ContactUsSection_Styling =
    "flex justify-evenly items-start  flex-wrap-reverse gap-y-30";

  return (
    <section className={ContactUsSection_Styling}>
      {/* section left */}
      <SectionLeft />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* section right */}
      <SectionRight />
    </section>
  );
}
