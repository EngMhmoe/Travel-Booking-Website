import { createContext } from "react";
const CartContext = createContext();

//import Data Tours
import { tours as data } from "../components/Tours/Tours Section/tours";

//import useNavigate
import { useNavigate } from "react-router-dom";

//import react-hot-toast
import toast, { Toaster } from "react-hot-toast";

//import Store
import { useAuthStore } from "../Store/UseTokenStore";
import { useGetCartStore } from "../Store/useGetCartStore";

export const CartProvider = ({ children }) => {
  //token
  const { token } = useAuthStore();

  //Navigate
  const Navigate = useNavigate();

  //setCart
  const { setCart } = useGetCartStore();

  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////

  //Add To Cart
  function AddToCart(SelectItemId) {
    //is Success Login In

    if (token) {
      //(1) ==> Selected Item in Array
      const SelectedItem = data.find((item) => item.id == SelectItemId);

      //(2) ==> CheckCarts in LocalStorage
      const CheckCarts = JSON.parse(localStorage.getItem("Carts")) || [];

      //(5) ==> Filter Carts In LocalStorage
      const FilterCartsInLocalStorage = CheckCarts.find(
        (item) => item.id == SelectItemId,
      );

      if (!FilterCartsInLocalStorage) {
        //(3) ==> Clone From CheckCarts
        const NewCarts = [...CheckCarts, SelectedItem];

        //(4) ==> set LocalStorage is item Selected
        // localStorage.setItem("Carts", JSON.stringify(NewCarts));

        //confirmAddToCart
        confirmAddToCart();

        //setCart Store == هيا هيا الخطوه الرابعه بس ديه بتتحدث كل أضافه وده أحسن يعنى بعد الى انا عاملته ده الخاطوه الرابعه ملهاش لازمه يعنى موجوده على الفاضى
        setCart(NewCarts);
      }

      return;
    } else {
      Navigate("/login_Page");
    }
  }

  /////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////

  //Function 🛒 Confirm Add Cart
  const confirmAddToCart = () => {
    toast.success("Added to cart");
  };

  return (
    <CartContext.Provider
      value={{
        AddToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
