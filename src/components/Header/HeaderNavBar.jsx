//import Link in react-router-dom
import { Link } from "react-router-dom";

/*===========================================================
Start import Animations motion
=============================================================*/
/*===========================================================
End import Animations motion
=============================================================*/

export default function HeaderNavBar({
  Data_HeaderNavBar,
  MenuBat,
  HeaderNavBarStyle,
  Component_selectedLang,
  Component_MdLightMode,
  Links_LoginANDSignUP,
  setViewModalDetails = { setViewModalDetails },
}) {
  //Start Styling HeaderNavBar
  const HeaderNavBar_Styling = {
    Styling1: "",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "mx-auto max-w-full px-6 lg:max-w-5xl xl:max-w-7xl 2xl:max-w-384",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3:
      "flex h-22  items-stretch justify-between font-medium text-slate-700",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "flex items-center  whitespace-nowrap py-3 text-lg focus:outline-none lg:flex-1",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "w-60 brightness-55 saturate-400",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "w-60  brightness-130 saturate-1000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7:
      "cursor-pointer relative text-white order-10 block h-10 w-10 self-center lg:hidden",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8:
      "visible  opacity-100 [&_span:nth-child(1)]:w-6 [&_span:nth-child(1)]:translate-y-0 [&_span:nth-child(1)]:rotate-45 [&_span:nth-child(2)]:-rotate-45 [&_span:nth-child(3)]:w-0",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling9:
      "absolute  left-1/2 top-1/2 w-6 -translate-x-1/2 -translate-y-1/2 transform",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling10:
      "absolute block h-0.5 w-9/12 -translate-y-2 transform rounded-full bg-black transition-all duration-300",

    Styling11:
      "absolute  block h-0.5 w-9/12 -translate-y-2 transform rounded-full bg-white transition-all duration-300",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling29:
      "absolute  block h-0.5 w-6 transform rounded-full bg-black transition duration-300",

    Styling30:
      "absolute  block h-0.5 w-6 transform rounded-full bg-white transition duration-300",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling31:
      "absolute block h-0.5 w-1/2 origin-top-left translate-y-2 transform rounded-full bg-black transition-all duration-300",

    Styling32:
      "absolute  block h-0.5 w-1/2 origin-top-left translate-y-2 transform rounded-full bg-white transition-all duration-300",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    // 👇 التعديل هنا
    Styling12:
      "absolute text-white left-0 top-0 z-0 md:h-200 h-240 w-full justify-center overflow-y-auto overscroll-contain px-8 pb-12 pt-24 font-medium transition-[opacity,visibility] duration-300 lg:visible lg:relative lg:top-0 lg:z-0 lg:flex lg:gap-0 lg:h-full lg:w-auto lg:items-stretch lg:overflow-visible lg:bg-white/0 lg:px-0 lg:py-0 lg:pt-0 lg:opacity-100",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling13: "visible  opacity-100 lg:backdrop-blur-0 backdrop-blur-lg",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling14:
      "visible opacity-100 lg:backdrop-blur-0 backdrop-blur-lg bg-black/30",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling15: "invisible opacity-100",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling16: "md:hidden  flex items-stretch",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling17:
      "w-full flex items-center gap-2 py-4  transition-colors duration-1000 hover:text-(--primary-color) text-black focus:text-(--primary-color) focus:outline-none focus-visible:outline-none lg:px-8",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling18: "w-full font-bold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling19: "flex items-center justify-between w-full",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling20: "shadow-lg shadow-black",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling21:
      "shadow-lg shadow-black cursor-pointer transition-colors duration-1000 text-(--primary-color) bg-white  border-white/30 p-1.5 rounded-full text-xl",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling22: "md:hidden flex items-stretch text-black ",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling23: "md:hidden flex items-stretch text-white",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling24:
      "flex items-center gap-2 py-4 transition-colors duration-1000 hover:text-(--primary-color)  font-bold focus:text-(--primary-color) focus:outline-none focus-visible:outline-none lg:px-8",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling25: "flex items-stretch my-6",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling26:
      "relative  group flex items-center gap-2 py-0 transition-colors duration-1000 hover:text-(--primary-color) lg:text-blue-950 text-black font-bold focus:text-(--primary-color) focus:outline-none focus-visible:outline-none lg:px-5",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling27:
      "relative group  flex items-center gap-2 py-0 transition-colors duration-1000 hover:text-(--primary-color) lg:text-white font-bold focus:text-(--primary-color) focus:outline-none focus-visible:outline-none lg:px-5",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling28:
      "absolute left-0  bottom-0 w-0 h-0.5 bg-(--primary-color2) transition-all duration-1000 group-hover:w-full",
  };

  return (
    <header className={HeaderNavBar_Styling.Styling1}>
      {/*  */}

      <div className={HeaderNavBar_Styling.Styling2}>
        {/*  */}
        <nav className={HeaderNavBar_Styling.Styling3}>
          {/* Section Left == Logo */}
          <div className={HeaderNavBar_Styling.Styling4}>
            {/* Logo */}
            <img
              src={
                "public/Images/ChatGPT_Image_Feb_9__2026__03_03_03_AM-removebg-preview.png"
              }
              className={
                HeaderNavBarStyle
                  ? HeaderNavBar_Styling.Styling5
                  : HeaderNavBar_Styling.Styling6
              }
            />
          </div>

          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

          {/* Section Right == Icon Menu */}

          {/*      <!-- Mobile trigger --> */}
          <button
            className={` ${HeaderNavBar_Styling.Styling7}
                ${MenuBat.isToggleOpen ? HeaderNavBar_Styling.Styling8 : ""}
              `}
            ///\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/
            onClick={() => setViewModalDetails(true)}
          >
            <div className={HeaderNavBar_Styling.Styling9}>
              <span
                aria-hidden="true"
                className={
                  HeaderNavBarStyle
                    ? HeaderNavBar_Styling.Styling10
                    : HeaderNavBar_Styling.Styling11
                }
              ></span>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              <span
                className={
                  HeaderNavBarStyle
                    ? HeaderNavBar_Styling.Styling29
                    : HeaderNavBar_Styling.Styling30
                }
              ></span>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              <span
                className={
                  HeaderNavBarStyle
                    ? HeaderNavBar_Styling.Styling31
                    : HeaderNavBar_Styling.Styling32
                }
              ></span>
            </div>
          </button>

          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

          {/* Section Right == Navigation links AND Navigation links in Icon Menu */}
          <ul
            className={` ${HeaderNavBar_Styling.Styling12} ${
              ///\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
              MenuBat.isToggleOpen
                ? HeaderNavBarStyle
                  ? HeaderNavBar_Styling.Styling13
                  : HeaderNavBar_Styling.Styling14
                : HeaderNavBar_Styling.Styling15
            }`}
          >
            {/* Top Nav bar */}
            <li className={HeaderNavBar_Styling.Styling16}>
              <div className={HeaderNavBar_Styling.Styling17}>
                <nav className={HeaderNavBar_Styling.Styling18}>
                  <section className={HeaderNavBar_Styling.Styling19}>
                    {/* Selected Lang */}
                    <div className={HeaderNavBar_Styling.Styling20}>
                      {Component_selectedLang}
                    </div>

                    {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                    {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                    {/* Dark && Light Mode */}
                    <div className={HeaderNavBar_Styling.Styling21}>
                      {Component_MdLightMode}
                    </div>
                  </section>
                </nav>
              </div>
            </li>

            {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}
            {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}

            {/* Login && Sign Up */}
            {Links_LoginANDSignUP.map((link) => {
              return (
                <li
                  key={link.id}
                  className={
                    HeaderNavBarStyle
                      ? HeaderNavBar_Styling.Styling22
                      : HeaderNavBar_Styling.Styling23
                  }
                >
                  <Link
                    to={link.href}
                    className={HeaderNavBar_Styling.Styling24}
                  >
                    {link.icon}

                    {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                    {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                    {link.name}
                  </Link>
                </li>
              );
            })}

            {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}
            {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}

            {/* Links */}
            {Data_HeaderNavBar.Links_HeaderNavBar.map((link) => {
              return (
                <li key={link.id} className={HeaderNavBar_Styling.Styling25}>
                  <Link
                    to={link.href}
                    className={
                      HeaderNavBarStyle
                        ? HeaderNavBar_Styling.Styling26
                        : HeaderNavBar_Styling.Styling27
                    }
                  >
                    <span>{link.name}</span>

                    {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}
                    {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}

                    <span className={HeaderNavBar_Styling.Styling28}></span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        </nav>
        {/*  */}
      </div>
      {/*  */}
    </header>
  );
}
