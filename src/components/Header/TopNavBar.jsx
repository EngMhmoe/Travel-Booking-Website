//import Components
import LinksSocialMedia from "../../UI/LinksSocialMedia";
import IsTokenTopNavBar from "./IsTokenTopNavBar";

export default function TopNavBar({ Data_TopNavBar }) {
  //Start Styling TopNavBar
  const TopNavBar_Styling = {
    Styling1: "hidden md:flex stack w-full text-blue-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "mx-auto  grid items-center w-full max-w-full grid-cols-4  gap-6 px-6 py-4 text-sm  md:grid-cols-8 lg:max-w-5xl lg:grid-cols-12 xl:max-w-7xl 2xl:max-w-384",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3:
      "flex gap-4 col-span-2 items-center md:col-span-4 lg:col-span-6 cursor-pointer",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5:
      "font-bold col-span-2 items-center justify-end gap-6 md:col-span-4 lg:col-span-6",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "flex items-center justify-end lg:gap-7 gap-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "w-0.5 h-7 bg-white/30",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8:
      "swap swap-rotate cursor-pointer transition-colors duration-1000 hover:text-(--primary-color) hover:bg-white border border-white/30 p-1.5 rounded-full text-xl",
  };

  return (
    <nav className={TopNavBar_Styling.Styling1}>
      <div className={TopNavBar_Styling.Styling2}>
        {/* Section Left == Links Social Media == OK Logic */}
        <section className={TopNavBar_Styling.Styling3}>
          <LinksSocialMedia
            LinksSocialMedia_Styling={
              "transition-colors duration-1000 text-(--primary-color) bg-white cursor-pointer  border border-white/30 hover:bg-transparent hover:text-white  p-1.5 rounded-full text-xl"
            }
          />
        </section>

        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Section Right == No Logic */}
        {/* [Selected Lang] == NO Logic == أخر حاجه خالص */}
        {/* [Dark && Light Mode] == NO Logic == قبل الاخير */}
        {/* [Login In && Sign In] == No Logic ==  */}
        {/* [WishList] == NO Logic */}
        {/* [Cart] == NO Logic */}
        {/* [MyProfile] == NO Logic */}

        <section className={TopNavBar_Styling.Styling5}>
          <div className={TopNavBar_Styling.Styling6}>
            {/* [Selected Lang] == NO Logic */}
            {Data_TopNavBar.Component_selectedLang}

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

            {/* hr */}
            <div className={TopNavBar_Styling.Styling7}></div>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

            {/* [Dark && Light Mode] == NO Logic */}
            <label className={TopNavBar_Styling.Styling8}>
              <input type="checkbox" className="theme-controller" />

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              {/* sun icon */}
              <svg
                className="swap-off h-6 w-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
              </svg>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              {/* moon icon */}
              <svg
                className="swap-on h-6 w-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
              </svg>
            </label>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

            {/* [Dark && Light Mode] == NO Logic  */}
            {/* [WishList] == NO Logic */}
            {/* [Cart] == NO Logic */}
            {/* [MyProfile] == NO Logic */}
            <IsTokenTopNavBar
              Links_LoginANDSignUP={Data_TopNavBar.Links_LoginANDSignUP}
            />
          </div>
        </section>
      </div>
      {/*  */}
    </nav>
  );
}
