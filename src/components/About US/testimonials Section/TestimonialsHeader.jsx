//import Components
import Title from "./Title";
import MainTitle from "./MainTitle";

const TestimonialsHeader = () => {
  //Start Styling Header_CarRentalSection
  const HeaderCarRentalSection_Styling =
    "flex flex-col gap-2 text-center mb-16 text-white";

  return (
    <section className={HeaderCarRentalSection_Styling}>
      {/* ===== Component Title ===== */}
      <Title />

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      {/* ===== Component MainTitle ===== */}
      <MainTitle />
    </section>
  );
};

export default TestimonialsHeader;
