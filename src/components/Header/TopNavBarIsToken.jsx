//import React Icons
import { FaRegHeart } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";

//import react-router-dom
import { Link, useNavigate } from "react-router-dom";

//import motion
import { motion } from "motion/react";

//import Components
import ViewModalImgInformation from "./ViewModalImgInformation";

//import Hooks React
import { useEffect, useState } from "react";

//import Store
import { useGetCartStore } from "../../Store/useGetCartStore";
import { useGetWishlistStore } from "../../Store/useGetWishlistStore";

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

export default function TopNavBarIsToken() {
  //Navigate
  const Navigate = useNavigate();

  //ViewModalImgInformationValue
  let [ViewModalImgInformationValue, setViewModalImgInformationValue] =
    useState(false);

  //////////////////////////////////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////

  //getCarts Value
  const { getCarts } = useGetCartStore();

  //SubTotalCartContainer
  const SubTotalCartContainer = getCarts.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  //useEffect SubTotalCartContainer
  useEffect(() => {
    localStorage.setItem(
      "SubTotalCartContainer",
      JSON.stringify(SubTotalCartContainer),
    );
  }, [SubTotalCartContainer]);

  //////////////////////////////////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////

  //setWishlist Value
  const { getWishlist } = useGetWishlistStore();

  //SubTotalWishlistContainer
  const SubTotalWishlistContainer = getWishlist.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  //useEffect SubTotalWishlistContainer
  useEffect(() => {
    localStorage.setItem(
      "SubTotalWishlistContainer",
      JSON.stringify(SubTotalWishlistContainer),
    );
  }, [SubTotalWishlistContainer]);

  //////////////////////////////////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////

  return (
    <section className="flex items-center justify-between gap-5">
      {/* Wishlist */}
      <div className="dropdown dropdown-left duration-1000">
        {/*  */}
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle duration-1000"
        >
          <div className="indicator">
            <FaRegHeart className="h-6.5 w-6.5 text-(--primary-color) duration-1000" />
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            <span className="badge badge-md bg-white rounded-full h-6 w-6 text-(--primary-color) font-bold indicator-item">
              {getWishlist.length}
            </span>
          </div>
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

        <motion.div
          tabIndex={0}
          className="card card-compact  dropdown-content dropdown-content z-[9999]  rounded-2xl bg-(--primary-pera) text-white py-2 mt-2 w-45  shadow-lg shadow-black"
        >
          <div className="flex flex-col gap-2">
            <h1 className="text-[20px] font-bold text-center text-(--primary-color) border-b border-white/25">
              Wishlist Details
            </h1>
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            <span className="text-[17px] font-bold px-3">
              {getWishlist.length} Items
            </span>
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            <span className="text-(--primary-color) px-3">
              SubTotal:{" "}
              <span className="text-white">${SubTotalWishlistContainer}</span>
            </span>
          </div>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

          <Link
            to={"/Wishlist_Page"}
            className="bg-(--primary-color)  duration-1000 w-full flex justify-center items-center rounded-2xl h-7 font-bold cursor-pointer absolute left-45 top-[40%] translate-y-[-50%]"
          >
            View Wishlist
          </Link>
        </motion.div>
      </div>

      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Cart */}
      <div className="dropdown dropdown-left">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle duration-1000"
        >
          <div className="indicator">
            <FaCartPlus className="h-6.5 w-6.5 text-(--primary-color2) duration-700" />
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            <span className="badge badge-md bg-white text-(--primary-color2) rounded-full h-6 w-6 font-bold indicator-item">
              {getCarts.length}
            </span>
          </div>
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

        <div
          tabIndex={0}
          className="card card-compact dropdown-content rounded-2xl bg-(--primary-pera) text-white py-2 mt-0 w-45  shadow-lg shadow-black"
        >
          <div className="flex flex-col gap-2">
            <h1 className="text-[20px] font-bold text-center text-(--primary-color2) border-b border-white/25">
              Cart Details
            </h1>
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            <span className="text-[17px] font-bold px-3">
              {getCarts.length} Items
            </span>
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            <span className="text-(--primary-color2) px-3">
              SubTotal:{" "}
              <span className="text-white">${SubTotalCartContainer}</span>
            </span>
          </div>

          <Link
            to={"/Cart_Page"}
            className="bg-(--primary-color2) duration-1000 w-full flex justify-center items-center rounded-2xl h-7 font-bold cursor-pointer absolute left-45 top-[40%] translate-y-[-50%]"
          >
            View Cart
          </Link>
        </div>
      </div>

      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* My information */}
      <div className="dropdown dropdown-center dropdown-bottom">
        {/* My Img && My Name && My Email */}
        <div
          onClick={() => setViewModalImgInformationValue(true)}
          className="cursor-pointer flex items-center gap-2"
        >
          <div className="avatar avatar-online avatar-placeholder border-2 border-green-500 rounded-full">
            <div className="text-neutral-content sm:w-12 w-10 rounded-full">
              <motion.img
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5 }}
                src="/public/Images/myPhoto-دائره.png"
              />
            </div>
          </div>
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

        <ViewModalImgInformation
          ViewModalImgInformationValue={ViewModalImgInformationValue}
          setViewModalImgInformationValue={setViewModalImgInformationValue}
        />
      </div>
    </section>
  );
}
