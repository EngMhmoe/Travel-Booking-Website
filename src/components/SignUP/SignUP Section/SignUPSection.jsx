//import Component SignUPCard
import SignUPCard from "./SignUPCard";

const SignUPSection = () => {
  /*===========================================================================
    Start Styling LoginINSection
    =============================================================================*/
  const LoginINSection_Styling =
    "min-h-screen flex items-center justify-center";

  return (
    <section className={LoginINSection_Styling}>
      <SignUPCard />
    </section>
  );
};

export default SignUPSection;
