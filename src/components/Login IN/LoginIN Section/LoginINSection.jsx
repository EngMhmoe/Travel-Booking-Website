//import Component LoginCard
import LoginCard from "./LoginCard";

const LoginINSection = () => {
  /*===========================================================================
    Start Styling LoginINSection
    =============================================================================*/
  const LoginINSection_Styling =
    "min-h-screen flex items-center justify-center";

  return (
    <section className={LoginINSection_Styling}>
      <LoginCard />
    </section>
  );
};

export default LoginINSection;
