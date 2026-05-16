//import react-icons
import { FaShieldAlt, FaMoneyBillWave, FaHeadset } from "react-icons/fa";

//import uuid
import { v4 as uuidV4 } from "uuid";

export default function SectionLeft() {
  //Start Data SectionLeft (1)
  const Data_SectionLeft = [
    {
      id: uuidV4(),
      number_item: "01",
      icon: <FaShieldAlt />,
      title: "Secure & Instant Booking",
      description:
        "Book flights and stays instantly with bank-level security protection.",
    },

    {
      id: uuidV4(),
      number_item: "02",
      icon: <FaMoneyBillWave />,
      title: "No Hidden Fees — Ever",
      description: "Transparent pricing with zero surprises at checkout.",
    },

    {
      id: uuidV4(),
      number_item: "03",
      icon: <FaHeadset />,
      title: "Travel Support That Never Sleeps",
      description:
        "Our experts are available 24/7 wherever you are in the world.",
    },
  ];

  /*===========================================================================
  Start Styling SectionLeft
  =============================================================================*/
  const SectionLeft_Styling = {
    Styling1: "space-y-18",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "relative",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "absolute -top-9 left-2 text-4xl font-bold text-gray-200",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "relative flex gap-3 z-10  w-full px-5 py-7 bg-white rounded-r-full rounded-tl-full shadow-lg border border-black/7",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5:
      "bg-(--primary-color) h-fit  rounded-full p-2.5 text-white  text-3xl",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "flex flex-col gap-1",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "text-(--primary-pera) font-bold text-xl",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8: "text-(--primary-pera) text-[14px] sm:max-w-md max-w-sm",
  };

  return (
    <section className={SectionLeft_Styling.Styling1}>
      {/* ITEM */}
      {Data_SectionLeft.map((item) => {
        return (
          <div key={item.id} className={SectionLeft_Styling.Styling2}>
            <span className={SectionLeft_Styling.Styling3}>
              {item.number_item}
            </span>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <div className={SectionLeft_Styling.Styling4}>
              <div className={SectionLeft_Styling.Styling5}>{item.icon}</div>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

              <section className={SectionLeft_Styling.Styling6}>
                <h4 className={SectionLeft_Styling.Styling7}>{item.title}</h4>

                {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
                {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

                <p className={SectionLeft_Styling.Styling8}>
                  {item.description}
                </p>
              </section>
            </div>
          </div>
        );
      })}
    </section>
  );
}
