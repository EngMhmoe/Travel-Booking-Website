//import react-icons
import { FaPlaneUp } from "react-icons/fa6";

export default function Title({ title, M }) {
  /*===========================================================================
  Start Styling Title
  =============================================================================*/
  const Title_Styling = {
    Styling1: `flex items-center gap-2 text-xl text-white font-[Tajawal] m-${M} font-bold uppercase bg-(--primary-color) w-fit rounded-full ps-0.5 pe-2.5`,

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "bg-white text-(--primary-color) p-1.5 rotate-90 rounded-full",
  };

  return (
    <>
      {/* ===== Title Center ===== */}
      <section className={Title_Styling.Styling1}>
        <div className={Title_Styling.Styling2}>
          <FaPlaneUp />
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <h1>{title}</h1>
      </section>
    </>
  );
}
