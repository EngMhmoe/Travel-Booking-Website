//import React Icons
import { FaCheck } from "react-icons/fa";

const FeatureItem = ({ text }) => {
  /*===========================================================================
  Start Styling FeatureItem
  =============================================================================*/
  const FeatureItem_Styling = {
    Styling1: "flex items-center gap-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "w-7 h-7 bg-(--primary-color) text-white flex items-center justify-center rounded-full text-sm",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "text-(--primary-pera) text-lg font-semibold",
  };

  return (
    <div className={FeatureItem_Styling.Styling1}>
      <div className={FeatureItem_Styling.Styling2}>
        <FaCheck />
      </div>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      <p className={FeatureItem_Styling.Styling3}>{text}</p>
    </div>
  );
};

export default FeatureItem;
