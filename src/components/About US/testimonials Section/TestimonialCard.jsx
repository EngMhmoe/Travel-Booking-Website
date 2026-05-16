//import react-icons
import { FaQuoteRight, FaStar } from "react-icons/fa";

const TestimonialCard = ({ data }) => {
  /*===========================================================================
  Start Styling TestimonialCard
  =============================================================================*/
  const TestimonialCard_Styling = {
    Styling1:
      "group bg-white sm:rounded-full rounded-4xl overflow-hidden sm:p-8 p-3 flex sm:flex-row flex-col justify-center items-center gap-6 sm:items-star shadow-xl relative",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: `sm:flex hidden absolute left-6 top-1/2 -translate-y-1/2 w-1 h-20  bg-(--primary-color) rounded-full 
                   transition-all duration-1000 
                   group-hover:h-30 group-hover:bg-(--primary-pera)`,

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "lg:w-70 md:w-60 sm:w-80 w-40 h-40 rounded-full object-cove",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "text-(--primary-pera) flex flex-col justify-center sm:items-start items-center sm:text-start text-center w-full",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5:
      "font-bold text-(--primary-color) group-hover:text-(--primary-color2) duration-1000 text-2xl",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "text-md font-semibold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "mt-3 text-sm leading-relaxed",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8:
      "flex gap-1 mt-4 text-(--primary-color2) group-hover:text-(--primary-color) duration-1000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling9:
      "sm:flex hidden absolute top-6 right-15 text-(--primary-color) text-3xl",
  };

  return (
    <div className={TestimonialCard_Styling.Styling1}>
      {/* Moving Line */}
      <span className={TestimonialCard_Styling.Styling2}></span>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      {/* Image */}
      <img
        src={data.image}
        alt={data.name}
        className={TestimonialCard_Styling.Styling3}
      />

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      {/* Content */}
      <div className={TestimonialCard_Styling.Styling4}>
        <h3 className={TestimonialCard_Styling.Styling5}>{data.name}</h3>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <p className={TestimonialCard_Styling.Styling6}>{data.role}</p>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <p className={TestimonialCard_Styling.Styling7}>{data.text}</p>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Stars */}
        <div className={TestimonialCard_Styling.Styling8}>
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>
      </div>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      {/* Quote Icon */}
      <FaQuoteRight className={TestimonialCard_Styling.Styling9} />
    </div>
  );
};

export default TestimonialCard;
