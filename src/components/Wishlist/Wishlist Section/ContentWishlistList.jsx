//
import { useState } from "react";

//import React Icons
import { FaTrash, FaShoppingCart, FaStar } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";

//import framer-motion
import { motion } from "framer-motion";

//import useGetWishlistStore
import { useGetWishlistStore } from "../../../Store/useGetWishlistStore";

export default function ContentWishlistList({
  ShowModelDelete,
  ShowModelAddToCart,
  ///////////////////
  getFinalPrice,
}) {
  //AddToCartCompleted Styling Icon
  const [AddToCartCompleted_Styling_Icon, setAddToCartCompleted_Styling_Icon] =
    useState(false);

  //
  const { getWishlist } = useGetWishlistStore();

  return (
    <motion.div className="flex flex-col gap-6">
      {getWishlist.map((item) => (
        <motion.div
          key={item.id}
          transition={{ duration: 2.5 }}
          layout
          initial={{ opacity: 0, x: -150 }}
          animate={{ opacity: 10, x: 0 }}
          exit={{ opacity: 0 }}
          whileHover={{ scale: 1.02 }}
          className="flex items-start gap-y-5 flex-wrap p-4 rounded-2xl shadow shadow-red-500/20"
        >
          <section className="relative sm:w-fit w-full">
            <img
              src={item.image}
              className="img_Product lg:w-64 sm:w w-full  h-55 md:h-50 object-cover rounded-[50px] rounded-bl-none"
            />

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            {/* Discount */}
            <span className="absolute top-4 left-4 bg-linear-to-r from-(--primary-color2) to-(--primary-color) text-white text-xs font-bold px-3 py-1 rounded-full rounded-bl-none">
              {item.discount}% OFF
            </span>
          </section>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          <div className="sm:ml-4 grow flex flex-col gap-4">
            <div>
              <h2 className="sm:text-3xl text-2xl font-bold text-(--primary-color) text-shadow-md shadow-black">
                {item.title}
              </h2>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

              {/* Date */}
              <p
                className={
                  "flex items-center gap-1 text-xl font-semibold text-(--primary-pera) mt-2"
                }
              >
                <CiLocationOn
                  className={"text-(--primary-color) text-2xl font-bold"}
                />
                {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
                {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
                {item.location}
              </p>
            </div>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <section
              className={
                "flex items-center sm:gap-2 gap-1 sm:text-lg text-md font-semibold text-(--primary-pera)"
              }
            >
              {/* Rating */}
              <div className="flex items-center gap-1 rounded-full rounded-bl-none bg-(--primary-color2) font-bold text-[#ffffff] w-fit py-[0.5px] px-2  text-sm">
                <FaStar className="text-yellow-400" />
                {item.rating}
              </div>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

              <h2 className={"text-(--primary-color)"}>{item.tag}</h2>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

              <h2>({item.reviews} Reviews)</h2>
            </section>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <div className="text-xl">
              <span className="line-through text-(--primary-pera) mr-2">
                ${item.price}
              </span>
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              <span className="text-(--primary-color2) font-bold">
                ${getFinalPrice(item.price, item.discount)}
              </span>
            </div>
          </div>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          <div className="flex md:justify-start justify-end md:w-fit w-full gap-5 my-auto">
            <motion.button
              className={
                AddToCartCompleted_Styling_Icon
                  ? "text-green-100 bg-green-600 hover:bg-green-100 hover:text-green-600 duration-1000 px-3 py-2 rounded-lg cursor-pointer"
                  : "bg-green-100 text-green-600 hover:text-green-100 hover:bg-green-600 duration-1000 px-3 py-2 rounded-lg cursor-pointer"
              }
              //////////////////////////////
              whileTap={{ scale: 0.9 }}
              //////////////////////////////
              onClick={() => {
                ShowModelAddToCart(item.id);
              }}
            >
              <section>
                <FaShoppingCart />
              </section>
            </motion.button>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                ShowModelDelete(item.id);
              }}
              className="bg-red-100 text-(--primary-color2) hover:text-red-100 hover:bg-(--primary-color2) duration-1000 px-2.5 py-2 rounded-lg cursor-pointer"
            >
              <FaTrash />
            </motion.button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
