//import hook state in react
import { useEffect, useState } from "react";

//import components
import TopNavBar from "./TopNavBar";
import HeaderNavBar from "./HeaderNavBar";

//import components UI
import SelectedLang from "../../UI/SelectedLang";
import IconLogin from "../../UI/ComponentsIcons/IconLogin";
import IconSignUp from "../../UI/ComponentsIcons/IconSignUp";
import ViewModalDetails from "./ViewModalNavBar";

//import component icon MdLightMode
import { MdLightMode } from "react-icons/md";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function Header() {
  /*===========================================================================
  Start Data Component TopNavBar ==> (1)
  =============================================================================*/
  const Data_TopNavBar = {
    //Links_LoginANDSignUP (2)
    Links_LoginANDSignUP: [
      { id: uuiDv4(), name: "login", icon: <IconLogin />, href: "/login_Page" },
      {
        id: uuiDv4(),
        name: "Sign Up",
        icon: <IconSignUp />,
        href: "/signUp_Page",
      },
    ],

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    //Component SelectedLang (3)
    Component_selectedLang: <SelectedLang />,

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    //Component MdLightMode (4)
    Component_MdLightMode: <MdLightMode />,
  };

  /*===========================================================================
  Start Data Component HeaderNavBar ==> (2)
  =============================================================================*/
  const Data_HeaderNavBar = {
    //links HeaderNavBar Routers
    Links_HeaderNavBar: [
      { id: uuiDv4(), name: "Home", href: "/" },
      { id: uuiDv4(), name: "Tours", href: "/tours_page" },
      { id: uuiDv4(), name: "Hotels", href: "/Hotels_page" },
      { id: uuiDv4(), name: "Transports", href: "/Transports_page" },
      { id: uuiDv4(), name: "Restaurants", href: "/Restaurants_page" },
      { id: uuiDv4(), name: "Blogs", href: "/Blogs_page" },
      { id: uuiDv4(), name: "About", href: "/aboutUs_page" },
      { id: uuiDv4(), name: "Contact", href: "/Contact_page" },
    ],
  };

  //Icon Toggle_MenuBar (2)
  const [isToggleOpen, setIsToggleOpen] = useState(false);

  ////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////

  //Header_NavBar (3)
  const [HeaderNavBarStyle, setHeaderNavBarStyle] = useState(false);

  ////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////

  //useEffect with onscroll User target 50px == Change Header NavBAr (4)
  useEffect(() => {
    window.onscroll = () => {
      if (scrollY >= 50.20000076293945) {
        setHeaderNavBarStyle(true);
      } else {
        setHeaderNavBarStyle(false);
      }
    };
  }, []);

  //
  let [ViewModalDetailsValue, setViewModalDetails] = useState(false);

  return (
    <header>
      {/*<!-- Top Nav bar (1) --> */}
      <TopNavBar Data_TopNavBar={Data_TopNavBar} />

      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/*<!-- Header Nav Bar (2) --> */}
      <section
        className={
          HeaderNavBarStyle
            ? "fixed z-1000 top-0 duration-2000 w-full bg-white"
            : "border-t-2 border-white/20 absolute z-9 w-full pt-6"
        }
      >
        <HeaderNavBar
          Data_HeaderNavBar={Data_HeaderNavBar}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
          MenuBat={{
            isToggleOpen: isToggleOpen,
            setIsToggleOpen: setIsToggleOpen,
          }}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
          HeaderNavBarStyle={HeaderNavBarStyle}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
          Component_selectedLang={Data_TopNavBar.Component_selectedLang}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/
          Component_MdLightMode={Data_TopNavBar.Component_MdLightMode}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/
          Links_LoginANDSignUP={Data_TopNavBar.Links_LoginANDSignUP}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/
          setViewModalDetails={setViewModalDetails}
        />
      </section>

      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* View Model */}
      <section className="flex lg:hidden">
        <ViewModalDetails
          Data_TopNavBar={Data_TopNavBar}
          Data_HeaderNavBar={Data_HeaderNavBar}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
          MenuBat={{
            isToggleOpen: isToggleOpen,
            setIsToggleOpen: setIsToggleOpen,
          }}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
          HeaderNavBarStyle={HeaderNavBarStyle}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
          Component_selectedLang={Data_TopNavBar.Component_selectedLang}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/
          Component_MdLightMode={Data_TopNavBar.Component_MdLightMode}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/
          Links_LoginANDSignUP={Data_TopNavBar.Links_LoginANDSignUP}
          ///\\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/
          //////////////////////////////
          ViewModalDetailsValue={ViewModalDetailsValue}
          setViewModalDetails={setViewModalDetails}
        />
      </section>
    </header>
  );
}
