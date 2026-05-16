//import React icons
import { FaRegUser } from "react-icons/fa";
import { RiDashboard3Line } from "react-icons/ri";
import { IoAddCircleOutline, IoBagCheckOutline } from "react-icons/io5";
import { FaHistory } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import { BiWallet } from "react-icons/bi";

/*===========================================================
Start import Components (2)
=============================================================*/
//(1) ==> import HerSection In UI == OK
import HerSection from "../../../UI/HeroSection Login&signUp/HerSection";

//(2) ==> import MyListDataLayOut == NO
import MyListDataLayOut from "../../../layout/MyListData LayOut/MyListDataLayOut";

//(3) ==> import MyBookingHistorySection == NO
import MyBookingHistorySection from "./MyBookingHistory Section/MyBookingHistorySection";
/*===========================================================
End import Components (2)
=============================================================*/

export default function MyBookingHistoryPage() {
  //Data UlMyLinks
  const UlMyLinks = [
    //My Profile
    {
      icon: (
        <FaRegUser className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "My Profile",

      href: "/MyProfile_Page",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    //My DashBoard
    {
      icon: (
        <RiDashboard3Line className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "My DashBoard",

      href: "/MyDashBoard_Page",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    //My Booking
    {
      icon: (
        <IoBagCheckOutline className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "My Booking",

      href: "/MyBooking_Page",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    //Booking History
    {
      icon: (
        <FaHistory className="text-[20px] text-white group-hover:ml-2 duration-800" />
      ),

      name: "Booking History",

      href: "/MyBookingHistory_Page",

      style:
        "bg-(--primary-color2) p-2 text-white rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    //Add Listing =>  X لسه ما ختش قرار
    {
      icon: (
        <IoAddCircleOutline className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "Add Listing",

      href: "#",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    // Messages
    {
      icon: (
        <MdOutlineMail className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "Messages",

      href: "/MyMessages_Page",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    // My Wallet
    {
      icon: (
        <BiWallet className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "My Wallet",

      href: "/MyWallet_Page",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    // Notifications
    {
      icon: (
        <IoMdNotificationsOutline className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "Notifications",

      href: "/MyNotifications_Page",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    //Settings
    {
      icon: (
        <IoSettingsOutline className="text-[20px] text-(--primary-color) group-hover:text-(--primary-color) group-hover:ml-2 duration-800" />
      ),

      name: "Settings",

      href: "/MySettings_Page",

      style: "group p-2 rounded-4xl rounded-bl-none duration-1200",
    },

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////
  ];

  /*===========================================================================
    Start Styling MyProfilePage
    =============================================================================*/
  const MyProfilePage_Styling = {
    Styling1: "flex flex-col gap-50",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "md:mt-105 mt-125 mb-50 xl:mx-0 sm:mx-6 px-4",
  };

  return (
    <section className={MyProfilePage_Styling.Styling1}>
      {/* Component HerSection UI ==> (1)  */}
      <HerSection NamePage="My BookingHistory" />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Component LoginINSection ==> (2)*/}
      <section className={MyProfilePage_Styling.Styling2}>
        <section className="flex sm:flex-row flex-col items-start gap-x-6 gap-y-15 max-w-7xl m-auto">
          {/* Component MyListDataLayOut */}
          <section className="md:w-120 sm:w-65 w-full bg-black text-white rounded-[40px] shadow-lg shadow-black/50 py-7">
            <MyListDataLayOut UlMyLinks={UlMyLinks} />
          </section>

          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

          {/* Component MyBookingHistorySection */}
          <section className="grow overflow-hidden w-full">
            <MyBookingHistorySection />
          </section>
        </section>
      </section>
    </section>
  );
}
