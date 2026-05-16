//import React Icons
import { FaPlay } from "react-icons/fa";

export default function RightImageANDPlayButton({ setOpen }) {
  /*===========================================================================
  Start Styling RightImageANDPlayButton
  =============================================================================*/
  const RightImageANDPlayButton_Styling = {
    Styling1: "relative  h-full md:px-0 pl-6",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "rounded-tl-full rounded-bl-full shadow-lg h-full w-full",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "absolute inset-0 flex items-center justify-center",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "relative flex items-center justify-center",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5:
      "absolute w-20 h-20 rounded-full bg-(--primary-color2) opacity-30",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6:
      "absolute w-28 h-28 rounded-full bg-(--primary-color2) opacity-20 animate-ping [animation-delay:0.5s]",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7:
      "relative z-10 bg-(--primary-color2) cursor-pointer w-16 h-16 rounded-full flex items-center justify-center text-white text-xl shadow-lg hover:scale-110 transition duration-1000",
  };

  return (
    <div className={RightImageANDPlayButton_Styling.Styling1}>
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        alt="Travel"
        className={RightImageANDPlayButton_Styling.Styling2}
      />

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      <div className={RightImageANDPlayButton_Styling.Styling3}>
        <div className={RightImageANDPlayButton_Styling.Styling4}>
          {/* First Pulse */}
          <span className={RightImageANDPlayButton_Styling.Styling5}></span>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          {/* Second Pulse (أبطأ شوية) */}
          <span className={RightImageANDPlayButton_Styling.Styling6}></span>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          {/* Play Button */}
          <button
            onClick={() => setOpen(true)}
            className={RightImageANDPlayButton_Styling.Styling7}
          >
            <FaPlay />
          </button>
        </div>
      </div>
    </div>
  );
}
