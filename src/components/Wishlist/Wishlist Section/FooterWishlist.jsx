//
import React, { useState } from "react";

//
import { FaArrowRight } from "react-icons/fa";
import { MdAutoDelete } from "react-icons/md";

//
import { Link } from "react-router-dom";

//import react-hot-toast
import toast, { Toaster } from "react-hot-toast";

//
import ModakAddToCartAndDelete from "../../../UI/ModelAddToCart&Delete";

//import useGetWishlistStore
import { useGetWishlistStore } from "../../../Store/useGetWishlistStore";

export default function FooterWishlist() {
  //getWishlist AND setWishlist
  const { getWishlist, setWishlist } = useGetWishlistStore();

  //modal add || delete
  const [modal, setModal] = useState(null); // add | delete

  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////

  //Function Show Model Delete ALL Wishlist
  function ShowModelDeleteALLWishlist() {
    //Show Model
    setModal("delete");
  }

  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////

  //Function ClearALLWishlist
  function ClearALLWishlist() {
    const ClearALLWishlist = getWishlist.filter((item) => item !== item);

    setWishlist(ClearALLWishlist);
  }

  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////

  //Function ❌ Confirm Delete ALL Wishlist
  const confirmDeleteALLWishlist = () => {
    //Cal Function ClearALLWishlist
    ClearALLWishlist();

    //toast success Error
    toast.error("Removed All To Wishlist");

    //block model
    setModal(null);
  };

  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////

  //Loop Items In Wishlist
  const LoopItemInWishlist = getWishlist.map((item) => item);

  //calTotalPriceAfterDisCount
  let calTotalPriceAfterDisCount = getWishlist.reduce(
    (acc, item) => acc + (item.price - (item.price * item.discount) / 100),
    0,
  );

  return (
    <div className="flex flex-wrap-reverse items-center justify-center gap-10 mt-24">
      <Toaster />
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <button
        className={
          "group md:w-fit w-full flex items-center text-lg font-bold justify-center gap-2 bg-linear-to-tl hover:bg-linear-to-r from-(--primary-color2) to-(--primary-color) bg-(--primary-pera) text-white  py-3 px-7 rounded-tl-4xl rounded-br-4xl hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-4xl hover:rounded-bl-4xl duration-2000 shadow-md shadow-black/30 cursor-pointer"
        }
        onClick={ShowModelDeleteALLWishlist}
      >
        Clear Wishlist ALL
        <MdAutoDelete
          className={"group-hover:text-(--primary-pera) duration-1000 text-xl"}
        />
      </button>

      {/* /////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////// */}

      <button
        className={
          "group sm:w-fit w-full  flex items-center justify-center gap-7 text-lg font-bold bg-linear-to-r hover:bg-linear-to-tl from-(--primary-color2) to-(--primary-color) text-white hover:bg-(--primary-pera) py-3 px-7 rounded-2xl  duration-2000 shadow-md shadow-black/30 cursor-pointer"
        }
      >
        <section>
          <h1>item {LoopItemInWishlist.length}</h1>
          <h1>${calTotalPriceAfterDisCount.toFixed(2)}</h1>
        </section>

        {/* /////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////// */}

        <Link
          to={"/BookingCheckout_page"}
          className="flex items-center gap-2.5"
        >
          {" "}
          <h1>Proceed To Checkout</h1>
          {/* /////////////////////////////////////////////////////////////////// */}
          {/* /////////////////////////////////////////////////////////////////// */}
          <FaArrowRight
            className={
              "group-hover:text-(--primary-pera) duration-1000 text-xl"
            }
          />
        </Link>
      </button>

      {/* /////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////// */}

      {/* 🧊 MODAL */}
      <ModakAddToCartAndDelete
        modal={modal}
        confirmDelete={confirmDeleteALLWishlist}
        //
        setModal={setModal}
        //
        ContentConfirmDelete={
          "Are you sure you want to delete all the Wishlist ?"
        }
      />
    </div>
  );
}
