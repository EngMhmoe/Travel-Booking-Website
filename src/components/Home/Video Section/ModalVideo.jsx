//import React Icons
import { IoClose } from "react-icons/io5";

export default function ModalVideo({ setOpen }) {
  /*===========================================================================
  Start Styling ModalVideo
  =============================================================================*/
  const ModalVideo_Styling = {
    Styling1:
      "fixed inset-0 bg-black/75 bg-opacity-70 flex items-center justify-center z-5000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "relative w-[90%] md:w-240  bg-white rounded-lg overflow-hidden",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "absolute top-3 right-3 text-gray-700 text-2xl",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "w-full h-130",
  };

  return (
    <div onClick={() => setOpen(false)} className={ModalVideo_Styling.Styling1}>
      <div className={ModalVideo_Styling.Styling2}>
        <button
          onClick={() => setOpen(false)}
          className={ModalVideo_Styling.Styling3}
        >
          <IoClose />
        </button>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <iframe
          className={ModalVideo_Styling.Styling4}
          src="https://www.youtube.com/embed/zS4AP0Q8L8g?si=-qGKHcGTjW2KFQoA"
          title="Travel Video"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
