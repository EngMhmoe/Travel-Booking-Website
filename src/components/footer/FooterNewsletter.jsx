//import Component UI
import BtnSendMassage from "../../UI/BtnSendMassage";

//import React Icons
import { TbLock } from "react-icons/tb";

const FooterNewsletter = () => {
  //Start Styling FooterNewsletter
  const FooterNewsletter_Styling = {
    Styling1: "text-white font-bold text-lg mb-10 relative",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "w-9 h-0.5 bg-(--primary-color) absolute -bottom-4 left-0",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "w-3 h-0.5 bg-(--primary-color) absolute -bottom-4 left-11",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "text-gray-300 mb-4",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5:
      "input validator border-0 rounded-xl w-full text-(--primary-pera)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "h-[1em] opacity-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "validator-hint hidden mb-2 font-semibold",
  };

  return (
    <section>
      <h3 className={FooterNewsletter_Styling.Styling1}>
        Newsletter
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        <span className={FooterNewsletter_Styling.Styling2}></span>
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        <span className={FooterNewsletter_Styling.Styling3}></span>
      </h3>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <p className={FooterNewsletter_Styling.Styling4}>
        Subscribe to get travel offers and latest updates.
      </p>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <form>
        <section>
          <label className={FooterNewsletter_Styling.Styling5}>
            <svg
              className={FooterNewsletter_Styling.Styling6}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </g>
            </svg>
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            <input type="email" placeholder="Your Email" required />
          </label>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

          <div className={FooterNewsletter_Styling.Styling7}>
            Enter valid email address
          </div>
        </section>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

        {/* Component BtnSendMassage */}
        <BtnSendMassage title="Subscribe Now" />
      </form>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <div className="mt-4">
        <section className="flex items-center gap-1 text-white text-xs">
          <TbLock className="text-(--primary-color) text-xl" />

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

          <p>Your information is safe with us.</p>
        </section>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

        <section className="mt-4 flex items-center gap-2">
          <h1 className="text-white font-semibold text-xs">We Accept:</h1>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

          <div className="flex items-center gap-2">
            {["paypal", "mastercard", "visa", "discover"].map(
              (Accept, index) => {
                return (
                  <img
                    key={index}
                    src={`/public/Images/${Accept}.svg`}
                    className="w-7 h-7"
                  />
                );
              },
            )}
          </div>
        </section>
      </div>
    </section>
  );
};

export default FooterNewsletter;
