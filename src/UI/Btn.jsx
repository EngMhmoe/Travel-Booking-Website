//import Component React Icon"
import { FaArrowRight } from "react-icons/fa6";

//import react-router-dom
import { Link } from "react-router-dom";

export default function Btn({ title, href }) {
  /*===========================================================================
  Start Styling Btn
  =============================================================================*/
  const Btn_Styling = {
    Styling1:
      "group text-center flex cursor-pointer items-center justify-center gap-2 bg-(--primary-color2) hover:bg-(--primary-pera) duration-800 text-white w-fit px-8 py-3 rounded-2xl transition text-lg",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "bg-white text-(--primary-color) p-0.5 group-hover:text-(--primary-color2) rounded-full flex justify-center items-center",
  };

  return (
    <Link to={`/${href}`} className="w-fit h-fit mt-5 sm:mx-0 m-auto">
      <button className={Btn_Styling.Styling1}>
        <h1>{title}</h1>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <div className={Btn_Styling.Styling2}>
          <FaArrowRight />
        </div>
      </button>
    </Link>
  );
}
