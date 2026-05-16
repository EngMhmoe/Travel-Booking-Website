//import Components UI
import LinksSocialMedia from "../../UI/LinksSocialMedia";

const FooterBottom = () => {
  //Start Styling FooterBottom
  const FooterBottom_Styling = {
    Styling1:
      "mt-20 pt-6 text-white flex sm:flex-row flex-col gap-y-7  items-center sm:justify-between justify-center md:px-40 px-6 border-t border-dashed border-gray-600 text-center",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "text-(--primary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "flex justify-center gap-5 text-white text-lg",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "cursor-pointer hover:text-(--primary-color) duration-1000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////
  };

  return (
    <section className={FooterBottom_Styling.Styling1}>
      <p>
        © 2026 <span className={FooterBottom_Styling.Styling2}>Tripelo</span>{" "}
        All Rights Reserved
      </p>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <div className={FooterBottom_Styling.Styling3}>
        <LinksSocialMedia
          LinksSocialMedia_Styling={FooterBottom_Styling.Styling4}
        />
      </div>
    </section>
  );
};

export default FooterBottom;
