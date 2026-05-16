//import React Icons
import { TbSend } from "react-icons/tb";

export default function BtnSendMassage({ title }) {
  //Start Styling BtnSendMassage
  const BtnSendMassage_Styling =
    "btn mt-4 w-full border-0 rounded-xl bg-(--primary-color2) px-5 text-white font-semibold hover:bg-(--primary-color) transition duration-1000";

  return (
    <button type="submit" className={BtnSendMassage_Styling}>
      {title}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      <TbSend />
    </button>
  );
}
