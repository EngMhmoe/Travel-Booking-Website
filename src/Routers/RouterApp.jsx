/*===========================================================
Start import Routers
=============================================================*/
import { Route, Routes } from "react-router-dom";
/*===========================================================
End import Routers
=============================================================*/

/*===========================================================
=============================================================
=============================================================
=============================================================
=============================================================*/

/*===========================================================
Start import Routes Components
=============================================================*/
//(1) import MainLayout is Outlet
import MainLayout from "../layout/MainLayout";

//(2) import Pages
import Index from "../Pages/index";
import Tours from "../Pages/Tours";
import Hotels from "../Pages/Hotels";
import Transports from "../Pages/Transports";
import Restaurants from "../Pages/Restaurants";
import Destinations from "../Pages/Destinations";
import Blogs from "../Pages/Blogs";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import PageNotFound from "../Pages/PageNotFound";

//(3) import Component Page my personal files
import Cart from "../Pages/Cart";
import Wishlist from "../Pages/Wishlist";
import MyProfile from "../Pages/MyProfile";
import MyDashBoard from "../Pages/MyDashBoard";
import MyBooking from "../Pages/MyBooking";
import MyBookingHistory from "../Pages/MyBookingHistory";
import MyMessages from "../Pages/MyMessages";
import MyWallet from "../Pages/MyWallet";
import MyNotifications from "../Pages/MyNotifications";
import MySettings from "../Pages/MySettings";

//(4) import Component Page
import ResetYourPasswordSection from "../components/Forgot Password/ResetyourpasswordSection";
import CreateNewPasswordSection from "../components/Forgot Password/CreateNewPasswordSection";
import ForgotPassword from "../Pages/ForgotPassword";
import TourDetails from "../Pages/TourDetails";
import HotelDetails from "../Pages/HotelDetails";
import TransportDetails from "../Pages/TransportDetails";
import RestaurantDetails from "../Pages/RestaurantDetails";
import BlogDetails from "../Pages/BlogDetails";
import BookingCheckout from "../Pages/BookingCheckout ";
import BookingConfirmation from "../Pages/BookingConfirmation";

//PasswordSuccessful
import PasswordSuccessful from "../components/Forgot Password/Create New Password Section/PasswordSuccessful";

/*===========================================================
End import Routes Components
=============================================================*/

export default function RouterApp() {
  return (
    <>
      <Routes>
        {/* start Routes Main Page (1) */}
        <Route path="/" element={<MainLayout />}>
          {/* Home Page (1) */}
          <Route index element={<Index />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Tours Page (2) */}
          <Route path="tours_page" element={<Tours />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Hotels Page (3) */}
          <Route path="Hotels_page" element={<Hotels />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Transports Page (4) */}
          <Route path="Transports_page" element={<Transports />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Restaurants Page (5) */}
          <Route path="Restaurants_page" element={<Restaurants />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Destinations Page (5) */}
          <Route path="Destinations_page" element={<Destinations />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Tours Page (2) */}
          <Route path="tours_page" element={<Tours />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Blog Page (6) */}
          <Route path="Blogs_page" element={<Blogs />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* About Page (7) */}
          <Route path="aboutUs_page" element={<About />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Contact Page (8) */}
          <Route path="Contact_page" element={<Contact />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Login In Page (9) */}
          <Route path="login_Page" element={<Login />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Sign Up Page (10) */}
          <Route path="signUp_Page" element={<SignUp />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Page Not Found (11) */}
          <Route path="*" element={<PageNotFound />} />
        </Route>
        {/* End Routes Main Page (1) */}

        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Start Routes Component Page my personal files (2) */}
        <Route path="/" element={<MainLayout />}>
          {/* Cart Page (1) */}
          <Route path="Cart_Page" element={<Cart />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Wishlist Page (2) */}
          <Route path="Wishlist_Page" element={<Wishlist />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MyProfile_Page Page (3) */}
          <Route path="MyProfile_Page" element={<MyProfile />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MyDashBoard_Page Page (4) */}
          <Route path="MyDashBoard_Page" element={<MyDashBoard />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MyBooking_Page Page (5) */}
          <Route path="MyBooking_Page" element={<MyBooking />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MyBookingHistory_Page Page (6) */}
          <Route path="MyBookingHistory_Page" element={<MyBookingHistory />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MyMessages_Page Page (7) */}
          <Route path="MyMessages_Page" element={<MyMessages />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MyWallet_Page Page (8) */}
          <Route path="MyWallet_Page" element={<MyWallet />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MyNotifications_Page Page (9) */}
          <Route path="MyNotifications_Page" element={<MyNotifications />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* MySettings_Page Page (10) */}
          <Route path="MySettings_Page" element={<MySettings />} />
        </Route>
        {/* End Routes Component Page my personal files (2) */}

        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Start Routes Component Page (3) */}
        <Route path="/" element={<MainLayout />}>
          {/* Forgot Password Page (1) */}
          <Route path="SendResetLink_Page" element={<ForgotPassword />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Reset Your Password Page (2) */}
          <Route
            path="ResetYourPassword_Page"
            element={<ResetYourPasswordSection />}
          />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Reset Your Password Page (3) */}
          <Route
            path="CreateNewPassword_Page"
            element={<CreateNewPasswordSection />}
          />

          {/* Tour Details Page (1) */}
          <Route path="TourDetails_page" element={<TourDetails />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Hotel Details Page (2) */}
          <Route path="HotelDetails_page" element={<HotelDetails />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Transport Details page (4) */}
          <Route path="TransportDetails_page" element={<TransportDetails />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* RestaurantDetails Details page (5) */}
          <Route
            path="RestaurantDetails_page"
            element={<RestaurantDetails />}
          />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Blog Details page (6) */}
          <Route path="BlogDetails_page" element={<BlogDetails />} />

          {/* //////////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////////// */}

          {/* Booking Checkout page (7) */}
          <Route path="BookingCheckout_page" element={<BookingCheckout />} />

          {/* Booking Checkout page (7) */}
          <Route
            path="BookingConfirmation_page"
            element={<BookingConfirmation />}
          />
        </Route>

        {/* End Routes Component Page (3) */}

        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Reset Your Password Page (4) */}
        <Route
          path="PasswordSuccessful_Page"
          element={<PasswordSuccessful />}
        />
      </Routes>
    </>
  );
}
