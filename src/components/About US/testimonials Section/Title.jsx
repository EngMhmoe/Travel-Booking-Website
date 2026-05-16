//import react-icons
import { FaPlaneUp } from "react-icons/fa6";

export default function Title() {
  //Start Data_Title (1)
  const Title = "TESTIMONIALS";

  //Start Styling Title (2)
  const Parent_Style =
    "flex items-center gap-2 text-xl text-white font-[Tajawal] m-auto font-bold uppercase bg-(--primary-color) w-fit rounded-full ps-0.5 pe-2.5";
  //\/\/\/\/\/\/\/\/\/\/\/\/
  const FaPlaneUp_Style =
    "bg-white text-(--primary-color) p-1.5 rotate-90 rounded-full";

  return (
    <>
      {/* ===== Title Center ===== */}
      <section className={Parent_Style}>
        <div className={FaPlaneUp_Style}>
          <FaPlaneUp />
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        <h1>{Title}</h1>
      </section>
    </>
  );
}
