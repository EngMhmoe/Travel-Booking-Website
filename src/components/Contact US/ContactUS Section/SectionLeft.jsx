//import Components
import SmartphoneMessage from "./SmartphoneMessage";
import CompanyDetails from "./CompanyDetails";

//import React Icons
import { IoLocationOutline } from "react-icons/io5";
import { IoCallOutline } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { MdOutlineAccessTime } from "react-icons/md";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function SectionLeft() {
  //Data Contact (1)
  const Data_ContactUS = [
    {
      id: uuiDv4(),
      title: "Office Address",
      icon: <IoLocationOutline />,
      data: "Alexandria, Abu Qir",
    },

    {
      id: uuiDv4(),
      title: "Call Us",
      icon: <IoCallOutline />,
      data: "+20 100 456 789",
    },

    {
      id: uuiDv4(),
      title: "Email Us",
      icon: <HiOutlineMail />,
      data: "support@tripelo.com",
    },

    {
      id: uuiDv4(),
      title: "Open Time",
      icon: <MdOutlineAccessTime />,
      data: "Time",
    },
  ];

  /*===========================================================================
    Start Styling SectionLeft (2)
    =============================================================================*/
  const SectionLeft_Styling = {
    Styling1:
      "flex lg:w-fit w-full lg:flex-col sm:flex-row flex-col justify-around lg:items-start items-center gap-15",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "contact relative border-5 border-(--primary-color) sm:flex  sm:flex-col grid grid-cols-2 gap-y-10 gap-6 bg-(--secondary-color) xl:w-full p-7  rounded-tl-4xl rounded-br-4xl ",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "h-83 w-0.5 bg-(--primary-color) absolute left-0",
  };

  return (
    <section className={SectionLeft_Styling.Styling1}>
      {/* Component SmartphoneMessage */}
      <SmartphoneMessage />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component CompanyDetails */}
      <div className={SectionLeft_Styling.Styling2}>
        {Data_ContactUS.map((Data) => {
          return <CompanyDetails Data={Data} />;
        })}
      </div>
    </section>
  );
}
